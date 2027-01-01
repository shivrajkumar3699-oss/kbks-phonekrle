const assert = require('assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { WebSocket } = require('ws');
const { createAppServer } = require('../src/server');

async function jsonFetch(baseUrl, route, { method = 'GET', token, body } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${baseUrl}${route}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  const data = await res.json();
  return { status: res.status, data };
}

function connectWs(wsUrl, token) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`${wsUrl}?token=${encodeURIComponent(token)}`);
    const inbox = [];
    const waiters = [];

    ws.on('message', (raw) => {
      const msg = JSON.parse(raw.toString());
      const idx = waiters.findIndex((w) => w.predicate(msg));
      if (idx >= 0) {
        const [waiter] = waiters.splice(idx, 1);
        clearTimeout(waiter.timer);
        waiter.resolve(msg);
      } else {
        inbox.push(msg);
      }
    });

    ws.waitFor = (predicate, timeoutMs = 4000) => {
      const existingIdx = inbox.findIndex(predicate);
      if (existingIdx >= 0) {
        return Promise.resolve(inbox.splice(existingIdx, 1)[0]);
      }
      return new Promise((res, rej) => {
        const timer = setTimeout(() => {
          const i = waiters.findIndex((w) => w.resolve === res);
          if (i >= 0) waiters.splice(i, 1);
          rej(new Error('Timed out waiting for WebSocket message'));
        }, timeoutMs);
        waiters.push({ predicate, resolve: res, reject: rej, timer });
      });
    };

    ws.once('open', () => resolve(ws));
    ws.once('error', reject);
  });
}

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kbks-test-'));
  const localDbPath = path.join(tmpDir, 'test-db.json');

  const srv = await createAppServer({
    port: 0,
    databaseUrl: '',
    localFilePath: localDbPath,
    jwtSecret: 'test-secret-kbks',
    ringTimeoutMs: 700
  });

  const baseUrl = `http://127.0.0.1:${srv.port}`;
  const wsUrl = `ws://127.0.0.1:${srv.port}/ws`;

  let wsA;
  let wsB;

  try {
    // 1. Health check
    const health = await jsonFetch(baseUrl, '/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.data.ok, true);
    assert.strictEqual(health.data.app, 'KBKS PHONEKRLE');
    assert.strictEqual(health.data.dbMode, 'local');

    const apkInfo = await jsonFetch(baseUrl, '/api/apk-info');
    assert.strictEqual(apkInfo.status, 200);

    // 2. Sign up User A and User B
    const signupA = await jsonFetch(baseUrl, '/api/auth/signup', {
      method: 'POST',
      body: { username: 'Shivraj_01', password: 'secret123' }
    });
    assert.strictEqual(signupA.status, 201);
    assert.strictEqual(signupA.data.user.username, 'Shivraj_01');

    // Duplicate username rejected (case-insensitive)
    const dupA = await jsonFetch(baseUrl, '/api/auth/signup', {
      method: 'POST',
      body: { username: 'shivraj_01', password: 'secret123' }
    });
    assert.strictEqual(dupA.status, 409);

    const signupB = await jsonFetch(baseUrl, '/api/auth/signup', {
      method: 'POST',
      body: { username: 'Dost_02', password: 'mypassword' }
    });
    assert.strictEqual(signupB.status, 201);

    // 3. Re-login test (simulating app delete & reinstall -> login with old credentials)
    const reloginA = await jsonFetch(baseUrl, '/api/auth/login', {
      method: 'POST',
      body: { username: 'shivraj_01', password: 'secret123' }
    });
    assert.strictEqual(reloginA.status, 200);
    const tokenA = reloginA.data.token;
    const tokenB = signupB.data.token;
    const userA = reloginA.data.user;
    const userB = signupB.data.user;

    // 4. ICE config check: Google + ExpressTURN STUN, zero Cloudflare, zero dead openrelay sinkholes
    const ice = await jsonFetch(baseUrl, '/api/ice-config', { token: tokenA });
    assert.strictEqual(ice.status, 200);
    const urls = ice.data.iceServers.flatMap((s) => (Array.isArray(s.urls) ? s.urls : [s.urls]));
    assert(urls.some((u) => u.includes('stun.l.google.com')));
    assert(urls.some((u) => u.includes('expressturn.com')));
    assert(!urls.some((u) => u.toLowerCase().includes('cloudflare')));

    // 5. Connect WebSockets
    wsA = await connectWs(wsUrl, tokenA);
    await wsA.waitFor((m) => m.type === 'connected');
    wsB = await connectWs(wsUrl, tokenB);
    await wsB.waitFor((m) => m.type === 'connected');

    // 6. Non-friend call should be blocked
    wsA.send(JSON.stringify({ type: 'call-offer', toUserId: userB.id, callType: 'video', sdp: { type: 'offer', sdp: 'fake' } }));
    const blocked = await wsA.waitFor((m) => m.type === 'call-error');
    assert.strictEqual(blocked.reason, 'not-friends');

    // 7. Search username & send friend request
    const search = await jsonFetch(baseUrl, '/api/users/search?q=dost', { token: tokenA });
    assert.strictEqual(search.status, 200);
    assert.strictEqual(search.data.users.length, 1);
    assert.strictEqual(search.data.users[0].username, 'Dost_02');
    assert.strictEqual(search.data.users[0].relation, 'none');

    const reqFriend = await jsonFetch(baseUrl, '/api/friends/request', {
      method: 'POST',
      token: tokenA,
      body: { targetUserId: userB.id }
    });
    assert.strictEqual(reqFriend.status, 200);
    assert.strictEqual(reqFriend.data.status, 'pending');

    const notif = await wsB.waitFor((m) => m.type === 'friend-request-received');
    assert.strictEqual(notif.fromUser.username, 'Shivraj_01');

    // 8. Accept friend request
    const accept = await jsonFetch(baseUrl, '/api/friends/respond', {
      method: 'POST',
      token: tokenB,
      body: { requestId: reqFriend.data.requestId, action: 'accept' }
    });
    assert.strictEqual(accept.status, 200);
    await wsA.waitFor((m) => m.type === 'friend-request-accepted');

    const friendsA = await jsonFetch(baseUrl, '/api/friends', { token: tokenA });
    assert.strictEqual(friendsA.data.friends.length, 1);
    assert.strictEqual(friendsA.data.friends[0].online, true);

    // 9. Video/Voice WebRTC signaling flow between friends
    wsA.send(JSON.stringify({
      type: 'call-offer',
      toUserId: userB.id,
      callType: 'video',
      sdp: { type: 'offer', sdp: 'v=0-mock-offer' }
    }));
    const firstRinging = await wsA.waitFor((m) => m.type === 'call-ringing');
    assert.strictEqual(firstRinging.waitingForUser, false);
    const incoming = await wsB.waitFor((m) => m.type === 'incoming-call');
    assert.strictEqual(incoming.fromUsername, 'Shivraj_01');
    assert.strictEqual(incoming.callType, 'video');

    wsB.send(JSON.stringify({
      type: 'call-answer',
      toUserId: userA.id,
      sdp: { type: 'answer', sdp: 'v=0-mock-answer' }
    }));
    const answer = await wsA.waitFor((m) => m.type === 'call-answer');
    assert.strictEqual(answer.sdp.sdp, 'v=0-mock-answer');

    wsA.send(JSON.stringify({
      type: 'ice-candidate',
      toUserId: userB.id,
      candidate: { candidate: 'candidate:1 1 UDP 2122252543 1.2.3.4 50000 typ host' }
    }));
    const cand = await wsB.waitFor((m) => m.type === 'ice-candidate');
    assert(cand.candidate.candidate.includes('candidate:1'));

    wsB.send(JSON.stringify({ type: 'call-end', toUserId: userA.id }));
    const ended = await wsA.waitFor((m) => m.type === 'call-end');
    assert.strictEqual(ended.fromUserId, userB.id);

    // 10. Pending ringing call delivered when receiver opens app / reconnects within ring window
    await new Promise((r) => {
      wsB.once('close', r);
      wsB.close();
    });
    await wsA.waitFor((m) => m.type === 'presence' && m.userId === userB.id && m.online === false);
    wsA.send(JSON.stringify({
      type: 'call-offer',
      toUserId: userB.id,
      callType: 'audio',
      sdp: { type: 'offer', sdp: 'v=0-pending-offer' }
    }));
    const ringingAck = await wsA.waitFor((m) => m.type === 'call-ringing');
    assert.strictEqual(ringingAck.waitingForUser, true);
    wsA.send(JSON.stringify({
      type: 'ice-candidate',
      toUserId: userB.id,
      candidate: { candidate: 'candidate:2 1 UDP 2122252543 1.2.3.4 50001 typ host' }
    }));

    // Verify HTTP /api/pending-call also returns the active ringing call
    const httpPending = await jsonFetch(baseUrl, '/api/pending-call', { token: tokenB });
    assert.strictEqual(httpPending.status, 200);
    assert.strictEqual(httpPending.data.pending.fromUsername, 'Shivraj_01');

    wsB = await connectWs(wsUrl, tokenB);
    await wsB.waitFor((m) => m.type === 'connected');
    const deliveredLater = await wsB.waitFor((m) => m.type === 'incoming-call');
    assert.strictEqual(deliveredLater.fromUsername, 'Shivraj_01');
    assert.strictEqual(deliveredLater.callType, 'audio');
    const bufferedCand = await wsB.waitFor((m) => m.type === 'ice-candidate');
    assert(bufferedCand.candidate.candidate.includes('candidate:2'));

    // 11. Ring timeout triggers call-timeout with peerUsername and call-cancel for receiver
    const timedOut = await wsA.waitFor((m) => m.type === 'call-timeout');
    assert.strictEqual(timedOut.peerUsername, 'Dost_02');
    const autoCancelled = await wsB.waitFor((m) => m.type === 'call-cancel');
    assert.strictEqual(autoCancelled.reason, 'timeout');

    // 12. Multi-user conference call (promote 1-on-1 to conference with User C)
    const signupC = await jsonFetch(baseUrl, '/api/auth/signup', {
      method: 'POST',
      body: { username: 'Dost_03', password: 'password123' }
    });
    assert.strictEqual(signupC.status, 201);
    const tokenC = signupC.data.token;
    const userC = signupC.data.user;
    const wsC = await connectWs(wsUrl, tokenC);
    await wsC.waitFor((m) => m.type === 'connected');

    try {
      const reqAC = await jsonFetch(baseUrl, '/api/friends/request', {
        method: 'POST',
        token: tokenA,
        body: { targetUserId: userC.id }
      });
      assert.strictEqual(reqAC.status, 200);
      const acceptAC = await jsonFetch(baseUrl, '/api/friends/respond', {
        method: 'POST',
        token: tokenC,
        body: { requestId: reqAC.data.requestId, action: 'accept' }
      });
      assert.strictEqual(acceptAC.status, 200);

      // Establish 1-on-1 call between A and B
      wsA.send(JSON.stringify({
        type: 'call-offer',
        toUserId: userB.id,
        callType: 'video',
        sdp: { type: 'offer', sdp: 'v=0-conf-init' }
      }));
      await wsB.waitFor((m) => m.type === 'incoming-call');
      wsB.send(JSON.stringify({
        type: 'call-answer',
        toUserId: userA.id,
        sdp: { type: 'answer', sdp: 'v=0-conf-init-ans' }
      }));
      await wsA.waitFor((m) => m.type === 'call-answer');

      // User A invites User C to conference
      wsA.send(JSON.stringify({
        type: 'conf-invite',
        toUserId: userC.id,
        callType: 'video'
      }));
      const confSent = await wsA.waitFor((m) => m.type === 'conf-invite-sent');
      assert.strictEqual(confSent.maxUsers, 9);
      const confStateA1 = await wsA.waitFor((m) => m.type === 'conf-state');
      assert.strictEqual(confStateA1.members.length, 2);

      const confIncomingC = await wsC.waitFor((m) => m.type === 'incoming-call');
      assert.strictEqual(confIncomingC.isConference, true);
      assert.strictEqual(confIncomingC.roomId, confSent.roomId);

      // User C joins conference
      wsC.send(JSON.stringify({ type: 'conf-join', roomId: confIncomingC.roomId }));
      const confStateC = await wsC.waitFor((m) => m.type === 'conf-state');
      assert.strictEqual(confStateC.members.length, 3);
      assert.strictEqual(confStateC.maxUsers, 9);

      // Mesh offer/answer/ice between B and C
      wsB.send(JSON.stringify({
        type: 'conf-offer',
        toUserId: userC.id,
        roomId: confIncomingC.roomId,
        sdp: { type: 'offer', sdp: 'v=0-mesh-offer' }
      }));
      const meshOffer = await wsC.waitFor((m) => m.type === 'conf-offer');
      assert.strictEqual(meshOffer.fromUserId, userB.id);

      wsC.send(JSON.stringify({
        type: 'conf-answer',
        toUserId: userB.id,
        roomId: confIncomingC.roomId,
        sdp: { type: 'answer', sdp: 'v=0-mesh-ans' }
      }));
      const meshAns = await wsB.waitFor((m) => m.type === 'conf-answer');
      assert.strictEqual(meshAns.fromUserId, userC.id);

      wsC.send(JSON.stringify({
        type: 'conf-ice',
        toUserId: userB.id,
        roomId: confIncomingC.roomId,
        candidate: { candidate: 'candidate:3 1 UDP 2122252543 1.2.3.4 50002 typ host' }
      }));
      const meshIce = await wsB.waitFor((m) => m.type === 'conf-ice');
      assert.strictEqual(meshIce.fromUserId, userC.id);

      // User C leaves, then A leaves (ending room for B)
      wsC.send(JSON.stringify({ type: 'conf-leave' }));
      const peerLeftA = await wsA.waitFor((m) => m.type === 'conf-peer-left' && m.userId === userC.id);
      assert.strictEqual(peerLeftA.userId, userC.id);
      wsA.send(JSON.stringify({ type: 'conf-leave' }));
      await wsB.waitFor((m) => m.type === 'call-end');
    } finally {
      wsC.close();
    }

    // 13. Ephemeral MyTune relay while ringing (zero server persistence)
    wsA.send(JSON.stringify({
      type: 'call-offer',
      toUserId: userB.id,
      callType: 'audio',
      sdp: { type: 'offer', sdp: 'v=0-mytune-test' }
    }));
    await wsB.waitFor((m) => m.type === 'incoming-call');
    wsB.send(JSON.stringify({
      type: 'mytune-audio',
      toUserId: userA.id,
      mimeType: 'audio/mpeg',
      dataBase64: 'SUQzAwAAAA=='
    }));
    const deliveredTune = await wsA.waitFor((m) => m.type === 'mytune-audio');
    assert.strictEqual(deliveredTune.fromUserId, userB.id);
    assert.strictEqual(deliveredTune.dataBase64, 'SUQzAwAAAA==');
    wsA.send(JSON.stringify({ type: 'call-cancel', toUserId: userB.id }));
    await wsB.waitFor((m) => m.type === 'call-cancel');

    // 14. P2P Chat transient relay + WebRTC DataChannel signaling check (zero server persistence)
    wsA.send(JSON.stringify({
      type: 'chat-text',
      toUserId: userB.id,
      msgId: 'msg-1',
      text: 'Bus mein hu, network weak hai',
      ts: Date.now()
    }));
    const chatRelayAck = await wsA.waitFor((m) => m.type === 'chat-relay-status' && m.msgId === 'msg-1');
    assert.strictEqual(chatRelayAck.delivered, true);
    const chatInB = await wsB.waitFor((m) => m.type === 'chat-text' && m.msgId === 'msg-1');
    assert.strictEqual(chatInB.text, 'Bus mein hu, network weak hai');

    wsA.send(JSON.stringify({
      type: 'chat-rtc-offer',
      toUserId: userB.id,
      sdp: { type: 'offer', sdp: 'v=0-chat-dc' }
    }));
    const chatDcOffer = await wsB.waitFor((m) => m.type === 'chat-rtc-offer');
    assert.strictEqual(chatDcOffer.fromUserId, userA.id);

    // 15. WebSocket live media relay fallback check (zero server persistence)
    wsA.send(JSON.stringify({ type: 'call-offer', toUserId: userB.id, callType: 'audio', sdp: { type: 'offer', sdp: 'v=0-relay' } }));
    await wsB.waitFor((m) => m.type === 'incoming-call');
    wsB.send(JSON.stringify({ type: 'call-answer', toUserId: userA.id, sdp: { type: 'answer', sdp: 'v=0-relay-ans' } }));
    await wsA.waitFor((m) => m.type === 'call-answer');
    wsA.send(JSON.stringify({ type: 'media-relay-start', toUserId: userB.id }));
    const relayStarted = await wsB.waitFor((m) => m.type === 'media-relay-start');
    assert.strictEqual(relayStarted.fromUserId, userA.id);
    wsA.send(JSON.stringify({ type: 'media-relay-audio', toUserId: userB.id, rate: 8000, pcm8: 'AAAA' }));
    const relayPcm = await wsB.waitFor((m) => m.type === 'media-relay-audio');
    assert.strictEqual(relayPcm.pcm8, 'AAAA');
    wsA.send(JSON.stringify({ type: 'call-end', toUserId: userB.id }));
    await wsB.waitFor((m) => m.type === 'call-end');

    // 16. Verify all ringtones (5 incoming + ring-ring ringback), custom icons, and lame.min.js are served with 200
    const requiredAssets = [
      '/vendor/lame.min.js',
      '/ringtones/ring-ring.mp3',
      '/ringtones/japanese%20folk.mp3',
      '/ringtones/moonlight.mp3',
      '/ringtones/sunshine.mp3',
      '/ringtones/universfield.mp3',
      '/ringtones/water%20droplets.mp3',
      '/assets/icons/audio-call-record.png',
      '/assets/icons/video-call-record.png',
      '/assets/icons/call-pick.png',
      '/assets/icons/call-end.png',
      '/assets/icons/mic-on.png',
      '/assets/icons/mic-off.png',
      '/assets/icons/cam-on.png',
      '/assets/icons/cam-off.png',
      '/assets/icons/video-call.png',
      '/assets/icons/hold.png',
      '/assets/icons/speaker-on.png',
      '/assets/icons/speaker-off.png',
      '/assets/icons/add-contact.png',
      '/assets/icons/edit-nickname.png',
      '/assets/icons/song-adjust.png'
    ];
    for (const asset of requiredAssets) {
      const r = await fetch(`${baseUrl}${asset}`);
      assert.strictEqual(r.status, 200, `Asset ${asset} returned ${r.status}`);
    }

    // 15. Verify APK hosting endpoint returns the built APK
    const apkMeta = await jsonFetch(baseUrl, '/api/apk-info');
    assert.strictEqual(apkMeta.status, 200);
    assert.strictEqual(apkMeta.data.available, true);
    assert.strictEqual(apkMeta.data.version, 'v0.3.2');
    assert(apkMeta.data.sizeBytes > 1000000, 'Expected APK size > 1MB');
    const apkRes = await fetch(`${baseUrl}/download/apk`, { method: 'HEAD' });
    assert.strictEqual(apkRes.status, 200);

    console.log('ALL E2E TESTS PASSED!');
  } finally {
    if (wsA) wsA.close();
    if (wsB) wsB.close();
    await srv.shutdown();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error('E2E test failed:', err);
  process.exit(1);
});
