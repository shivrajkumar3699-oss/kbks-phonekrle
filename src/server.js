const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { WebSocketServer, WebSocket } = require('ws');
const { createDb } = require('./db');
const { createIceProvider } = require('./ice');

/**
 * Lightweight zero-dependency .env loader so the project works on any Node >= 18.
 */
function loadDotEnv(envPath = path.join(process.cwd(), '.env')) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

const USERNAME_RE = /^[a-zA-Z0-9_.]{3,24}$/;

async function createAppServer(options = {}) {
  const port = options.port !== undefined ? options.port : Number(process.env.PORT || 3000);
  const jwtSecret =
    options.jwtSecret ||
    process.env.JWT_SECRET ||
    crypto.createHash('sha256').update(`kbks-dev-${process.cwd()}`).digest('hex');

  const db = createDb({
    databaseUrl: options.databaseUrl !== undefined ? options.databaseUrl : process.env.DATABASE_URL,
    localFilePath: options.localFilePath
  });
  const { mode: dbMode } = await db.init();

  if (process.env.RENDER && dbMode === 'local') {
    console.warn(
      '[WARN] Running on Render without DATABASE_URL! User data will be lost on restart. Set DATABASE_URL to your Neon/Supabase Postgres URL.'
    );
  }

  const iceProvider = createIceProvider({
    meteredDomain: options.meteredDomain ?? process.env.METERED_DOMAIN,
    meteredApiKey: options.meteredApiKey ?? process.env.METERED_API_KEY
  });

  const app = express();
  app.use(express.json({ limit: '64kb' }));

  const publicDir = path.join(__dirname, '..', 'public');
  app.use(express.static(publicDir, { maxAge: 0 }));

  function signToken(user) {
    return jwt.sign({ sub: user.id, username: user.username }, jwtSecret, { expiresIn: '90d' });
  }

  function authenticateToken(token) {
    const payload = jwt.verify(token, jwtSecret);
    return { id: Number(payload.sub), username: payload.username };
  }

  async function requireAuth(req, res, next) {
    try {
      const header = req.headers.authorization || '';
      const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
      if (!token) return res.status(401).json({ error: 'Please login first.' });

      const claims = authenticateToken(token);
      const user = await db.findUserById(claims.id);
      if (!user) return res.status(401).json({ error: 'Session expired. Please login again.' });

      req.user = user;
      return next();
    } catch {
      return res.status(401).json({ error: 'Invalid or expired session. Please login again.' });
    }
  }

  // Real-time socket registry: userId -> Set<WebSocket>
  const userSockets = new Map();
  // Active calls: userId -> peerUserId
  const activeCalls = new Map();

  function isUserOnline(userId) {
    const set = userSockets.get(userId);
    if (!set) return false;
    for (const ws of set) {
      if (ws.readyState === WebSocket.OPEN) return true;
    }
    return false;
  }

  function isUserBusy(userId) {
    return activeCalls.has(userId);
  }

  function sendToUser(userId, payload) {
    const set = userSockets.get(userId);
    if (!set) return false;
    const raw = JSON.stringify(payload);
    let delivered = false;
    for (const ws of set) {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(raw);
        delivered = true;
      }
    }
    return delivered;
  }

  async function notifyFriendsPresence(userId) {
    try {
      const { friends } = await db.getFriendsState(userId);
      const online = isUserOnline(userId);
      const busy = isUserBusy(userId);
      for (const f of friends) {
        sendToUser(f.id, { type: 'presence', userId, online, busy });
      }
    } catch (err) {
      console.error('[Presence] Failed to broadcast presence:', err.message);
    }
  }

  // --- REST API Routes ---

  app.get('/api/health', (req, res) => {
    res.json({
      ok: true,
      app: 'KBKS PHONEKRLE',
      dbMode,
      turnSource: iceProvider.getTurnSourceLabel(),
      onlineCount: userSockets.size,
      uptimeSec: Math.round(process.uptime())
    });
  });

  app.post('/api/auth/signup', async (req, res) => {
    try {
      const username = String(req.body?.username || '').trim();
      const password = String(req.body?.password || '');

      if (!USERNAME_RE.test(username)) {
        return res.status(400).json({
          error: 'Username 3-24 characters ka hona chahiye (sirf letters, numbers, _ ya .).'
        });
      }
      if (password.length < 4 || password.length > 72) {
        return res.status(400).json({
          error: 'Password kam se kam 4 characters ka rakhein.'
        });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = await db.createUser({ username, passwordHash });
      const token = signToken(user);
      return res.status(201).json({ token, user });
    } catch (err) {
      if (err.code === 'USERNAME_TAKEN') {
        return res.status(409).json({ error: 'Ye username pehle se liya ja chuka hai. Koi aur choose karein.' });
      }
      console.error('[Signup]', err);
      return res.status(500).json({ error: 'Signup mein kuch problem aayi. Dobara try karein.' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const username = String(req.body?.username || '').trim();
      const password = String(req.body?.password || '');

      if (!username || !password) {
        return res.status(400).json({ error: 'Username aur password dono daalein.' });
      }

      const user = await db.findUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: 'Username ya password galat hai.' });
      }

      const ok = await bcrypt.compare(password, user.passwordHash);
      if (!ok) {
        return res.status(401).json({ error: 'Username ya password galat hai.' });
      }

      const safeUser = { id: user.id, username: user.username, createdAt: user.createdAt };
      const token = signToken(safeUser);
      return res.json({ token, user: safeUser });
    } catch (err) {
      console.error('[Login]', err);
      return res.status(500).json({ error: 'Login mein problem aayi.' });
    }
  });

  app.get('/api/auth/me', requireAuth, (req, res) => {
    res.json({ user: req.user });
  });

  app.get('/api/ice-config', requireAuth, async (req, res) => {
    const config = await iceProvider.getIceConfig();
    res.json(config);
  });

  app.get('/api/users/search', requireAuth, async (req, res) => {
    try {
      const q = String(req.query.q || '').trim();
      if (q.length < 1) return res.json({ users: [] });
      const rows = await db.searchUsers({ query: q, currentUserId: req.user.id });
      const users = rows.map((u) => ({
        ...u,
        online: isUserOnline(u.id),
        busy: isUserBusy(u.id)
      }));
      return res.json({ users });
    } catch (err) {
      console.error('[Search]', err);
      return res.status(500).json({ error: 'User search fail ho gayi.' });
    }
  });

  app.get('/api/friends', requireAuth, async (req, res) => {
    try {
      const state = await db.getFriendsState(req.user.id);
      const friends = state.friends.map((f) => ({
        ...f,
        online: isUserOnline(f.id),
        busy: isUserBusy(f.id)
      }));
      return res.json({
        friends,
        incoming: state.incoming,
        outgoing: state.outgoing
      });
    } catch (err) {
      console.error('[Friends]', err);
      return res.status(500).json({ error: 'Friends list load nahi ho paayi.' });
    }
  });

  app.post('/api/friends/request', requireAuth, async (req, res) => {
    try {
      const targetUserId = Number(req.body?.targetUserId);
      if (!Number.isInteger(targetUserId) || targetUserId <= 0) {
        return res.status(400).json({ error: 'Invalid user ID.' });
      }

      const result = await db.sendFriendRequest({
        fromUserId: req.user.id,
        toUserId: targetUserId
      });

      if (result.status === 'pending') {
        sendToUser(targetUserId, {
          type: 'friend-request-received',
          fromUser: { id: req.user.id, username: req.user.username },
          requestId: result.requestId
        });
      } else if (result.status === 'accepted') {
        sendToUser(targetUserId, {
          type: 'friend-request-accepted',
          byUser: { id: req.user.id, username: req.user.username }
        });
        await notifyFriendsPresence(req.user.id);
        await notifyFriendsPresence(targetUserId);
      }

      return res.json(result);
    } catch (err) {
      if (err.code === 'SELF_REQUEST') {
        return res.status(400).json({ error: 'Khud ko friend request nahi bhej sakte.' });
      }
      if (err.code === 'USER_NOT_FOUND') {
        return res.status(404).json({ error: 'Ye user nahi mila.' });
      }
      console.error('[FriendRequest]', err);
      return res.status(500).json({ error: 'Friend request bhejne mein error aaya.' });
    }
  });

  app.post('/api/friends/respond', requireAuth, async (req, res) => {
    try {
      const requestId = Number(req.body?.requestId);
      const action = req.body?.action;
      if (!Number.isInteger(requestId) || !['accept', 'reject'].includes(action)) {
        return res.status(400).json({ error: 'Invalid request response.' });
      }

      const updated = await db.respondToFriendRequest({
        requestId,
        currentUserId: req.user.id,
        action
      });
      if (!updated) {
        return res.status(404).json({ error: 'Friend request nahi mili ya already handle ho chuki hai.' });
      }

      if (action === 'accept') {
        sendToUser(updated.fromUserId, {
          type: 'friend-request-accepted',
          byUser: { id: req.user.id, username: req.user.username }
        });
        await notifyFriendsPresence(req.user.id);
        await notifyFriendsPresence(updated.fromUserId);
      } else {
        sendToUser(updated.fromUserId, {
          type: 'friend-request-rejected',
          byUserId: req.user.id
        });
      }

      return res.json({ ok: true, status: updated.status });
    } catch (err) {
      console.error('[FriendRespond]', err);
      return res.status(500).json({ error: 'Request update nahi ho paayi.' });
    }
  });

  app.delete('/api/friends/:friendId', requireAuth, async (req, res) => {
    try {
      const friendId = Number(req.params.friendId);
      if (!Number.isInteger(friendId) || friendId <= 0) {
        return res.status(400).json({ error: 'Invalid friend ID.' });
      }
      const removed = await db.removeFriend({ userId: req.user.id, friendId });
      if (removed) {
        sendToUser(friendId, { type: 'friend-removed', byUserId: req.user.id });
      }
      return res.json({ ok: true, removed });
    } catch (err) {
      console.error('[Unfriend]', err);
      return res.status(500).json({ error: 'Friend remove karne mein error aaya.' });
    }
  });

  // Fallback for SPA/PWA routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'));
  });

  // --- HTTP + WebSocket Signaling Server ---
  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', async (ws, req) => {
    let currentUser = null;
    try {
      const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const token = url.searchParams.get('token') || '';
      const claims = authenticateToken(token);
      const user = await db.findUserById(claims.id);
      if (!user) {
        ws.close(4001, 'User not found');
        return;
      }
      currentUser = user;
    } catch {
      ws.close(4001, 'Unauthorized');
      return;
    }

    const userId = currentUser.id;
    if (!userSockets.has(userId)) userSockets.set(userId, new Set());
    userSockets.get(userId).add(ws);
    ws.isAlive = true;

    ws.send(JSON.stringify({ type: 'connected', userId, username: currentUser.username }));
    notifyFriendsPresence(userId);

    ws.on('pong', () => {
      ws.isAlive = true;
    });

    ws.on('message', async (raw) => {
      let msg;
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        return;
      }

      if (msg.type === 'ping') {
        ws.send(JSON.stringify({ type: 'pong' }));
        return;
      }

      const targetId = Number(msg.toUserId);
      if (!Number.isInteger(targetId) || targetId <= 0 || targetId === userId) return;

      // Enforce friendship before relaying any call signaling
      const allowed = await db.areFriends(userId, targetId);
      if (!allowed) {
        ws.send(JSON.stringify({ type: 'call-error', toUserId: targetId, reason: 'not-friends' }));
        return;
      }

      switch (msg.type) {
        case 'call-offer': {
          if (!isUserOnline(targetId)) {
            ws.send(JSON.stringify({ type: 'call-unavailable', toUserId: targetId, reason: 'offline' }));
            return;
          }
          if (isUserBusy(targetId) && activeCalls.get(targetId) !== userId) {
            ws.send(JSON.stringify({ type: 'call-busy', toUserId: targetId }));
            return;
          }
          activeCalls.set(userId, targetId);
          activeCalls.set(targetId, userId);
          notifyFriendsPresence(userId);
          notifyFriendsPresence(targetId);

          sendToUser(targetId, {
            type: 'incoming-call',
            fromUserId: userId,
            fromUsername: currentUser.username,
            callType: msg.callType === 'audio' ? 'audio' : 'video',
            sdp: msg.sdp
          });
          break;
        }

        case 'call-answer': {
          sendToUser(targetId, {
            type: 'call-answer',
            fromUserId: userId,
            sdp: msg.sdp
          });
          break;
        }

        case 'call-renegotiate': {
          sendToUser(targetId, {
            type: 'call-renegotiate',
            fromUserId: userId,
            sdp: msg.sdp
          });
          break;
        }

        case 'ice-candidate': {
          sendToUser(targetId, {
            type: 'ice-candidate',
            fromUserId: userId,
            candidate: msg.candidate
          });
          break;
        }

        case 'call-reject':
        case 'call-cancel':
        case 'call-end': {
          if (activeCalls.get(userId) === targetId) activeCalls.delete(userId);
          if (activeCalls.get(targetId) === userId) activeCalls.delete(targetId);
          notifyFriendsPresence(userId);
          notifyFriendsPresence(targetId);

          sendToUser(targetId, {
            type: msg.type,
            fromUserId: userId
          });
          break;
        }

        default:
          break;
      }
    });

    ws.on('close', () => {
      const set = userSockets.get(userId);
      if (set) {
        set.delete(ws);
        if (set.size === 0) {
          userSockets.delete(userId);
          const peerId = activeCalls.get(userId);
          if (peerId) {
            activeCalls.delete(userId);
            if (activeCalls.get(peerId) === userId) activeCalls.delete(peerId);
            sendToUser(peerId, { type: 'call-end', fromUserId: userId, reason: 'disconnected' });
            notifyFriendsPresence(peerId);
          }
          notifyFriendsPresence(userId);
        }
      }
    });
  });

  // Keep WebSocket alive across mobile proxies & Render load balancers
  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (ws.isAlive === false) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      ws.ping();
    }
  }, 25000);
  heartbeat.unref();

  await new Promise((resolve) => server.listen(port, resolve));
  const actualPort = server.address().port;

  async function shutdown() {
    clearInterval(heartbeat);
    for (const ws of wss.clients) ws.terminate();
    await new Promise((resolve) => wss.close(resolve));
    await new Promise((resolve) => server.close(resolve));
    await db.close();
  }

  return { app, server, wss, db, port: actualPort, shutdown };
}

if (require.main === module) {
  loadDotEnv();
  createAppServer()
    .then(({ port, db }) => {
      console.log(`KBKS PHONEKRLE running on http://localhost:${port} (db: ${db.mode})`);
    })
    .catch((err) => {
      console.error('Failed to start KBKS PHONEKRLE:', err);
      process.exit(1);
    });
}

module.exports = { createAppServer, loadDotEnv };
