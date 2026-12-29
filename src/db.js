const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

/**
 * Unified data store supporting PostgreSQL (Neon/Supabase/Render via DATABASE_URL)
 * and a local JSON file fallback for zero-setup local testing.
 */
function createDb({ databaseUrl, localFilePath } = {}) {
  const usePostgres = Boolean(databaseUrl && databaseUrl.trim());
  const dataFile = localFilePath || path.join(process.cwd(), 'data', 'local-db.json');

  let pool = null;

  function loadLocal() {
    if (!fs.existsSync(dataFile)) {
      return { nextUserId: 1, nextRequestId: 1, users: [], friendRequests: [] };
    }
    const raw = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(raw);
  }

  function saveLocal(state) {
    fs.mkdirSync(path.dirname(dataFile), { recursive: true });
    const tmpPath = `${dataFile}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(state, null, 2), 'utf8');
    fs.renameSync(tmpPath, dataFile);
  }

  async function init() {
    if (!usePostgres) {
      if (!fs.existsSync(dataFile)) {
        saveLocal({ nextUserId: 1, nextRequestId: 1, users: [], friendRequests: [] });
      }
      return { mode: 'local' };
    }

    const isLocalHost = /localhost|127\.0\.0\.1/i.test(databaseUrl);
    pool = new Pool({
      connectionString: databaseUrl,
      ssl: isLocalHost ? false : { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL,
        username_lower TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS friend_requests (
        id SERIAL PRIMARY KEY,
        from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        UNIQUE (from_user_id, to_user_id)
      );
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_friend_requests_users
      ON friend_requests (from_user_id, to_user_id, status);
    `);

    return { mode: 'postgres' };
  }

  async function createUser({ username, passwordHash }) {
    const clean = username.trim();
    const lower = clean.toLowerCase();

    if (usePostgres) {
      try {
        const res = await pool.query(
          `INSERT INTO users (username, username_lower, password_hash)
           VALUES ($1, $2, $3)
           RETURNING id, username, created_at AS "createdAt"`,
          [clean, lower, passwordHash]
        );
        return res.rows[0];
      } catch (err) {
        if (err.code === '23505') {
          const dup = new Error('Username already exists');
          dup.code = 'USERNAME_TAKEN';
          throw dup;
        }
        throw err;
      }
    }

    const state = loadLocal();
    if (state.users.some((u) => u.usernameLower === lower)) {
      const dup = new Error('Username already exists');
      dup.code = 'USERNAME_TAKEN';
      throw dup;
    }

    const user = {
      id: state.nextUserId++,
      username: clean,
      usernameLower: lower,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    state.users.push(user);
    saveLocal(state);
    return { id: user.id, username: user.username, createdAt: user.createdAt };
  }

  async function findUserByUsername(username) {
    const lower = username.trim().toLowerCase();
    if (usePostgres) {
      const res = await pool.query(
        `SELECT id, username, password_hash AS "passwordHash", created_at AS "createdAt"
         FROM users WHERE username_lower = $1 LIMIT 1`,
        [lower]
      );
      return res.rows[0] || null;
    }

    const state = loadLocal();
    const user = state.users.find((u) => u.usernameLower === lower);
    if (!user) return null;
    return {
      id: user.id,
      username: user.username,
      passwordHash: user.passwordHash,
      createdAt: user.createdAt
    };
  }

  async function findUserById(id) {
    const userId = Number(id);
    if (!Number.isInteger(userId) || userId <= 0) return null;

    if (usePostgres) {
      const res = await pool.query(
        `SELECT id, username, created_at AS "createdAt" FROM users WHERE id = $1 LIMIT 1`,
        [userId]
      );
      return res.rows[0] || null;
    }

    const state = loadLocal();
    const user = state.users.find((u) => u.id === userId);
    return user ? { id: user.id, username: user.username, createdAt: user.createdAt } : null;
  }

  async function searchUsers({ query, currentUserId, limit = 20 }) {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    if (usePostgres) {
      const res = await pool.query(
        `SELECT u.id, u.username,
          COALESCE(
            (SELECT
              CASE
                WHEN fr.status = 'accepted' THEN 'friends'
                WHEN fr.status = 'pending' AND fr.from_user_id = $2 THEN 'outgoing'
                WHEN fr.status = 'pending' AND fr.to_user_id = $2 THEN 'incoming'
                ELSE 'none'
              END
             FROM friend_requests fr
             WHERE (fr.from_user_id = $2 AND fr.to_user_id = u.id)
                OR (fr.from_user_id = u.id AND fr.to_user_id = $2)
             ORDER BY fr.updated_at DESC
             LIMIT 1),
            'none'
          ) AS relation
         FROM users u
         WHERE u.id <> $2 AND u.username_lower LIKE $1
         ORDER BY
           CASE WHEN u.username_lower = $3 THEN 0
                WHEN u.username_lower LIKE $4 THEN 1
                ELSE 2 END,
           u.username ASC
         LIMIT $5`,
        [`%${term}%`, currentUserId, term, `${term}%`, limit]
      );
      return res.rows;
    }

    const state = loadLocal();
    const matches = state.users
      .filter((u) => u.id !== currentUserId && u.usernameLower.includes(term))
      .sort((a, b) => {
        const score = (u) => (u.usernameLower === term ? 0 : u.usernameLower.startsWith(term) ? 1 : 2);
        return score(a) - score(b) || a.username.localeCompare(b.username);
      })
      .slice(0, limit);

    return matches.map((u) => {
      const rel = state.friendRequests.find(
        (fr) =>
          (fr.fromUserId === currentUserId && fr.toUserId === u.id) ||
          (fr.fromUserId === u.id && fr.toUserId === currentUserId)
      );
      let relation = 'none';
      if (rel) {
        if (rel.status === 'accepted') relation = 'friends';
        else if (rel.status === 'pending') {
          relation = rel.fromUserId === currentUserId ? 'outgoing' : 'incoming';
        }
      }
      return { id: u.id, username: u.username, relation };
    });
  }

  async function getFriendsState(userId) {
    if (usePostgres) {
      const friendsRes = await pool.query(
        `SELECT u.id, u.username
         FROM friend_requests fr
         JOIN users u ON u.id = CASE WHEN fr.from_user_id = $1 THEN fr.to_user_id ELSE fr.from_user_id END
         WHERE (fr.from_user_id = $1 OR fr.to_user_id = $1) AND fr.status = 'accepted'
         ORDER BY u.username ASC`,
        [userId]
      );

      const incomingRes = await pool.query(
        `SELECT fr.id AS "requestId", u.id AS "userId", u.username, fr.created_at AS "createdAt"
         FROM friend_requests fr
         JOIN users u ON u.id = fr.from_user_id
         WHERE fr.to_user_id = $1 AND fr.status = 'pending'
         ORDER BY fr.created_at DESC`,
        [userId]
      );

      const outgoingRes = await pool.query(
        `SELECT fr.id AS "requestId", u.id AS "userId", u.username, fr.created_at AS "createdAt"
         FROM friend_requests fr
         JOIN users u ON u.id = fr.to_user_id
         WHERE fr.from_user_id = $1 AND fr.status = 'pending'
         ORDER BY fr.created_at DESC`,
        [userId]
      );

      return {
        friends: friendsRes.rows,
        incoming: incomingRes.rows,
        outgoing: outgoingRes.rows
      };
    }

    const state = loadLocal();
    const userMap = new Map(state.users.map((u) => [u.id, u]));
    const friends = [];
    const incoming = [];
    const outgoing = [];

    for (const fr of state.friendRequests) {
      if (fr.status === 'accepted' && (fr.fromUserId === userId || fr.toUserId === userId)) {
        const otherId = fr.fromUserId === userId ? fr.toUserId : fr.fromUserId;
        const other = userMap.get(otherId);
        if (other) friends.push({ id: other.id, username: other.username });
      } else if (fr.status === 'pending' && fr.toUserId === userId) {
        const from = userMap.get(fr.fromUserId);
        if (from) incoming.push({ requestId: fr.id, userId: from.id, username: from.username, createdAt: fr.createdAt });
      } else if (fr.status === 'pending' && fr.fromUserId === userId) {
        const to = userMap.get(fr.toUserId);
        if (to) outgoing.push({ requestId: fr.id, userId: to.id, username: to.username, createdAt: fr.createdAt });
      }
    }

    friends.sort((a, b) => a.username.localeCompare(b.username));
    return { friends, incoming, outgoing };
  }

  async function sendFriendRequest({ fromUserId, toUserId }) {
    if (fromUserId === toUserId) {
      const err = new Error('Cannot send friend request to yourself');
      err.code = 'SELF_REQUEST';
      throw err;
    }

    const target = await findUserById(toUserId);
    if (!target) {
      const err = new Error('User not found');
      err.code = 'USER_NOT_FOUND';
      throw err;
    }

    if (usePostgres) {
      const existing = await pool.query(
        `SELECT id, from_user_id AS "fromUserId", to_user_id AS "toUserId", status
         FROM friend_requests
         WHERE (from_user_id = $1 AND to_user_id = $2)
            OR (from_user_id = $2 AND to_user_id = $1)
         ORDER BY updated_at DESC`,
        [fromUserId, toUserId]
      );

      for (const row of existing.rows) {
        if (row.status === 'accepted') return { status: 'already_friends', requestId: row.id };
        if (row.status === 'pending' && row.fromUserId === fromUserId) {
          return { status: 'already_sent', requestId: row.id };
        }
        if (row.status === 'pending' && row.fromUserId === toUserId) {
          await pool.query(
            `UPDATE friend_requests SET status = 'accepted', updated_at = NOW() WHERE id = $1`,
            [row.id]
          );
          return { status: 'accepted', requestId: row.id };
        }
      }

      // Reuse an older rejected row if present, or insert a new pending request
      const exactRow = existing.rows.find((r) => r.fromUserId === fromUserId && r.toUserId === toUserId);
      if (exactRow) {
        await pool.query(
          `UPDATE friend_requests SET status = 'pending', updated_at = NOW() WHERE id = $1`,
          [exactRow.id]
        );
        return { status: 'pending', requestId: exactRow.id };
      }

      // Clean up reverse rejected row if any so only one row tracks the pair
      await pool.query(
        `DELETE FROM friend_requests WHERE from_user_id = $2 AND to_user_id = $1 AND status = 'rejected'`,
        [fromUserId, toUserId]
      );

      const ins = await pool.query(
        `INSERT INTO friend_requests (from_user_id, to_user_id, status)
         VALUES ($1, $2, 'pending')
         RETURNING id`,
        [fromUserId, toUserId]
      );
      return { status: 'pending', requestId: ins.rows[0].id };
    }

    const state = loadLocal();
    const pairRows = state.friendRequests.filter(
      (fr) =>
        (fr.fromUserId === fromUserId && fr.toUserId === toUserId) ||
        (fr.fromUserId === toUserId && fr.toUserId === fromUserId)
    );

    for (const row of pairRows) {
      if (row.status === 'accepted') return { status: 'already_friends', requestId: row.id };
      if (row.status === 'pending' && row.fromUserId === fromUserId) {
        return { status: 'already_sent', requestId: row.id };
      }
      if (row.status === 'pending' && row.fromUserId === toUserId) {
        row.status = 'accepted';
        row.updatedAt = new Date().toISOString();
        saveLocal(state);
        return { status: 'accepted', requestId: row.id };
      }
    }

    state.friendRequests = state.friendRequests.filter(
      (fr) => !(fr.fromUserId === toUserId && fr.toUserId === fromUserId && fr.status === 'rejected')
    );

    const exact = state.friendRequests.find(
      (fr) => fr.fromUserId === fromUserId && fr.toUserId === toUserId
    );
    if (exact) {
      exact.status = 'pending';
      exact.updatedAt = new Date().toISOString();
      saveLocal(state);
      return { status: 'pending', requestId: exact.id };
    }

    const created = {
      id: state.nextRequestId++,
      fromUserId,
      toUserId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    state.friendRequests.push(created);
    saveLocal(state);
    return { status: 'pending', requestId: created.id };
  }

  async function respondToFriendRequest({ requestId, currentUserId, action }) {
    const nextStatus = action === 'accept' ? 'accepted' : 'rejected';

    if (usePostgres) {
      const res = await pool.query(
        `UPDATE friend_requests
         SET status = $1, updated_at = NOW()
         WHERE id = $2 AND to_user_id = $3 AND status = 'pending'
         RETURNING id, from_user_id AS "fromUserId", to_user_id AS "toUserId", status`,
        [nextStatus, requestId, currentUserId]
      );
      return res.rows[0] || null;
    }

    const state = loadLocal();
    const row = state.friendRequests.find(
      (fr) => fr.id === Number(requestId) && fr.toUserId === currentUserId && fr.status === 'pending'
    );
    if (!row) return null;
    row.status = nextStatus;
    row.updatedAt = new Date().toISOString();
    saveLocal(state);
    return {
      id: row.id,
      fromUserId: row.fromUserId,
      toUserId: row.toUserId,
      status: row.status
    };
  }

  async function areFriends(userA, userB) {
    if (usePostgres) {
      const res = await pool.query(
        `SELECT 1 FROM friend_requests
         WHERE ((from_user_id = $1 AND to_user_id = $2) OR (from_user_id = $2 AND to_user_id = $1))
           AND status = 'accepted'
         LIMIT 1`,
        [userA, userB]
      );
      return res.rowCount > 0;
    }

    const state = loadLocal();
    return state.friendRequests.some(
      (fr) =>
        fr.status === 'accepted' &&
        ((fr.fromUserId === userA && fr.toUserId === userB) ||
          (fr.fromUserId === userB && fr.toUserId === userA))
    );
  }

  async function removeFriend({ userId, friendId }) {
    if (usePostgres) {
      const res = await pool.query(
        `DELETE FROM friend_requests
         WHERE ((from_user_id = $1 AND to_user_id = $2) OR (from_user_id = $2 AND to_user_id = $1))
           AND status = 'accepted'`,
        [userId, friendId]
      );
      return res.rowCount > 0;
    }

    const state = loadLocal();
    const before = state.friendRequests.length;
    state.friendRequests = state.friendRequests.filter(
      (fr) =>
        !(
          fr.status === 'accepted' &&
          ((fr.fromUserId === userId && fr.toUserId === friendId) ||
            (fr.fromUserId === friendId && fr.toUserId === userId))
        )
    );
    if (state.friendRequests.length !== before) {
      saveLocal(state);
      return true;
    }
    return false;
  }

  async function close() {
    if (pool) {
      await pool.end();
      pool = null;
    }
  }

  return {
    mode: usePostgres ? 'postgres' : 'local',
    init,
    createUser,
    findUserByUsername,
    findUserById,
    searchUsers,
    getFriendsState,
    sendFriendRequest,
    respondToFriendRequest,
    areFriends,
    removeFriend,
    close
  };
}

module.exports = { createDb };
