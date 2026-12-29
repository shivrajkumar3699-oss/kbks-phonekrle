(() => {
  const TOKEN_KEY = 'kbks_phonekrle_token';
  const USER_KEY = 'kbks_phonekrle_user';

  const els = {
    toast: document.getElementById('toast'),
    authView: document.getElementById('authView'),
    appView: document.getElementById('appView'),
    tabLogin: document.getElementById('tabLogin'),
    tabSignup: document.getElementById('tabSignup'),
    authForm: document.getElementById('authForm'),
    authUsername: document.getElementById('authUsername'),
    authPassword: document.getElementById('authPassword'),
    authError: document.getElementById('authError'),
    authSubmitBtn: document.getElementById('authSubmitBtn'),
    meUsername: document.getElementById('meUsername'),
    wsStatus: document.getElementById('wsStatus'),
    installBtn: document.getElementById('installBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    searchResults: document.getElementById('searchResults'),
    incomingSection: document.getElementById('incomingSection'),
    incomingBadge: document.getElementById('incomingBadge'),
    incomingList: document.getElementById('incomingList'),
    friendsBadge: document.getElementById('friendsBadge'),
    friendsList: document.getElementById('friendsList'),
    refreshBtn: document.getElementById('refreshBtn'),
    outgoingSection: document.getElementById('outgoingSection'),
    outgoingList: document.getElementById('outgoingList'),
    incomingCallOverlay: document.getElementById('incomingCallOverlay'),
    incomingAvatar: document.getElementById('incomingAvatar'),
    incomingCallLabel: document.getElementById('incomingCallLabel'),
    incomingCallerName: document.getElementById('incomingCallerName'),
    acceptCallBtn: document.getElementById('acceptCallBtn'),
    declineCallBtn: document.getElementById('declineCallBtn'),
    activeCallOverlay: document.getElementById('activeCallOverlay'),
    remoteVideo: document.getElementById('remoteVideo'),
    localVideo: document.getElementById('localVideo'),
    voiceStage: document.getElementById('voiceStage'),
    activePeerAvatar: document.getElementById('activePeerAvatar'),
    activePeerName: document.getElementById('activePeerName'),
    activeCallState: document.getElementById('activeCallState'),
    callTimer: document.getElementById('callTimer'),
    hudPeerName: document.getElementById('hudPeerName'),
    hudStatus: document.getElementById('hudStatus'),
    hudTimer: document.getElementById('hudTimer'),
    toggleMicBtn: document.getElementById('toggleMicBtn'),
    toggleCamBtn: document.getElementById('toggleCamBtn'),
    flipCamBtn: document.getElementById('flipCamBtn'),
    hangupBtn: document.getElementById('hangupBtn')
  };

  let authMode = 'login';
  let token = localStorage.getItem(TOKEN_KEY) || '';
  let currentUser = null;
  let ws = null;
  let wsReconnectTimer = null;
  let searchDebounce = null;
  let friendsState = { friends: [], incoming: [], outgoing: [] };
  let deferredInstallPrompt = null;

  // Call state
  let pc = null;
  let localStream = null;
  let remoteStream = null;
  let callState = null; // { peerId, peerUsername, callType, direction, status }
  let pendingOffer = null; // { fromUserId, fromUsername, callType, sdp }
  let pendingIceCandidates = [];
  let micEnabled = true;
  let camEnabled = true;
  let facingMode = 'user';
  let callTimerInterval = null;
  let callStartedAt = 0;
  let ringtoneInterval = null;
  let audioCtx = null;
  let wakeLock = null;
  let toastTimeout = null;

  // --- Utilities ---
  function showToast(msg, duration = 2800) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => els.toast.classList.add('hidden'), duration);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  async function api(path, opts = {}) {
    const headers = { ...(opts.headers || {}) };
    if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(path, {
      ...opts,
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function setWsStatus(state, label) {
    els.wsStatus.className = `status-pill ${state}`;
    els.wsStatus.textContent = label;
  }

  // --- PWA Install & Service Worker ---
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    els.installBtn.classList.remove('hidden');
  });

  els.installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const result = await deferredInstallPrompt.userChoice;
    if (result.outcome === 'accepted') {
      els.installBtn.classList.add('hidden');
      showToast('KBKS PHONEKRLE install ho gaya!');
    }
    deferredInstallPrompt = null;
  });

  // --- Audio Ringtone (Web Audio API, no mp3 files needed) ---
  function ensureAudioContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playChimeOnce() {
    try {
      ensureAudioContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const freqs = [523.25, 659.25];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.16);
        gain.gain.setValueAtTime(0.001, now + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.16 + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.16);
        osc.stop(now + idx * 0.16 + 0.36);
      });
    } catch {
      // Ignore autoplay blocks if user hasn't tapped yet
    }
  }

  function startRingtone() {
    stopRingtone();
    playChimeOnce();
    if (navigator.vibrate) navigator.vibrate([350, 200, 350]);
    ringtoneInterval = setInterval(() => {
      playChimeOnce();
      if (navigator.vibrate) navigator.vibrate([350, 200, 350]);
    }, 2100);
  }

  function stopRingtone() {
    if (ringtoneInterval) {
      clearInterval(ringtoneInterval);
      ringtoneInterval = null;
    }
    if (navigator.vibrate) navigator.vibrate(0);
  }

  // Unlock audio context on first touch/click
  document.addEventListener('pointerdown', ensureAudioContext, { passive: true });

  // --- Auth Flow ---
  function setAuthMode(mode) {
    authMode = mode;
    const isLogin = mode === 'login';
    els.tabLogin.classList.toggle('active', isLogin);
    els.tabSignup.classList.toggle('active', !isLogin);
    els.tabLogin.setAttribute('aria-selected', String(isLogin));
    els.tabSignup.setAttribute('aria-selected', String(!isLogin));
    els.authSubmitBtn.textContent = isLogin ? 'Login Karein' : 'Account Banayein';
    els.authPassword.setAttribute('autocomplete', isLogin ? 'current-password' : 'new-password');
    els.authError.classList.add('hidden');
  }

  els.tabLogin.addEventListener('click', () => setAuthMode('login'));
  els.tabSignup.addEventListener('click', () => setAuthMode('signup'));

  function showAuthScreen() {
    els.appView.classList.add('hidden');
    els.authView.classList.remove('hidden');
  }

  function showAppScreen() {
    els.authView.classList.add('hidden');
    els.appView.classList.remove('hidden');
    els.meUsername.textContent = `@${currentUser.username}`;
  }

  function saveSession(nextToken, user) {
    token = nextToken;
    currentUser = user;
    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  function clearSession() {
    token = '';
    currentUser = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    if (ws) {
      ws.close();
      ws = null;
    }
    clearTimeout(wsReconnectTimer);
    cleanupCallUI();
    showAuthScreen();
  }

  els.authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    els.authError.classList.add('hidden');
    els.authSubmitBtn.disabled = true;

    const username = els.authUsername.value.trim();
    const password = els.authPassword.value;
    const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/signup';

    try {
      const data = await api(endpoint, {
        method: 'POST',
        body: { username, password }
      });
      saveSession(data.token, data.user);
      els.authPassword.value = '';
      showAppScreen();
      connectWebSocket();
      await loadFriends();
      showToast(`Swagat hai, @${data.user.username}!`);
    } catch (err) {
      els.authError.textContent = err.message;
      els.authError.classList.remove('hidden');
    } finally {
      els.authSubmitBtn.disabled = false;
    }
  });

  els.logoutBtn.addEventListener('click', () => {
    clearSession();
    showToast('Logged out ho gaye.');
  });

  // --- Friends & Search ---
  async function loadFriends() {
    try {
      friendsState = await api('/api/friends');
      renderFriendsState();
    } catch (err) {
      if (err.status === 401) clearSession();
      else showToast(err.message);
    }
  }

  function renderFriendsState() {
    const { friends, incoming, outgoing } = friendsState;

    // Incoming requests
    els.incomingBadge.textContent = String(incoming.length);
    els.incomingSection.classList.toggle('hidden', incoming.length === 0);
    els.incomingList.innerHTML = incoming
      .map(
        (req) => `
        <div class="user-row">
          <div class="user-left">
            <div class="avatar">${escapeHtml(req.username[0].toUpperCase())}</div>
            <div class="user-meta">
              <div class="user-title">@${escapeHtml(req.username)}</div>
              <div class="user-state">Friend request aayi hai</div>
            </div>
          </div>
          <div class="row-actions">
            <button class="btn-sm accept" data-respond="${req.requestId}" data-action="accept">Accept</button>
            <button class="btn-sm reject" data-respond="${req.requestId}" data-action="reject">Decline</button>
          </div>
        </div>`
      )
      .join('');

    // Accepted friends
    els.friendsBadge.textContent = String(friends.length);
    if (friends.length === 0) {
      els.friendsList.innerHTML =
        '<div class="empty-state">Abhi koi friend nahi hai. Upar username search karke friend request bhejein!</div>';
    } else {
      els.friendsList.innerHTML = friends
        .map((f) => {
          const stateClass = f.busy ? 'busy' : f.online ? 'online' : '';
          const stateLabel = f.busy ? 'On a call' : f.online ? 'Online' : 'Offline';
          return `
            <div class="user-row">
              <div class="user-left">
                <div class="avatar">
                  ${escapeHtml(f.username[0].toUpperCase())}
                  <span class="avatar-dot ${stateClass}"></span>
                </div>
                <div class="user-meta">
                  <div class="user-title">@${escapeHtml(f.username)}</div>
                  <div class="user-state ${stateClass}">${stateLabel}</div>
                </div>
              </div>
              <div class="row-actions">
                <button class="call-btn voice" data-call-id="${f.id}" data-call-name="${escapeHtml(f.username)}" data-call-type="audio" title="Voice Call">📞</button>
                <button class="call-btn video" data-call-id="${f.id}" data-call-name="${escapeHtml(f.username)}" data-call-type="video" title="Video Call">📹</button>
                <button class="call-btn remove" data-unfriend-id="${f.id}" data-unfriend-name="${escapeHtml(f.username)}" title="Remove Friend">✕</button>
              </div>
            </div>`;
        })
        .join('');
    }

    // Outgoing requests
    els.outgoingSection.classList.toggle('hidden', outgoing.length === 0);
    els.outgoingList.innerHTML = outgoing
      .map(
        (req) => `
        <div class="user-row">
          <div class="user-left">
            <div class="avatar">${escapeHtml(req.username[0].toUpperCase())}</div>
            <div class="user-meta">
              <div class="user-title">@${escapeHtml(req.username)}</div>
              <div class="user-state">Accept hone ka wait kar rahe hain...</div>
            </div>
          </div>
          <span class="btn-sm muted">Sent</span>
        </div>`
      )
      .join('');
  }

  async function runSearch() {
    const q = els.searchInput.value.trim();
    els.searchClearBtn.classList.toggle('hidden', !q);
    if (!q) {
      els.searchResults.innerHTML = '';
      return;
    }

    try {
      const { users } = await api(`/api/users/search?q=${encodeURIComponent(q)}`);
      if (users.length === 0) {
        els.searchResults.innerHTML = `<div class="empty-state">"${escapeHtml(q)}" naam ka koi user nahi mila.</div>`;
        return;
      }

      els.searchResults.innerHTML = users
        .map((u) => {
          let actionHtml = `<button class="btn-sm add" data-add-id="${u.id}" data-add-name="${escapeHtml(u.username)}">Add Friend</button>`;
          if (u.relation === 'friends') actionHtml = '<span class="btn-sm muted">Friends ✓</span>';
          else if (u.relation === 'outgoing') actionHtml = '<span class="btn-sm muted">Sent</span>';
          else if (u.relation === 'incoming') actionHtml = `<button class="btn-sm accept" data-add-id="${u.id}" data-add-name="${escapeHtml(u.username)}">Accept</button>`;

          return `
            <div class="user-row">
              <div class="user-left">
                <div class="avatar">${escapeHtml(u.username[0].toUpperCase())}</div>
                <div class="user-meta">
                  <div class="user-title">@${escapeHtml(u.username)}</div>
                  <div class="user-state ${u.online ? 'online' : ''}">${u.online ? 'Online' : 'Offline'}</div>
                </div>
              </div>
              <div class="row-actions">${actionHtml}</div>
            </div>`;
        })
        .join('');
    } catch (err) {
      showToast(err.message);
    }
  }

  els.searchInput.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(runSearch, 240);
  });

  els.searchClearBtn.addEventListener('click', () => {
    els.searchInput.value = '';
    els.searchClearBtn.classList.add('hidden');
    els.searchResults.innerHTML = '';
  });

  els.refreshBtn.addEventListener('click', () => loadFriends());

  // Event delegation for search, incoming requests, and friends list actions
  document.addEventListener('click', async (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      const targetUserId = Number(addBtn.dataset.addId);
      const name = addBtn.dataset.addName;
      addBtn.disabled = true;
      try {
        const res = await api('/api/friends/request', {
          method: 'POST',
          body: { targetUserId }
        });
        showToast(
          res.status === 'accepted'
            ? `@${name} ab aapke friend ban gaye!`
            : `@${name} ko friend request bhej di!`
        );
        await Promise.all([loadFriends(), runSearch()]);
      } catch (err) {
        showToast(err.message);
        addBtn.disabled = false;
      }
      return;
    }

    const respBtn = e.target.closest('[data-respond]');
    if (respBtn) {
      const requestId = Number(respBtn.dataset.respond);
      const action = respBtn.dataset.action;
      respBtn.disabled = true;
      try {
        await api('/api/friends/respond', {
          method: 'POST',
          body: { requestId, action }
        });
        showToast(action === 'accept' ? 'Friend request accept ho gayi!' : 'Request decline kar di.');
        await Promise.all([loadFriends(), runSearch()]);
      } catch (err) {
        showToast(err.message);
        respBtn.disabled = false;
      }
      return;
    }

    const unfriendBtn = e.target.closest('[data-unfriend-id]');
    if (unfriendBtn) {
      const friendId = Number(unfriendBtn.dataset.unfriendId);
      const name = unfriendBtn.dataset.unfriendName;
      if (!window.confirm(`@${name} ko friends list se hatana hai?`)) return;
      try {
        await api(`/api/friends/${friendId}`, { method: 'DELETE' });
        showToast(`@${name} ko remove kar diya.`);
        await loadFriends();
      } catch (err) {
        showToast(err.message);
      }
      return;
    }

    const callBtn = e.target.closest('[data-call-id]');
    if (callBtn) {
      const peerId = Number(callBtn.dataset.callId);
      const peerUsername = callBtn.dataset.callName;
      const callType = callBtn.dataset.callType;
      startOutgoingCall({ peerId, peerUsername, callType });
    }
  });

  // --- WebSocket Signaling ---
  function connectWebSocket() {
    if (!token) return;
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    setWsStatus('connecting', 'Connecting...');
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${proto}//${window.location.host}/ws?token=${encodeURIComponent(token)}`);

    ws.addEventListener('open', () => {
      setWsStatus('online', 'Online');
    });

    ws.addEventListener('message', async (event) => {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }

      switch (msg.type) {
        case 'connected':
          setWsStatus('online', 'Online');
          loadFriends();
          break;

        case 'presence': {
          const friend = friendsState.friends.find((f) => f.id === msg.userId);
          if (friend) {
            friend.online = msg.online;
            friend.busy = msg.busy;
            renderFriendsState();
          }
          break;
        }

        case 'friend-request-received':
          showToast(`@${msg.fromUser.username} ne friend request bheji hai!`);
          loadFriends();
          break;

        case 'friend-request-accepted':
          showToast(`@${msg.byUser.username} ne aapki request accept kar li!`);
          loadFriends();
          if (els.searchInput.value.trim()) runSearch();
          break;

        case 'friend-request-rejected':
        case 'friend-removed':
          loadFriends();
          break;

        case 'incoming-call':
          handleIncomingCall(msg);
          break;

        case 'call-answer':
          await handleCallAnswer(msg);
          break;

        case 'call-renegotiate':
          await handleRenegotiate(msg);
          break;

        case 'ice-candidate':
          await handleRemoteIceCandidate(msg);
          break;

        case 'call-busy':
          showToast('Friend abhi kisi aur call par busy hai.');
          cleanupCallUI();
          break;

        case 'call-unavailable':
          showToast('Friend abhi offline hai. Unko app kholne ko bolein.');
          cleanupCallUI();
          break;

        case 'call-reject':
          showToast('Call decline kar di gayi.');
          cleanupCallUI();
          break;

        case 'call-cancel':
          showToast('Call cancel ho gayi.');
          cleanupCallUI();
          break;

        case 'call-end':
          showToast(msg.reason === 'disconnected' ? 'Dost ka connection kat gaya.' : 'Call khatam hui.');
          cleanupCallUI();
          break;

        default:
          break;
      }
    });

    ws.addEventListener('close', (ev) => {
      if (ev.code === 4001) {
        clearSession();
        return;
      }
      setWsStatus('offline', 'Reconnecting...');
      clearTimeout(wsReconnectTimer);
      wsReconnectTimer = setTimeout(connectWebSocket, 2500);
    });
  }

  function wsSend(payload) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
      return true;
    }
    return false;
  }

  // --- WebRTC Engine ---
  async function getMediaStream(callType, cameraFacing = 'user') {
    const audioConstraints = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    };
    const constraints =
      callType === 'video'
        ? {
            audio: audioConstraints,
            video: {
              facingMode: cameraFacing,
              width: { ideal: 1280, max: 1280 },
              height: { ideal: 720, max: 720 },
              frameRate: { ideal: 30, max: 30 }
            }
          }
        : { audio: audioConstraints, video: false };

    try {
      return await navigator.mediaDevices.getUserMedia(constraints);
    } catch (err) {
      if (callType === 'video') {
        // Fallback to relaxed video constraints on budget Android phones
        return await navigator.mediaDevices.getUserMedia({ audio: audioConstraints, video: true });
      }
      throw err;
    }
  }

  async function buildPeerConnection(peerId) {
    const { iceServers } = await api('/api/ice-config');
    const connection = new RTCPeerConnection({
      iceServers,
      iceCandidatePoolSize: 4
    });

    remoteStream = new MediaStream();
    els.remoteVideo.srcObject = remoteStream;

    connection.ontrack = (event) => {
      event.streams[0]?.getTracks().forEach((t) => remoteStream.addTrack(t));
      if (!event.streams[0] && event.track) remoteStream.addTrack(event.track);
    };

    connection.onicecandidate = (event) => {
      if (event.candidate) {
        wsSend({
          type: 'ice-candidate',
          toUserId: peerId,
          candidate: event.candidate
        });
      }
    };

    connection.oniceconnectionstatechange = async () => {
      if (!callState || !pc) return;
      const state = pc.iceConnectionState;
      if (state === 'connected' || state === 'completed') {
        setCallUiStatus('Connected');
        startCallTimer();
      } else if (state === 'disconnected') {
        setCallUiStatus('Reconnecting...');
      } else if (state === 'failed') {
        setCallUiStatus('Reconnecting...');
        if (callState.direction === 'outgoing') {
          try {
            const offer = await pc.createOffer({ iceRestart: true });
            await pc.setLocalDescription(offer);
            wsSend({ type: 'call-renegotiate', toUserId: peerId, sdp: pc.localDescription });
          } catch {
            // Will close on timeout/hangup if unrecoverable
          }
        }
      }
    };

    return connection;
  }

  async function flushPendingIce() {
    if (!pc || !pc.remoteDescription) return;
    while (pendingIceCandidates.length > 0) {
      const cand = pendingIceCandidates.shift();
      try {
        await pc.addIceCandidate(new RTCIceCandidate(cand));
      } catch {
        // Ignore stale candidate
      }
    }
  }

  function setCallUiStatus(text) {
    els.activeCallState.textContent = text;
    els.hudStatus.textContent = text;
  }

  function formatDuration(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startCallTimer() {
    if (callTimerInterval) return;
    callStartedAt = Date.now();
    callTimerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - callStartedAt) / 1000);
      const formatted = formatDuration(elapsed);
      els.callTimer.textContent = formatted;
      els.hudTimer.textContent = formatted;
    }, 1000);
  }

  async function acquireWakeLock() {
    try {
      if ('wakeLock' in navigator) {
        wakeLock = await navigator.wakeLock.request('screen');
      }
    } catch {
      // Ignore if unsupported
    }
  }

  function releaseWakeLock() {
    if (wakeLock) {
      wakeLock.release().catch(() => {});
      wakeLock = null;
    }
  }

  function openActiveCallScreen({ peerUsername, callType, statusLabel }) {
    const isVideo = callType === 'video';
    els.activePeerAvatar.textContent = peerUsername[0].toUpperCase();
    els.activePeerName.textContent = `@${peerUsername}`;
    els.hudPeerName.textContent = `@${peerUsername}`;
    els.callTimer.textContent = '00:00';
    els.hudTimer.textContent = '00:00';
    setCallUiStatus(statusLabel);

    els.voiceStage.classList.toggle('hidden', isVideo);
    els.localVideo.classList.toggle('hidden', !isVideo);
    els.toggleCamBtn.classList.toggle('hidden', !isVideo);
    els.flipCamBtn.classList.toggle('hidden', !isVideo);

    micEnabled = true;
    camEnabled = isVideo;
    updateControlButtons();
    els.activeCallOverlay.classList.remove('hidden');
  }

  function updateControlButtons() {
    els.toggleMicBtn.classList.toggle('off', !micEnabled);
    els.toggleMicBtn.querySelector('.ctrl-icon').textContent = micEnabled ? '🎤' : '🔇';
    els.toggleMicBtn.querySelector('.ctrl-label').textContent = micEnabled ? 'Mic On' : 'Muted';

    els.toggleCamBtn.classList.toggle('off', !camEnabled);
    els.toggleCamBtn.querySelector('.ctrl-icon').textContent = camEnabled ? '📹' : '🚫';
    els.toggleCamBtn.querySelector('.ctrl-label').textContent = camEnabled ? 'Cam On' : 'Cam Off';
  }

  async function startOutgoingCall({ peerId, peerUsername, callType }) {
    if (callState || pendingOffer) {
      showToast('Pehle chal rahi call end karein.');
      return;
    }
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      showToast('Server se connection nahi hai. Thoda wait karein.');
      return;
    }

    try {
      facingMode = 'user';
      localStream = await getMediaStream(callType, facingMode);
      els.localVideo.srcObject = localStream;
      els.localVideo.classList.add('mirrored');

      callState = { peerId, peerUsername, callType, direction: 'outgoing' };
      openActiveCallScreen({ peerUsername, callType, statusLabel: 'Ringing...' });
      acquireWakeLock();

      pc = await buildPeerConnection(peerId);
      localStream.getTracks().forEach((track) => pc.addTrack(track, localStream));

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      wsSend({
        type: 'call-offer',
        toUserId: peerId,
        callType,
        sdp: pc.localDescription
      });
    } catch (err) {
      console.error('[Call]', err);
      showToast('Mic ya Camera permission allow karein (HTTPS zaroori hai).');
      cleanupCallUI();
    }
  }

  function handleIncomingCall(msg) {
    if (callState || pendingOffer) {
      wsSend({ type: 'call-reject', toUserId: msg.fromUserId });
      return;
    }
    pendingOffer = msg;
    els.incomingAvatar.textContent = msg.fromUsername[0].toUpperCase();
    els.incomingCallerName.textContent = `@${msg.fromUsername}`;
    els.incomingCallLabel.textContent =
      msg.callType === 'video' ? 'Incoming Video Call...' : 'Incoming Voice Call...';
    els.incomingCallOverlay.classList.remove('hidden');
    startRingtone();
  }

  els.acceptCallBtn.addEventListener('click', async () => {
    if (!pendingOffer) return;
    const offerMsg = pendingOffer;
    pendingOffer = null;
    stopRingtone();
    els.incomingCallOverlay.classList.add('hidden');

    try {
      facingMode = 'user';
      localStream = await getMediaStream(offerMsg.callType, facingMode);
      els.localVideo.srcObject = localStream;
      els.localVideo.classList.add('mirrored');

      callState = {
        peerId: offerMsg.fromUserId,
        peerUsername: offerMsg.fromUsername,
        callType: offerMsg.callType,
        direction: 'incoming'
      };
      openActiveCallScreen({
        peerUsername: offerMsg.fromUsername,
        callType: offerMsg.callType,
        statusLabel: 'Connecting...'
      });
      acquireWakeLock();

      pc = await buildPeerConnection(offerMsg.fromUserId);
      localStream.getTracks().forEach((track) => pc.addTrack(track, localStream));

      await pc.setRemoteDescription(new RTCSessionDescription(offerMsg.sdp));
      await flushPendingIce();

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      wsSend({
        type: 'call-answer',
        toUserId: offerMsg.fromUserId,
        sdp: pc.localDescription
      });
    } catch (err) {
      console.error('[AcceptCall]', err);
      showToast('Camera/Mic access nahi mil paaya.');
      wsSend({ type: 'call-reject', toUserId: offerMsg.fromUserId });
      cleanupCallUI();
    }
  });

  els.declineCallBtn.addEventListener('click', () => {
    if (!pendingOffer) return;
    wsSend({ type: 'call-reject', toUserId: pendingOffer.fromUserId });
    pendingOffer = null;
    stopRingtone();
    els.incomingCallOverlay.classList.add('hidden');
  });

  async function handleCallAnswer(msg) {
    if (!pc || !callState || msg.fromUserId !== callState.peerId) return;
    setCallUiStatus('Connecting...');
    await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    await flushPendingIce();
  }

  async function handleRenegotiate(msg) {
    if (!pc || !callState || msg.fromUserId !== callState.peerId) return;
    await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    await flushPendingIce();
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    wsSend({ type: 'call-answer', toUserId: msg.fromUserId, sdp: pc.localDescription });
  }

  async function handleRemoteIceCandidate(msg) {
    if (!msg.candidate) return;
    if (pc && pc.remoteDescription) {
      try {
        await pc.addIceCandidate(new RTCIceCandidate(msg.candidate));
      } catch {
        // Ignore stale candidate
      }
    } else {
      pendingIceCandidates.push(msg.candidate);
    }
  }

  els.toggleMicBtn.addEventListener('click', () => {
    if (!localStream) return;
    micEnabled = !micEnabled;
    localStream.getAudioTracks().forEach((t) => {
      t.enabled = micEnabled;
    });
    updateControlButtons();
  });

  els.toggleCamBtn.addEventListener('click', () => {
    if (!localStream) return;
    camEnabled = !camEnabled;
    localStream.getVideoTracks().forEach((t) => {
      t.enabled = camEnabled;
    });
    updateControlButtons();
  });

  els.flipCamBtn.addEventListener('click', async () => {
    if (!localStream || !pc || callState?.callType !== 'video') return;
    const nextFacing = facingMode === 'user' ? 'environment' : 'user';
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { exact: nextFacing } }
      });
      const newVideoTrack = newStream.getVideoTracks()[0];
      const sender = pc.getSenders().find((s) => s.track && s.track.kind === 'video');
      if (sender && newVideoTrack) {
        await sender.replaceTrack(newVideoTrack);
      }
      localStream.getVideoTracks().forEach((t) => t.stop());
      const audioTracks = localStream.getAudioTracks();
      localStream = new MediaStream([...audioTracks, newVideoTrack]);
      els.localVideo.srcObject = localStream;
      facingMode = nextFacing;
      els.localVideo.classList.toggle('mirrored', facingMode === 'user');
    } catch {
      showToast('Doosra camera switch nahi ho paaya.');
    }
  });

  els.hangupBtn.addEventListener('click', () => {
    if (callState) {
      const msgType = els.hudStatus.textContent === 'Ringing...' ? 'call-cancel' : 'call-end';
      wsSend({ type: msgType, toUserId: callState.peerId });
    }
    cleanupCallUI();
  });

  function cleanupCallUI() {
    stopRingtone();
    releaseWakeLock();
    if (callTimerInterval) {
      clearInterval(callTimerInterval);
      callTimerInterval = null;
    }
    if (pc) {
      pc.onicecandidate = null;
      pc.ontrack = null;
      pc.oniceconnectionstatechange = null;
      pc.close();
      pc = null;
    }
    if (localStream) {
      localStream.getTracks().forEach((t) => t.stop());
      localStream = null;
    }
    remoteStream = null;
    els.localVideo.srcObject = null;
    els.remoteVideo.srcObject = null;
    callState = null;
    pendingOffer = null;
    pendingIceCandidates = [];
    els.incomingCallOverlay.classList.add('hidden');
    els.activeCallOverlay.classList.add('hidden');
  }

  // --- Boot ---
  async function boot() {
    if (!token) {
      showAuthScreen();
      return;
    }
    try {
      const { user } = await api('/api/auth/me');
      currentUser = user;
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      showAppScreen();
      connectWebSocket();
      await loadFriends();
    } catch {
      clearSession();
    }
  }

  boot();
})();
