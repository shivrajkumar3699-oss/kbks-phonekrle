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
  // Active calls: userId -> peerUserId (1-on-1)
  const activeCalls = new Map();
  // Conference rooms: roomId -> { id, callType, maxUsers, members: Map<userId, { id, username }>, pendingInvites: Set<userId> }
  const rooms = new Map();
  const userRoom = new Map();
  // Pending ringing calls waiting up to 45s: targetUserId -> pending call object
  const pendingCalls = new Map();
  const RING_TIMEOUT_MS = options.ringTimeoutMs ?? 45000;

  function clearPendingCall(targetUserId) {
    const entry = pendingCalls.get(targetUserId);
    if (!entry) return null;
    clearTimeout(entry.timer);
    pendingCalls.delete(targetUserId);
    if (entry.roomId) {
      const rm = rooms.get(entry.roomId);
      if (rm) rm.pendingInvites.delete(targetUserId);
    }
    return entry;
  }

  function broadcastRoom(room, payload, excludeUserId = null) {
    for (const memberId of room.members.keys()) {
      if (excludeUserId !== null && memberId === excludeUserId) continue;
      sendToUser(memberId, payload);
    }
  }

  async function ensureRoomForCall(userId, callTypeHint) {
    const existingRoomId = userRoom.get(userId);
    if (existingRoomId && rooms.has(existingRoomId)) {
      return rooms.get(existingRoomId);
    }
    const peerId = activeCalls.get(userId);
    const u1 = await db.findUserById(userId);
    const u2 = peerId ? await db.findUserById(peerId) : null;
    const callType = callTypeHint === 'audio' ? 'audio' : 'video';
    const maxUsers = callType === 'audio' ? 10 : 9;
    const roomId = crypto.randomUUID();
    const members = new Map();
    if (u1) members.set(u1.id, { id: u1.id, username: u1.username });
    if (u2) members.set(u2.id, { id: u2.id, username: u2.username });
    const room = { id: roomId, callType, maxUsers, members, pendingInvites: new Set() };
    rooms.set(roomId, room);
    for (const mid of members.keys()) userRoom.set(mid, roomId);
    broadcastRoom(room, {
      type: 'conf-state',
      roomId,
      callType,
      maxUsers,
      members: [...members.values()]
    });
    return room;
  }

  function removeUserFromRoom(userId) {
    const roomId = userRoom.get(userId);
    if (!roomId) return false;
    userRoom.delete(userId);
    activeCalls.delete(userId);
    const room = rooms.get(roomId);
    if (!room) return true;
    room.members.delete(userId);
    for (const [k, v] of activeCalls.entries()) {
      if (v === userId && !userRoom.has(k)) activeCalls.delete(k);
    }
    notifyFriendsPresence(userId);

    const remaining = [...room.members.values()];
    broadcastRoom(room, {
      type: 'conf-peer-left',
      roomId,
      userId,
      members: remaining
    });

    if (room.members.size <= 1 && room.pendingInvites.size === 0) {
      for (const rem of remaining) {
        userRoom.delete(rem.id);
        activeCalls.delete(rem.id);
        sendToUser(rem.id, { type: 'call-end', fromUserId: userId, roomId });
        notifyFriendsPresence(rem.id);
      }
      rooms.delete(roomId);
    }
    return true;
  }

  function isUserOnline(userId) {
    const set = userSockets.get(userId);
    if (!set) return false;
    for (const ws of set) {
      if (ws.readyState === WebSocket.OPEN) return true;
    }
    return false;
  }

  function isUserBusy(userId) {
    return activeCalls.has(userId) || userRoom.has(userId);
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

  app.get('/api/apk-info', (req, res) => {
    const apkPath = path.join(publicDir, 'downloads', 'KBKS-PK.apk');
    if (!fs.existsSync(apkPath)) {
      return res.json({ available: false });
    }
    const stat = fs.statSync(apkPath);
    return res.json({
      available: true,
      version: 'v0.3.2',
      filename: 'KBKS-PK.apk',
      sizeBytes: stat.size,
      url: '/download/apk'
    });
  });

  app.get('/download/apk', (req, res) => {
    const apkPath = path.join(publicDir, 'downloads', 'KBKS-PK.apk');
    if (!fs.existsSync(apkPath)) {
      return res.status(404).send('APK build abhi upload nahi hua hai.');
    }
    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    return res.download(apkPath, 'KBKS-PK.apk');
  });

  app.get('/api/pending-call', requireAuth, (req, res) => {
    const pendingForMe = pendingCalls.get(req.user.id);
    if (!pendingForMe || pendingForMe.expiresAt <= Date.now()) {
      return res.json({ pending: null });
    }
    return res.json({
      pending: {
        type: 'incoming-call',
        fromUserId: pendingForMe.fromUserId,
        fromUsername: pendingForMe.fromUsername,
        callType: pendingForMe.callType,
        sdp: pendingForMe.sdp,
        roomId: pendingForMe.roomId || null,
        isConference: Boolean(pendingForMe.isConference),
        participantCount: pendingForMe.participantCount || 2,
        remainingMs: Math.max(1000, pendingForMe.expiresAt - Date.now()),
        iceCandidates: pendingForMe.iceCandidates
      }
    });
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

    // If a friend is currently ringing this user (within 45s window), deliver immediately on connect/reopen
    const pendingForMe = pendingCalls.get(userId);
    if (pendingForMe && pendingForMe.expiresAt > Date.now()) {
      ws.send(
        JSON.stringify({
          type: 'incoming-call',
          fromUserId: pendingForMe.fromUserId,
          fromUsername: pendingForMe.fromUsername,
          callType: pendingForMe.callType,
          sdp: pendingForMe.sdp,
          roomId: pendingForMe.roomId || null,
          isConference: Boolean(pendingForMe.isConference),
          participantCount: pendingForMe.participantCount || 2,
          remainingMs: Math.max(1000, pendingForMe.expiresAt - Date.now())
        })
      );
      for (const candidate of pendingForMe.iceCandidates) {
        ws.send(
          JSON.stringify({
            type: 'ice-candidate',
            fromUserId: pendingForMe.fromUserId,
            candidate
          })
        );
      }
    }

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

      ws.isAlive = true;
      if (msg.type === 'ping' || msg.type === 'sync-pending-call') {
        if (msg.type === 'ping') ws.send(JSON.stringify({ type: 'pong' }));
        else ws.send(JSON.stringify({ type: 'sync-ack', ts: Date.now() }));
        const pendingForMe = pendingCalls.get(userId);
        if (pendingForMe && pendingForMe.expiresAt > Date.now()) {
          ws.send(
            JSON.stringify({
              type: 'incoming-call',
              fromUserId: pendingForMe.fromUserId,
              fromUsername: pendingForMe.fromUsername,
              callType: pendingForMe.callType,
              sdp: pendingForMe.sdp,
              roomId: pendingForMe.roomId || null,
              isConference: Boolean(pendingForMe.isConference),
              participantCount: pendingForMe.participantCount || 2,
              remainingMs: Math.max(1000, pendingForMe.expiresAt - Date.now())
            })
          );
          for (const candidate of pendingForMe.iceCandidates) {
            ws.send(
              JSON.stringify({
                type: 'ice-candidate',
                fromUserId: pendingForMe.fromUserId,
                candidate
              })
            );
          }
        }
        return;
      }

      if (msg.type === 'conf-join') {
        const room = rooms.get(String(msg.roomId || ''));
        if (!room) {
          ws.send(JSON.stringify({ type: 'call-cancel', reason: 'room-closed' }));
          return;
        }
        if (room.members.size >= room.maxUsers) {
          ws.send(JSON.stringify({ type: 'conf-limit', maxUsers: room.maxUsers }));
          return;
        }
        clearPendingCall(userId);
        room.pendingInvites.delete(userId);
        room.members.set(userId, { id: userId, username: currentUser.username });
        userRoom.set(userId, room.id);
        notifyFriendsPresence(userId);

        broadcastRoom(room, {
          type: 'conf-state',
          roomId: room.id,
          callType: room.callType,
          maxUsers: room.maxUsers,
          members: [...room.members.values()]
        });
        return;
      }

      if (msg.type === 'conf-leave') {
        clearPendingCall(userId);
        removeUserFromRoom(userId);
        return;
      }

      const targetId = Number(msg.toUserId);
      if (!Number.isInteger(targetId) || targetId <= 0 || targetId === userId) return;

      const sameRoom =
        userRoom.has(userId) && userRoom.get(userId) === userRoom.get(targetId);
      const allowed = sameRoom || (await db.areFriends(userId, targetId));
      if (!allowed) {
        ws.send(JSON.stringify({ type: 'call-error', toUserId: targetId, reason: 'not-friends' }));
        return;
      }

      switch (msg.type) {
        case 'call-offer': {
          if (isUserBusy(targetId) && activeCalls.get(targetId) !== userId) {
            ws.send(JSON.stringify({ type: 'call-busy', toUserId: targetId }));
            return;
          }
          if (isUserBusy(userId) && activeCalls.get(userId) !== targetId) {
            ws.send(JSON.stringify({ type: 'call-busy', toUserId: targetId }));
            return;
          }

          clearPendingCall(targetId);
          const targetUser = await db.findUserById(targetId);
          const callType = msg.callType === 'audio' ? 'audio' : 'video';
          const expiresAt = Date.now() + RING_TIMEOUT_MS;

          const timer = setTimeout(() => {
            const expired = clearPendingCall(targetId);
            if (!expired) return;
            if (activeCalls.get(userId) === targetId) activeCalls.delete(userId);
            if (activeCalls.get(targetId) === userId) activeCalls.delete(targetId);
            notifyFriendsPresence(userId);
            notifyFriendsPresence(targetId);

            sendToUser(userId, {
              type: 'call-timeout',
              toUserId: targetId,
              peerUsername: expired.toUsername
            });
            sendToUser(targetId, {
              type: 'call-cancel',
              fromUserId: userId,
              reason: 'timeout'
            });
          }, RING_TIMEOUT_MS);
          timer.unref();

          pendingCalls.set(targetId, {
            fromUserId: userId,
            fromUsername: currentUser.username,
            toUserId: targetId,
            toUsername: targetUser ? targetUser.username : 'User',
            callType,
            sdp: msg.sdp,
            iceCandidates: [],
            timer,
            expiresAt
          });

          activeCalls.set(userId, targetId);
          activeCalls.set(targetId, userId);
          notifyFriendsPresence(userId);
          notifyFriendsPresence(targetId);

          const delivered = sendToUser(targetId, {
            type: 'incoming-call',
            fromUserId: userId,
            fromUsername: currentUser.username,
            callType,
            sdp: msg.sdp,
            remainingMs: RING_TIMEOUT_MS
          });

          ws.send(
            JSON.stringify({
              type: 'call-ringing',
              toUserId: targetId,
              waitingForUser: !delivered,
              ringDurationMs: RING_TIMEOUT_MS
            })
          );
          break;
        }

        case 'call-answer': {
          clearPendingCall(userId);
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
          const pending = pendingCalls.get(targetId);
          if (pending && pending.fromUserId === userId && pending.iceCandidates.length < 60) {
            pending.iceCandidates.push(msg.candidate);
          }
          sendToUser(targetId, {
            type: 'ice-candidate',
            fromUserId: userId,
            candidate: msg.candidate
          });
          break;
        }

        case 'conf-invite': {
          if (isUserBusy(targetId)) {
            ws.send(JSON.stringify({ type: 'call-busy', toUserId: targetId }));
            return;
          }
          const room = await ensureRoomForCall(userId, msg.callType);
          if (room.members.size + room.pendingInvites.size >= room.maxUsers) {
            ws.send(JSON.stringify({ type: 'conf-limit', maxUsers: room.maxUsers, callType: room.callType }));
            return;
          }

          clearPendingCall(targetId);
          const targetUser = await db.findUserById(targetId);
          const expiresAt = Date.now() + RING_TIMEOUT_MS;
          room.pendingInvites.add(targetId);

          const timer = setTimeout(() => {
            const expired = clearPendingCall(targetId);
            if (!expired) return;
            room.pendingInvites.delete(targetId);
            sendToUser(userId, {
              type: 'call-timeout',
              toUserId: targetId,
              peerUsername: expired.toUsername,
              isConference: true
            });
            sendToUser(targetId, {
              type: 'call-cancel',
              fromUserId: userId,
              reason: 'timeout'
            });
          }, RING_TIMEOUT_MS);
          timer.unref();

          pendingCalls.set(targetId, {
            fromUserId: userId,
            fromUsername: currentUser.username,
            toUserId: targetId,
            toUsername: targetUser ? targetUser.username : 'User',
            callType: room.callType,
            sdp: null,
            roomId: room.id,
            isConference: true,
            participantCount: room.members.size,
            iceCandidates: [],
            timer,
            expiresAt
          });

          sendToUser(targetId, {
            type: 'incoming-call',
            fromUserId: userId,
            fromUsername: currentUser.username,
            callType: room.callType,
            sdp: null,
            roomId: room.id,
            isConference: true,
            participantCount: room.members.size,
            remainingMs: RING_TIMEOUT_MS
          });

          ws.send(JSON.stringify({
            type: 'conf-invite-sent',
            roomId: room.id,
            toUserId: targetId,
            maxUsers: room.maxUsers
          }));
          break;
        }

        case 'conf-offer':
        case 'conf-answer':
        case 'conf-ice': {
          sendToUser(targetId, {
            type: msg.type,
            fromUserId: userId,
            fromUsername: currentUser.username,
            roomId: msg.roomId,
            sdp: msg.sdp,
            candidate: msg.candidate
          });
          break;
        }

        case 'mytune-audio': {
          // Ephemeral device-to-caller MyTune relay while ringing (zero server/DB storage)
          const pendingForMe = pendingCalls.get(userId);
          if (!pendingForMe || pendingForMe.fromUserId !== targetId) break;
          const b64 = typeof msg.dataBase64 === 'string' ? msg.dataBase64 : '';
          if (!b64 || b64.length > 1800000) break;
          const mimeType = typeof msg.mimeType === 'string' ? msg.mimeType.slice(0, 64) : 'audio/mpeg';
          sendToUser(targetId, {
            type: 'mytune-audio',
            fromUserId: userId,
            mimeType,
            dataBase64: b64
          });
          break;
        }

        case 'call-hold': {
          const roomId = userRoom.get(userId);
          if (roomId && rooms.has(roomId)) {
            broadcastRoom(
              rooms.get(roomId),
              { type: 'call-hold', fromUserId: userId, held: Boolean(msg.held) },
              userId
            );
          } else {
            sendToUser(targetId, {
              type: 'call-hold',
              fromUserId: userId,
              held: Boolean(msg.held)
            });
          }
          break;
        }

        case 'call-reject':
        case 'call-cancel':
        case 'call-end': {
          const pendingForMe = clearPendingCall(userId);
          clearPendingCall(targetId);

          if (msg.type === 'call-end' && userRoom.has(userId)) {
            removeUserFromRoom(userId);
            break;
          }

          if (pendingForMe && pendingForMe.isConference) {
            sendToUser(targetId, {
              type: 'call-reject',
              fromUserId: userId,
              isConference: true
            });
            const rm = pendingForMe.roomId ? rooms.get(pendingForMe.roomId) : null;
            if (rm && rm.members.size <= 1 && rm.pendingInvites.size === 0) {
              for (const rem of rm.members.values()) {
                userRoom.delete(rem.id);
                activeCalls.delete(rem.id);
                sendToUser(rem.id, { type: 'call-end', fromUserId: userId, roomId: rm.id });
                notifyFriendsPresence(rem.id);
              }
              rooms.delete(rm.id);
            }
            const mySet = userSockets.get(userId);
            if (mySet) {
              const syncRaw = JSON.stringify({ type: 'call-cancel', fromUserId: targetId, reason: 'handled-elsewhere' });
              for (const otherWs of mySet) {
                if (otherWs !== ws && otherWs.readyState === WebSocket.OPEN) {
                  otherWs.send(syncRaw);
                }
              }
            }
            break;
          }

          if (activeCalls.get(userId) === targetId) activeCalls.delete(userId);
          if (activeCalls.get(targetId) === userId) activeCalls.delete(targetId);
          notifyFriendsPresence(userId);
          notifyFriendsPresence(targetId);

          sendToUser(targetId, {
            type: msg.type,
            fromUserId: userId
          });
          // Sync call-reject/end across any other sockets belonging to userId (e.g. WebView <-> Native service)
          const mySet = userSockets.get(userId);
          if (mySet) {
            const syncRaw = JSON.stringify({ type: 'call-cancel', fromUserId: targetId, reason: 'handled-elsewhere' });
            for (const otherWs of mySet) {
              if (otherWs !== ws && otherWs.readyState === WebSocket.OPEN) {
                otherWs.send(syncRaw);
              }
            }
          }
          break;
        }

        case 'chat-text': {
          // Transient P2P text relay — zero database or disk storage on server
          const delivered = sendToUser(targetId, {
            type: 'chat-text',
            fromUserId: userId,
            fromUsername: currentUser.username,
            msgId: String(msg.msgId || ''),
            text: String(msg.text || '').slice(0, 8000),
            ts: Number(msg.ts) || Date.now()
          });
          ws.send(JSON.stringify({
            type: 'chat-relay-status',
            toUserId: targetId,
            msgId: String(msg.msgId || ''),
            delivered
          }));
          break;
        }

        case 'chat-ack': {
          sendToUser(targetId, {
            type: 'chat-ack',
            fromUserId: userId,
            msgId: String(msg.msgId || '')
          });
          break;
        }

        case 'chat-typing': {
          sendToUser(targetId, {
            type: 'chat-typing',
            fromUserId: userId,
            typing: Boolean(msg.typing)
          });
          break;
        }

        case 'chat-rtc-offer':
        case 'chat-rtc-answer':
        case 'chat-rtc-ice': {
          // Pure WebRTC DataChannel signaling for direct unlimited-size device-to-device file transfer
          sendToUser(targetId, {
            type: msg.type,
            fromUserId: userId,
            fromUsername: currentUser.username,
            sdp: msg.sdp,
            candidate: msg.candidate
          });
          break;
        }

        case 'media-relay-start': {
          if (activeCalls.get(userId) !== targetId && !sameRoom) break;
          sendToUser(targetId, { type: 'media-relay-start', fromUserId: userId });
          break;
        }

        case 'media-relay-audio': {
          if (activeCalls.get(userId) !== targetId && !sameRoom) break;
          const pcm8 = typeof msg.pcm8 === 'string' ? msg.pcm8 : '';
          if (!pcm8 || pcm8.length > 24000) break;
          sendToUser(targetId, {
            type: 'media-relay-audio',
            fromUserId: userId,
            rate: Number(msg.rate) || 8000,
            pcm8
          });
          break;
        }

        case 'media-relay-frame': {
          if (activeCalls.get(userId) !== targetId && !sameRoom) break;
          const jpg = typeof msg.jpg === 'string' ? msg.jpg : '';
          if (!jpg || jpg.length > 90000) break;
          sendToUser(targetId, {
            type: 'media-relay-frame',
            fromUserId: userId,
            jpg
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
          if (userRoom.has(userId)) {
            removeUserFromRoom(userId);
          }
          const peerId = activeCalls.get(userId);
          if (peerId) {
            const pendingToPeer = pendingCalls.get(peerId);
            // If userId was the CALLER and disconnected before peer answered, cancel the call
            if (pendingToPeer && pendingToPeer.fromUserId === userId) {
              clearPendingCall(peerId);
              activeCalls.delete(userId);
              if (activeCalls.get(peerId) === userId) activeCalls.delete(peerId);
              sendToUser(peerId, { type: 'call-cancel', fromUserId: userId, reason: 'disconnected' });
              notifyFriendsPresence(peerId);
            } else if (!pendingCalls.has(userId)) {
              // Active established call dropped
              activeCalls.delete(userId);
              if (activeCalls.get(peerId) === userId) activeCalls.delete(peerId);
              sendToUser(peerId, { type: 'call-end', fromUserId: userId, reason: 'disconnected' });
              notifyFriendsPresence(peerId);
            }
            // Note: if pendingCalls.has(userId), keep the 60s ringing call alive so userId gets it upon immediate reconnect/wake!
          }
          notifyFriendsPresence(userId);
        }
      }
    });
  });

  // Keep WebSocket alive across mobile proxies & detect half-open 5G sockets faster
  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (ws.isAlive === false) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      ws.ping();
    }
  }, 12000);
  heartbeat.unref();

  await new Promise((resolve) => server.listen(port, resolve));
  const actualPort = server.address().port;

  async function shutdown() {
    clearInterval(heartbeat);
    for (const targetId of [...pendingCalls.keys()]) clearPendingCall(targetId);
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
