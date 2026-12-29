(() => {
  const TOKEN_KEY = 'kbks_phonekrle_token';
  const USER_KEY = 'kbks_phonekrle_user';
  const LANG_KEY = 'kbks_pk_lang';
  const THEME_KEY = 'kbks_pk_theme';
  const RINGTONE_KEY = 'kbks_pk_ringtone';
  const RING_DURATION_MS = 60000;

  const FIXED_RINGTONES = [
    { id: 'japanese folk', name: 'japanese folk', url: '/ringtones/japanese folk.mp3' },
    { id: 'moonlight', name: 'moonlight', url: '/ringtones/moonlight.mp3' },
    { id: 'sunshine', name: 'sunshine', url: '/ringtones/sunshine.mp3' },
    { id: 'universfield', name: 'universfield', url: '/ringtones/universfield.mp3' },
    { id: 'water droplets', name: 'water droplets', url: '/ringtones/water droplets.mp3' }
  ];

  const I18N = {
    en: {
      authIntro: 'HD Voice & Video calls over Wi-Fi or mobile data with zero SIM needed.',
      login: 'Login',
      signup: 'Sign Up',
      username: 'Username',
      usernamePlaceholder: 'e.g. rahul_99',
      usernameHint: '3–24 characters (letters, numbers, _ or .)',
      password: 'Password',
      passwordPlaceholder: 'At least 4 characters',
      loginBtn: 'Sign In',
      signupBtn: 'Create Account',
      account: 'Account',
      logout: 'Logout',
      theme: 'Theme',
      dark: 'Dark',
      light: 'Light',
      auto: 'System',
      language: 'Language',
      ringtone: 'Ringtone',
      tapChange: 'Tap to change',
      searchTitle: 'Find Friends',
      searchSub: 'Search by username',
      searchPlaceholder: 'Type username (e.g. amit, rohit...)',
      incomingTitle: 'Friend Requests',
      friendsTitle: 'Friends',
      outgoingTitle: 'Sent Requests',
      refresh: '↻ Refresh',
      noFriends: 'No friends yet. Search a username above and send a friend request!',
      noUserMatch: (q) => `No user found for "${q}".`,
      online: 'Online',
      offline: 'Offline',
      onCall: 'On a call',
      addFriend: 'Add Friend',
      accept: 'Accept',
      decline: 'Decline',
      sent: 'Sent',
      friendsTick: 'Friends ✓',
      reqReceivedHint: 'Sent you a friend request',
      reqWaitingHint: 'Waiting for acceptance...',
      connecting: 'Connecting...',
      reconnecting: 'Reconnecting...',
      ringing: 'Ringing...',
      connected: 'Connected',
      incomingVideo: 'Incoming Video Call...',
      incomingVoice: 'Incoming Voice Call...',
      micOn: 'Mic On',
      muted: 'Muted',
      camOn: 'Cam On',
      camOff: 'Cam Off',
      flip: 'Flip',
      record: 'Record',
      recording: 'Stop Rec',
      end: 'End',
      settingsTitle: 'Ringtone & Audio',
      ringtoneSection: 'Choose Call Ringtone',
      preview: 'Play',
      stop: 'Stop',
      uploadCustomRingtone: '＋ Upload Custom Ringtone from Device',
      customRingActive: (name) => `Custom ringtone saved on device: ${name}`,
      welcome: (u) => `Welcome, @${u}!`,
      loggedOut: 'Logged out.',
      reqAcceptedToast: 'Friend request accepted!',
      reqDeclinedToast: 'Friend request declined.',
      reqSentToast: (u) => `Friend request sent to @${u}!`,
      nowFriendsToast: (u) => `@${u} is now your friend!`,
      confirmUnfriend: (u) => `Remove @${u} from friends?`,
      friendRemoved: (u) => `Removed @${u}.`,
      incomingReqToast: (u) => `@${u} sent you a friend request!`,
      busyMsg: 'Friend is busy on another call.',
      mightBeBusy: (u) => `"${u}" might be busy`,
      declinedMsg: 'Call declined.',
      cancelledMsg: 'Call cancelled.',
      endedMsg: 'Call ended.',
      peerDroppedMsg: 'Friend lost connection.',
      finishCallFirst: 'End the current call first.',
      serverWait: 'Connecting to server, please wait a moment.',
      permDenied: 'Please allow Camera & Microphone permissions.',
      flipError: 'Could not switch camera on this device.',
      recStarted: 'Recording started (saved locally on your device).',
      recSaved: (name) => `Saved to device: ${name}`,
      recUnsupported: 'Recording is not supported on this browser/device.',
      customRingSaved: (name) => `Custom ringtone set: ${name}`
    },
    hi: {
      authIntro: 'बिना सिम के सिर्फ़ इंटरनेट / Wi-Fi से HD वॉइस और वीडियो कॉल करें।',
      login: 'लॉगिन',
      signup: 'साइन अप',
      username: 'यूज़रनेम',
      usernamePlaceholder: 'जैसे: rahul_99',
      usernameHint: '3–24 अक्षर (अक्षर, नंबर, _ या .)',
      password: 'पासवर्ड',
      passwordPlaceholder: 'कम से कम 4 अक्षर',
      loginBtn: 'लॉगिन करें',
      signupBtn: 'अकाउंट बनाएं',
      account: 'अकाउंट',
      logout: 'लॉगआउट',
      theme: 'थीम',
      dark: 'डार्क',
      light: 'लाइट',
      auto: 'सिस्टम',
      language: 'भाषा',
      ringtone: 'रिंगटोन',
      tapChange: 'बदलने के लिए टैप करें',
      searchTitle: 'दोस्त खोजें',
      searchSub: 'यूज़रनेम से खोजें',
      searchPlaceholder: 'यूज़रनेम लिखें (जैसे: amit, rohit...)',
      incomingTitle: 'फ्रेंड रिक्वेस्ट',
      friendsTitle: 'आपके दोस्त',
      outgoingTitle: 'भेजी गई रिक्वेस्ट',
      refresh: '↻ रीफ्रेश',
      noFriends: 'अभी कोई दोस्त नहीं है। ऊपर यूज़रनेम खोजकर रिक्वेस्ट भेजें!',
      noUserMatch: (q) => `"${q}" नाम का कोई यूज़र नहीं मिला।`,
      online: 'ऑनलाइन',
      offline: 'ऑफ़लाइन',
      onCall: 'कॉल पर हैं',
      addFriend: 'दोस्त जोड़ें',
      accept: 'स्वीकार करें',
      decline: 'मना करें',
      sent: 'भेजा गया',
      friendsTick: 'दोस्त ✓',
      reqReceivedHint: 'ने फ्रेंड रिक्वेस्ट भेजी है',
      reqWaitingHint: 'स्वीकार होने का इंतज़ार...',
      connecting: 'कनेक्ट हो रहा है...',
      reconnecting: 'फिर से जुड़ रहा है...',
      ringing: 'घंटी बज रही है...',
      connected: 'कनेक्ट हो गया',
      incomingVideo: 'वीडियो कॉल आ रही है...',
      incomingVoice: 'वॉइस कॉल आ रही है...',
      micOn: 'माइक चालू',
      muted: 'म्यूट',
      camOn: 'कैमरा चालू',
      camOff: 'कैमरा बंद',
      flip: 'कैमरा पलटें',
      record: 'रिकॉर्ड',
      recording: 'रोकें',
      end: 'काटें',
      settingsTitle: 'रिंगटोन और सेटिंग्स',
      ringtoneSection: 'कॉल रिंगटोन चुनें',
      preview: 'सुनें',
      stop: 'रोकें',
      uploadCustomRingtone: '＋ डिवाइस से अपनी रिंगटोन चुनें',
      customRingActive: (name) => `डिवाइस पर सेव कस्टम रिंगटोन: ${name}`,
      welcome: (u) => `स्वागत है, @${u}!`,
      loggedOut: 'लॉगआउट हो गए।',
      reqAcceptedToast: 'फ्रेंड रिक्वेस्ट स्वीकार हो गई!',
      reqDeclinedToast: 'फ्रेंड रिक्वेस्ट अस्वीकार कर दी गई।',
      reqSentToast: (u) => `@${u} को रिक्वेस्ट भेज दी गई!`,
      nowFriendsToast: (u) => `@${u} अब आपके दोस्त हैं!`,
      confirmUnfriend: (u) => `क्या @${u} को फ्रेंड लिस्ट से हटाना है?`,
      friendRemoved: (u) => `@${u} को हटा दिया गया।`,
      incomingReqToast: (u) => `@${u} ने फ्रेंड रिक्वेस्ट भेजी है!`,
      busyMsg: 'दोस्त अभी किसी दूसरी कॉल पर व्यस्त हैं।',
      mightBeBusy: (u) => `"${u}" might be busy`,
      declinedMsg: 'कॉल काट दी गई।',
      cancelledMsg: 'कॉल रद्द हो गई।',
      endedMsg: 'कॉल समाप्त हुई।',
      peerDroppedMsg: 'दोस्त का कनेक्शन कट गया।',
      finishCallFirst: 'पहले चल रही कॉल समाप्त करें।',
      serverWait: 'सर्वर से कनेक्ट हो रहा है, थोड़ा इंतज़ार करें।',
      permDenied: 'कृपया कैमरा और माइक्रोफ़ोन की अनुमति दें।',
      flipError: 'इस डिवाइस पर कैमरा नहीं बदल सका।',
      recStarted: 'रिकॉर्डिंग शुरू (आपके फ़ोन में सेव होगी)।',
      recSaved: (name) => `फ़ोन में सेव हो गई: ${name}`,
      recUnsupported: 'इस डिवाइस पर रिकॉर्डिंग समर्थित नहीं है।',
      customRingSaved: (name) => `कस्टम रिंगटोन सेट हो गई: ${name}`
    },
    hinglish: {
      authIntro: 'Bina SIM ke sirf Internet / Wi-Fi par HD Voice & Video Call. Account banayein ya login karein.',
      login: 'Login',
      signup: 'Sign Up',
      username: 'Username',
      usernamePlaceholder: 'e.g. rahul_99',
      usernameHint: '3–24 characters (letters, numbers, _ ya .)',
      password: 'Password',
      passwordPlaceholder: 'Kam se kam 4 characters',
      loginBtn: 'Login Karein',
      signupBtn: 'Account Banayein',
      account: 'Account',
      logout: 'Logout',
      theme: 'Theme',
      dark: 'Dark',
      light: 'Light',
      auto: 'System',
      language: 'Language',
      ringtone: 'Ringtone',
      tapChange: 'Badalne ke liye tap karein',
      searchTitle: 'Dost Search Karein',
      searchSub: 'Username daalkar request bhejein',
      searchPlaceholder: 'Username likhein (jaise: amit, rohit...)',
      incomingTitle: 'Friend Requests',
      friendsTitle: 'Aapke Friends',
      outgoingTitle: 'Bheji Hui Requests',
      refresh: '↻ Refresh',
      noFriends: 'Abhi koi friend nahi hai. Upar username search karke friend request bhejein!',
      noUserMatch: (q) => `"${q}" naam ka koi user nahi mila.`,
      online: 'Online',
      offline: 'Offline',
      onCall: 'On a call',
      addFriend: 'Add Friend',
      accept: 'Accept',
      decline: 'Decline',
      sent: 'Sent',
      friendsTick: 'Friends ✓',
      reqReceivedHint: 'Friend request aayi hai',
      reqWaitingHint: 'Accept hone ka wait kar rahe hain...',
      connecting: 'Connecting...',
      reconnecting: 'Reconnecting...',
      ringing: 'Ringing...',
      connected: 'Connected',
      incomingVideo: 'Incoming Video Call...',
      incomingVoice: 'Incoming Voice Call...',
      micOn: 'Mic On',
      muted: 'Muted',
      camOn: 'Cam On',
      camOff: 'Cam Off',
      flip: 'Flip',
      record: 'Record',
      recording: 'Stop Rec',
      end: 'End',
      settingsTitle: 'Ringtone & Audio',
      ringtoneSection: 'Call Ringtone Chunein',
      preview: 'Play',
      stop: 'Stop',
      uploadCustomRingtone: '＋ Phone se Custom Ringtone Lagayein',
      customRingActive: (name) => `Device par saved custom ringtone: ${name}`,
      welcome: (u) => `Swagat hai, @${u}!`,
      loggedOut: 'Logged out ho gaye.',
      reqAcceptedToast: 'Friend request accept ho gayi!',
      reqDeclinedToast: 'Request decline kar di.',
      reqSentToast: (u) => `@${u} ko friend request bhej di!`,
      nowFriendsToast: (u) => `@${u} ab aapke friend ban gaye!`,
      confirmUnfriend: (u) => `@${u} ko friends list se hatana hai?`,
      friendRemoved: (u) => `@${u} ko remove kar diya.`,
      incomingReqToast: (u) => `@${u} ne friend request bheji hai!`,
      busyMsg: 'Friend abhi kisi aur call par busy hai.',
      mightBeBusy: (u) => `"${u}" might be busy`,
      declinedMsg: 'Call decline kar di gayi.',
      cancelledMsg: 'Call cancel ho gayi.',
      endedMsg: 'Call khatam hui.',
      peerDroppedMsg: 'Dost ka connection kat gaya.',
      finishCallFirst: 'Pehle chal rahi call end karein.',
      serverWait: 'Server se connect ho raha hai, thoda wait karein.',
      permDenied: 'Mic ya Camera permission allow karein.',
      flipError: 'Doosra camera switch nahi ho paaya.',
      recStarted: 'Recording shuru (aapke phone mein save hogi).',
      recSaved: (name) => `Phone mein save ho gayi: ${name}`,
      recUnsupported: 'Is device par recording support nahi hai.',
      customRingSaved: (name) => `Custom ringtone lag gayi: ${name}`
    }
  };

  const els = {
    toast: document.getElementById('toast'),
    authView: document.getElementById('authView'),
    appView: document.getElementById('appView'),
    authLangSwitch: document.getElementById('authLangSwitch'),
    authThemeSwitch: document.getElementById('authThemeSwitch'),
    authIntro: document.getElementById('authIntro'),
    tabLogin: document.getElementById('tabLogin'),
    tabSignup: document.getElementById('tabSignup'),
    lblUsername: document.getElementById('lblUsername'),
    lblPassword: document.getElementById('lblPassword'),
    hintUsername: document.getElementById('hintUsername'),
    authForm: document.getElementById('authForm'),
    authUsername: document.getElementById('authUsername'),
    authPassword: document.getElementById('authPassword'),
    authError: document.getElementById('authError'),
    authSubmitBtn: document.getElementById('authSubmitBtn'),
    meUsername: document.getElementById('meUsername'),
    wsStatus: document.getElementById('wsStatus'),
    installBtn: document.getElementById('installBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    bentoAccountLabel: document.getElementById('bentoAccountLabel'),
    bentoThemeLabel: document.getElementById('bentoThemeLabel'),
    bentoLangLabel: document.getElementById('bentoLangLabel'),
    bentoRingLabel: document.getElementById('bentoRingLabel'),
    bentoRingHint: document.getElementById('bentoRingHint'),
    bentoRingtoneBtn: document.getElementById('bentoRingtoneBtn'),
    currentRingtoneBadge: document.getElementById('currentRingtoneBadge'),
    homeThemeSwitch: document.getElementById('homeThemeSwitch'),
    homeLangSwitch: document.getElementById('homeLangSwitch'),
    themeBtnDark: document.getElementById('themeBtnDark'),
    themeBtnLight: document.getElementById('themeBtnLight'),
    themeBtnSystem: document.getElementById('themeBtnSystem'),
    callNoticeBanner: document.getElementById('callNoticeBanner'),
    callNoticeText: document.getElementById('callNoticeText'),
    dismissNoticeBtn: document.getElementById('dismissNoticeBtn'),
    searchTitle: document.getElementById('searchTitle'),
    searchSub: document.getElementById('searchSub'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    searchResults: document.getElementById('searchResults'),
    incomingSection: document.getElementById('incomingSection'),
    incomingTitle: document.getElementById('incomingTitle'),
    incomingBadge: document.getElementById('incomingBadge'),
    incomingList: document.getElementById('incomingList'),
    friendsTitle: document.getElementById('friendsTitle'),
    friendsBadge: document.getElementById('friendsBadge'),
    friendsList: document.getElementById('friendsList'),
    refreshBtn: document.getElementById('refreshBtn'),
    outgoingSection: document.getElementById('outgoingSection'),
    outgoingTitle: document.getElementById('outgoingTitle'),
    outgoingList: document.getElementById('outgoingList'),
    settingsModal: document.getElementById('settingsModal'),
    settingsHeading: document.getElementById('settingsHeading'),
    closeSettingsBtn: document.getElementById('closeSettingsBtn'),
    ringtoneSectionTitle: document.getElementById('ringtoneSectionTitle'),
    ringtoneList: document.getElementById('ringtoneList'),
    customRingtoneInput: document.getElementById('customRingtoneInput'),
    customRingtoneBtnLabel: document.getElementById('customRingtoneBtnLabel'),
    customRingtoneInfo: document.getElementById('customRingtoneInfo'),
    incomingCallOverlay: document.getElementById('incomingCallOverlay'),
    incomingAvatar: document.getElementById('incomingAvatar'),
    incomingCallLabel: document.getElementById('incomingCallLabel'),
    incomingCallerName: document.getElementById('incomingCallerName'),
    incomingCountdown: document.getElementById('incomingCountdown'),
    lblDecline: document.getElementById('lblDecline'),
    lblAccept: document.getElementById('lblAccept'),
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
    recBadge: document.getElementById('recBadge'),
    recTimer: document.getElementById('recTimer'),
    toggleMicBtn: document.getElementById('toggleMicBtn'),
    micCtrlIcon: document.getElementById('micCtrlIcon'),
    lblMicCtrl: document.getElementById('lblMicCtrl'),
    toggleCamBtn: document.getElementById('toggleCamBtn'),
    camCtrlIcon: document.getElementById('camCtrlIcon'),
    lblCamCtrl: document.getElementById('lblCamCtrl'),
    flipCamBtn: document.getElementById('flipCamBtn'),
    lblFlipCtrl: document.getElementById('lblFlipCtrl'),
    recordCallBtn: document.getElementById('recordCallBtn'),
    recordCtrlIcon: document.getElementById('recordCtrlIcon'),
    lblRecordCtrl: document.getElementById('lblRecordCtrl'),
    hangupBtn: document.getElementById('hangupBtn'),
    lblEndCtrl: document.getElementById('lblEndCtrl')
  };

  let currentLang = localStorage.getItem(LANG_KEY) || 'hinglish';
  if (!I18N[currentLang]) currentLang = 'hinglish';
  let themePreference = localStorage.getItem(THEME_KEY) || 'system';
  let selectedRingtoneId = localStorage.getItem(RINGTONE_KEY) || FIXED_RINGTONES[0].id;
  let customRingtoneMeta = null; // { name, blobUrl }

  let authMode = 'login';
  let token = localStorage.getItem(TOKEN_KEY) || '';
  let currentUser = null;
  let ws = null;
  let wsReconnectTimer = null;
  let wsConnState = 'connecting';
  let searchDebounce = null;
  let friendsState = { friends: [], incoming: [], outgoing: [] };
  let deferredInstallPrompt = null;

  // Call & Media state
  let pc = null;
  let localStream = null;
  let remoteStream = null;
  let callState = null; // { peerId, peerUsername, callType, direction }
  let pendingOffer = null;
  let pendingIceCandidates = [];
  let micEnabled = true;
  let camEnabled = true;
  let facingMode = 'user';
  let callTimerInterval = null;
  let callStartedAt = 0;
  let outgoingRingTimer = null;
  let incomingRingCountdownTimer = null;
  let wakeLock = null;
  let toastTimeout = null;

  // Ringtone playback
  let ringAudioEl = null;
  let previewAudioEl = null;
  let previewingId = null;
  let fallbackRingInterval = null;
  let audioCtx = null;

  // Recording state (100% local on device)
  let isRecording = false;
  let recTimerInterval = null;
  let recStartedAt = 0;
  let recCleanupFn = null;

  function t(key, ...args) {
    const dict = I18N[currentLang] || I18N.hinglish;
    const val = dict[key] ?? I18N.en[key] ?? key;
    return typeof val === 'function' ? val(...args) : val;
  }

  function triggerHaptic(ms = 10) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch {
      // Ignore
    }
  }

  function showToast(msg, duration = 3000) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => els.toast.classList.add('hidden'), duration);
  }

  function showCallNotice(text) {
    els.callNoticeText.textContent = text;
    els.callNoticeBanner.classList.remove('hidden');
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

  // --- Theme Management (Dark / Light / System) ---
  const sysDarkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme(pref) {
    themePreference = ['dark', 'light', 'system'].includes(pref) ? pref : 'system';
    localStorage.setItem(THEME_KEY, themePreference);

    const resolvedDark =
      themePreference === 'dark' || (themePreference === 'system' && (!sysDarkQuery || sysDarkQuery.matches));
    const resolved = resolvedDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', resolvedDark ? '#070b16' : '#eef3fb');

    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeChoice === themePreference);
    });

    try {
      window.KBKSAndroid?.setTheme?.(resolvedDark);
    } catch {
      // Browser mode
    }
  }

  if (sysDarkQuery) {
    sysDarkQuery.addEventListener('change', () => {
      if (themePreference === 'system') applyTheme('system');
    });
  }

  document.addEventListener('click', (e) => {
    const themeBtn = e.target.closest('[data-theme-choice]');
    if (themeBtn) {
      triggerHaptic(10);
      applyTheme(themeBtn.dataset.themeChoice);
      return;
    }
    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) {
      triggerHaptic(10);
      applyLanguage(langBtn.dataset.lang);
      return;
    }
    if (e.target.closest('.springy')) {
      triggerHaptic(8);
    }
  });

  // --- 3-Language UI Sync ---
  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'hinglish';
    localStorage.setItem(LANG_KEY, currentLang);

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    els.authIntro.textContent = t('authIntro');
    els.tabLogin.textContent = t('login');
    els.tabSignup.textContent = t('signup');
    els.lblUsername.textContent = t('username');
    els.authUsername.placeholder = t('usernamePlaceholder');
    els.hintUsername.textContent = t('usernameHint');
    els.lblPassword.textContent = t('password');
    els.authPassword.placeholder = t('passwordPlaceholder');
    els.authSubmitBtn.textContent = authMode === 'login' ? t('loginBtn') : t('signupBtn');

    els.bentoAccountLabel.textContent = t('account');
    els.logoutBtn.textContent = t('logout');
    els.bentoThemeLabel.textContent = t('theme');
    els.themeBtnDark.textContent = t('dark');
    els.themeBtnLight.textContent = t('light');
    els.themeBtnSystem.textContent = t('auto');
    els.bentoLangLabel.textContent = t('language');
    els.bentoRingLabel.textContent = t('ringtone');
    els.bentoRingHint.textContent = t('tapChange');

    els.searchTitle.textContent = t('searchTitle');
    els.searchSub.textContent = t('searchSub');
    els.searchInput.placeholder = t('searchPlaceholder');
    els.incomingTitle.textContent = t('incomingTitle');
    els.friendsTitle.textContent = t('friendsTitle');
    els.outgoingTitle.textContent = t('outgoingTitle');
    els.refreshBtn.textContent = t('refresh');

    els.settingsHeading.textContent = t('settingsTitle');
    els.ringtoneSectionTitle.textContent = t('ringtoneSection');
    els.customRingtoneBtnLabel.textContent = t('uploadCustomRingtone');
    els.lblDecline.textContent = t('decline');
    els.lblAccept.textContent = t('accept');
    els.lblFlipCtrl.textContent = t('flip');
    els.lblEndCtrl.textContent = t('end');

    setWsStatus(wsConnState);
    updateControlButtons();
    renderFriendsState();
    renderRingtoneList();
    if (els.searchInput.value.trim()) runSearch();
  }

  function setWsStatus(state) {
    wsConnState = state;
    els.wsStatus.className = `status-pill ${state}`;
    els.wsStatus.textContent =
      state === 'online' ? t('online') : state === 'offline' ? t('reconnecting') : t('connecting');
  }

  // --- IndexedDB for Custom Ringtone (Device-Only Storage) ---
  function openRingtoneDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open('kbks_pk_ringtones', 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore('files');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveCustomRingtoneToDevice(file) {
    const db = await openRingtoneDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('files', 'readwrite');
      tx.objectStore('files').put({ name: file.name, blob: file }, 'custom');
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }

  async function loadCustomRingtoneFromDevice() {
    try {
      const db = await openRingtoneDb();
      const record = await new Promise((resolve, reject) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').get('custom');
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      db.close();
      if (record && record.blob) {
        if (customRingtoneMeta?.blobUrl) URL.revokeObjectURL(customRingtoneMeta.blobUrl);
        const cleanName = record.name.replace(/\.[^.]+$/, '');
        customRingtoneMeta = {
          name: cleanName,
          blobUrl: URL.createObjectURL(record.blob)
        };
      }
    } catch {
      // Ignore if IndexedDB blocked
    }
  }

  function getActiveRingtone() {
    if (selectedRingtoneId === 'custom' && customRingtoneMeta) {
      return { id: 'custom', name: customRingtoneMeta.name, url: customRingtoneMeta.blobUrl };
    }
    return FIXED_RINGTONES.find((r) => r.id === selectedRingtoneId) || FIXED_RINGTONES[0];
  }

  function updateRingtoneBadge() {
    const active = getActiveRingtone();
    els.currentRingtoneBadge.textContent = active.name;
    if (customRingtoneMeta) {
      els.customRingtoneInfo.textContent = t('customRingActive', customRingtoneMeta.name);
      els.customRingtoneInfo.classList.remove('hidden');
    } else {
      els.customRingtoneInfo.classList.add('hidden');
    }
  }

  function renderRingtoneList() {
    const items = [...FIXED_RINGTONES];
    if (customRingtoneMeta) {
      items.push({ id: 'custom', name: customRingtoneMeta.name, url: customRingtoneMeta.blobUrl });
    }
    els.ringtoneList.innerHTML = items
      .map((r) => {
        const isSel = getActiveRingtone().id === r.id;
        const isPlaying = previewingId === r.id;
        return `
          <div class="ring-item ${isSel ? 'selected' : ''}">
            <button type="button" class="ring-pick-btn" data-pick-ring="${escapeHtml(r.id)}">
              <span>${isSel ? '🔘' : '⚪'}</span>
              <span>${escapeHtml(r.name)}</span>
            </button>
            <button type="button" class="ring-preview-btn springy" data-preview-ring="${escapeHtml(r.id)}">
              ${isPlaying ? t('stop') : t('preview')}
            </button>
          </div>`;
      })
      .join('');
    updateRingtoneBadge();
  }

  function stopPreviewRingtone() {
    if (previewAudioEl) {
      previewAudioEl.pause();
      previewAudioEl = null;
    }
    previewingId = null;
  }

  els.customRingtoneInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await saveCustomRingtoneToDevice(file);
      await loadCustomRingtoneFromDevice();
      selectedRingtoneId = 'custom';
      localStorage.setItem(RINGTONE_KEY, 'custom');
      renderRingtoneList();
      showToast(t('customRingSaved', customRingtoneMeta.name));
    } catch {
      showToast('Ringtone save karne mein error aaya.');
    }
    e.target.value = '';
  });

  els.openSettingsBtn.addEventListener('click', () => {
    renderRingtoneList();
    els.settingsModal.classList.remove('hidden');
  });
  els.bentoRingtoneBtn.addEventListener('click', () => {
    renderRingtoneList();
    els.settingsModal.classList.remove('hidden');
  });
  els.closeSettingsBtn.addEventListener('click', () => {
    stopPreviewRingtone();
    els.settingsModal.classList.add('hidden');
  });
  els.settingsModal.addEventListener('click', (e) => {
    if (e.target === els.settingsModal) {
      stopPreviewRingtone();
      els.settingsModal.classList.add('hidden');
    }
  });
  els.dismissNoticeBtn.addEventListener('click', () => els.callNoticeBanner.classList.add('hidden'));

  // --- Ringtone Playback (Looping up to 60s) ---
  function ensureAudioContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }
  document.addEventListener('pointerdown', ensureAudioContext, { passive: true });

  function playFallbackChimeOnce() {
    try {
      ensureAudioContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      [523.25, 659.25].forEach((f, idx) => {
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
      // Ignore
    }
  }

  function startRingtone() {
    stopRingtone();
    const ring = getActiveRingtone();
    ringAudioEl = new Audio(ring.url);
    ringAudioEl.loop = true;
    ringAudioEl.play().catch(() => {
      playFallbackChimeOnce();
      fallbackRingInterval = setInterval(playFallbackChimeOnce, 2100);
    });
    if (navigator.vibrate) {
      navigator.vibrate([400, 250, 400]);
      fallbackRingInterval = setInterval(() => navigator.vibrate([400, 250, 400]), 2200);
    }
  }

  function stopRingtone() {
    if (ringAudioEl) {
      ringAudioEl.pause();
      ringAudioEl.currentTime = 0;
      ringAudioEl = null;
    }
    if (fallbackRingInterval) {
      clearInterval(fallbackRingInterval);
      fallbackRingInterval = null;
    }
    if (navigator.vibrate) navigator.vibrate(0);
  }

  // --- PWA Install ---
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
    if (result.outcome === 'accepted') els.installBtn.classList.add('hidden');
    deferredInstallPrompt = null;
  });

  // --- Auth Flow ---
  function setAuthMode(mode) {
    authMode = mode;
    const isLogin = mode === 'login';
    els.tabLogin.classList.toggle('active', isLogin);
    els.tabSignup.classList.toggle('active', !isLogin);
    els.tabLogin.setAttribute('aria-selected', String(isLogin));
    els.tabSignup.setAttribute('aria-selected', String(!isLogin));
    els.authSubmitBtn.textContent = isLogin ? t('loginBtn') : t('signupBtn');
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
    try {
      window.KBKSAndroid?.onLoggedIn?.(currentUser.username);
    } catch {
      // Browser
    }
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
    try {
      window.KBKSAndroid?.onLoggedOut?.();
    } catch {
      // Browser
    }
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
      const data = await api(endpoint, { method: 'POST', body: { username, password } });
      saveSession(data.token, data.user);
      els.authPassword.value = '';
      showAppScreen();
      connectWebSocket();
      await loadFriends();
      showToast(t('welcome', data.user.username));
    } catch (err) {
      els.authError.textContent = err.message;
      els.authError.classList.remove('hidden');
    } finally {
      els.authSubmitBtn.disabled = false;
    }
  });

  els.logoutBtn.addEventListener('click', () => {
    clearSession();
    showToast(t('loggedOut'));
  });

  // --- Friends & Search ---
  async function loadFriends() {
    if (!token) return;
    try {
      friendsState = await api('/api/friends');
      renderFriendsState();
    } catch (err) {
      if (err.status === 401) clearSession();
    }
  }

  function renderFriendsState() {
    const { friends, incoming, outgoing } = friendsState;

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
              <div class="user-state">${escapeHtml(t('reqReceivedHint'))}</div>
            </div>
          </div>
          <div class="row-actions">
            <button class="btn-sm accept springy" data-respond="${req.requestId}" data-action="accept">${escapeHtml(t('accept'))}</button>
            <button class="btn-sm reject springy" data-respond="${req.requestId}" data-action="reject">${escapeHtml(t('decline'))}</button>
          </div>
        </div>`
      )
      .join('');

    els.friendsBadge.textContent = String(friends.length);
    if (friends.length === 0) {
      els.friendsList.innerHTML = `<div class="empty-state">${escapeHtml(t('noFriends'))}</div>`;
    } else {
      els.friendsList.innerHTML = friends
        .map((f) => {
          const stateClass = f.busy ? 'busy' : f.online ? 'online' : '';
          const stateLabel = f.busy ? t('onCall') : f.online ? t('online') : t('offline');
          return `
            <div class="user-row">
              <div class="user-left">
                <div class="avatar">
                  ${escapeHtml(f.username[0].toUpperCase())}
                  <span class="avatar-dot ${stateClass}"></span>
                </div>
                <div class="user-meta">
                  <div class="user-title">@${escapeHtml(f.username)}</div>
                  <div class="user-state ${stateClass}">${escapeHtml(stateLabel)}</div>
                </div>
              </div>
              <div class="row-actions">
                <button class="call-btn springy" data-call-id="${f.id}" data-call-name="${escapeHtml(f.username)}" data-call-type="audio" title="Voice Call">
                  <img class="theme-icon" src="/assets/icons/mic-on.png" alt="Voice" />
                </button>
                <button class="call-btn springy" data-call-id="${f.id}" data-call-name="${escapeHtml(f.username)}" data-call-type="video" title="Video Call">
                  <img class="theme-icon" src="/assets/icons/video-call.png" alt="Video" />
                </button>
                <button class="call-btn remove springy" data-unfriend-id="${f.id}" data-unfriend-name="${escapeHtml(f.username)}" title="Remove">✕</button>
              </div>
            </div>`;
        })
        .join('');
    }

    els.outgoingSection.classList.toggle('hidden', outgoing.length === 0);
    els.outgoingList.innerHTML = outgoing
      .map(
        (req) => `
        <div class="user-row">
          <div class="user-left">
            <div class="avatar">${escapeHtml(req.username[0].toUpperCase())}</div>
            <div class="user-meta">
              <div class="user-title">@${escapeHtml(req.username)}</div>
              <div class="user-state">${escapeHtml(t('reqWaitingHint'))}</div>
            </div>
          </div>
          <span class="btn-sm muted">${escapeHtml(t('sent'))}</span>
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
        els.searchResults.innerHTML = `<div class="empty-state">${escapeHtml(t('noUserMatch', q))}</div>`;
        return;
      }
      els.searchResults.innerHTML = users
        .map((u) => {
          let actionHtml = `<button class="btn-sm add springy" data-add-id="${u.id}" data-add-name="${escapeHtml(u.username)}">${escapeHtml(t('addFriend'))}</button>`;
          if (u.relation === 'friends') actionHtml = `<span class="btn-sm muted">${escapeHtml(t('friendsTick'))}</span>`;
          else if (u.relation === 'outgoing') actionHtml = `<span class="btn-sm muted">${escapeHtml(t('sent'))}</span>`;
          else if (u.relation === 'incoming') actionHtml = `<button class="btn-sm accept springy" data-add-id="${u.id}" data-add-name="${escapeHtml(u.username)}">${escapeHtml(t('accept'))}</button>`;

          return `
            <div class="user-row">
              <div class="user-left">
                <div class="avatar">${escapeHtml(u.username[0].toUpperCase())}</div>
                <div class="user-meta">
                  <div class="user-title">@${escapeHtml(u.username)}</div>
                  <div class="user-state ${u.online ? 'online' : ''}">${escapeHtml(u.online ? t('online') : t('offline'))}</div>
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

  // Delegated clicks for friends, search & ringtone picker
  document.addEventListener('click', async (e) => {
    const pickRing = e.target.closest('[data-pick-ring]');
    if (pickRing) {
      selectedRingtoneId = pickRing.dataset.pickRing;
      localStorage.setItem(RINGTONE_KEY, selectedRingtoneId);
      renderRingtoneList();
      return;
    }

    const prevRing = e.target.closest('[data-preview-ring]');
    if (prevRing) {
      const id = prevRing.dataset.previewRing;
      if (previewingId === id) {
        stopPreviewRingtone();
        renderRingtoneList();
        return;
      }
      stopPreviewRingtone();
      const target =
        id === 'custom' && customRingtoneMeta
          ? { id: 'custom', url: customRingtoneMeta.blobUrl }
          : FIXED_RINGTONES.find((r) => r.id === id);
      if (target) {
        previewingId = id;
        previewAudioEl = new Audio(target.url);
        previewAudioEl.onended = () => {
          previewingId = null;
          renderRingtoneList();
        };
        previewAudioEl.play().catch(() => {});
        renderRingtoneList();
      }
      return;
    }

    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      const targetUserId = Number(addBtn.dataset.addId);
      const name = addBtn.dataset.addName;
      addBtn.disabled = true;
      try {
        const res = await api('/api/friends/request', { method: 'POST', body: { targetUserId } });
        showToast(res.status === 'accepted' ? t('nowFriendsToast', name) : t('reqSentToast', name));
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
        await api('/api/friends/respond', { method: 'POST', body: { requestId, action } });
        showToast(action === 'accept' ? t('reqAcceptedToast') : t('reqDeclinedToast'));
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
      if (!window.confirm(t('confirmUnfriend', name))) return;
      try {
        await api(`/api/friends/${friendId}`, { method: 'DELETE' });
        showToast(t('friendRemoved', name));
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

  // --- WebSocket Signaling & Wake Handling ---
  function connectWebSocket() {
    if (!token) return;
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

    setWsStatus('connecting');
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${proto}//${window.location.host}/ws?token=${encodeURIComponent(token)}`);

    ws.addEventListener('open', () => setWsStatus('online'));

    ws.addEventListener('message', async (event) => {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }

      switch (msg.type) {
        case 'connected':
          setWsStatus('online');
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
          showToast(t('incomingReqToast', msg.fromUser.username));
          loadFriends();
          break;

        case 'friend-request-accepted':
          showToast(t('nowFriendsToast', msg.byUser.username));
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

        case 'call-ringing':
          setCallUiStatus(t('ringing'));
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
          showToast(t('busyMsg'));
          cleanupCallUI();
          break;

        case 'call-timeout': {
          const name = msg.peerUsername || callState?.peerUsername || 'User';
          const busyText = t('mightBeBusy', name);
          showCallNotice(busyText);
          showToast(busyText, 4500);
          cleanupCallUI();
          break;
        }

        case 'call-reject':
          showToast(t('declinedMsg'));
          cleanupCallUI();
          break;

        case 'call-cancel':
          showToast(t('cancelledMsg'));
          cleanupCallUI();
          break;

        case 'call-end':
          showToast(msg.reason === 'disconnected' ? t('peerDroppedMsg') : t('endedMsg'));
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
      setWsStatus('offline');
      clearTimeout(wsReconnectTimer);
      wsReconnectTimer = setTimeout(connectWebSocket, 1800);
    });
  }

  function ensureSocketAliveOnWake() {
    if (!token) return;
    if (!ws || ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) {
      connectWebSocket();
    } else if (ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify({ type: 'ping' }));
      } catch {
        connectWebSocket();
      }
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') ensureSocketAliveOnWake();
  });
  window.addEventListener('focus', ensureSocketAliveOnWake);
  window.addEventListener('online', ensureSocketAliveOnWake);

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
    } catch {
      if (callType === 'video') {
        return await navigator.mediaDevices.getUserMedia({ audio: audioConstraints, video: true });
      }
      throw new Error('Media permission failed');
    }
  }

  async function buildPeerConnection(peerId) {
    const { iceServers } = await api('/api/ice-config');
    const connection = new RTCPeerConnection({ iceServers, iceCandidatePoolSize: 4 });

    remoteStream = new MediaStream();
    els.remoteVideo.srcObject = remoteStream;

    connection.ontrack = (event) => {
      event.streams[0]?.getTracks().forEach((tr) => remoteStream.addTrack(tr));
      if (!event.streams[0] && event.track) remoteStream.addTrack(event.track);
    };

    connection.onicecandidate = (event) => {
      if (event.candidate) {
        wsSend({ type: 'ice-candidate', toUserId: peerId, candidate: event.candidate });
      }
    };

    connection.oniceconnectionstatechange = async () => {
      if (!callState || !pc) return;
      const state = pc.iceConnectionState;
      if (state === 'connected' || state === 'completed') {
        clearTimeout(outgoingRingTimer);
        setCallUiStatus(t('connected'));
        startCallTimer();
      } else if (state === 'disconnected') {
        setCallUiStatus(t('reconnecting'));
      } else if (state === 'failed') {
        setCallUiStatus(t('reconnecting'));
        if (callState.direction === 'outgoing') {
          try {
            const offer = await pc.createOffer({ iceRestart: true });
            await pc.setLocalDescription(offer);
            wsSend({ type: 'call-renegotiate', toUserId: peerId, sdp: pc.localDescription });
          } catch {
            // Wait for end/timeout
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
      const formatted = formatDuration(Math.floor((Date.now() - callStartedAt) / 1000));
      els.callTimer.textContent = formatted;
      els.hudTimer.textContent = formatted;
    }, 1000);
  }

  async function acquireWakeLock() {
    try {
      if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    } catch {
      // Ignore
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

    // #11: Set 2nd png for audio call record & 1st png for video call record
    els.recordCtrlIcon.src = isVideo
      ? '/assets/icons/video-call-record.png'
      : '/assets/icons/audio-call-record.png';

    micEnabled = true;
    camEnabled = isVideo;
    updateControlButtons();
    els.activeCallOverlay.classList.remove('hidden');
  }

  function updateControlButtons() {
    els.toggleMicBtn.classList.toggle('off', !micEnabled);
    els.micCtrlIcon.src = micEnabled ? '/assets/icons/mic-on.png' : '/assets/icons/mic-off.png';
    els.lblMicCtrl.textContent = micEnabled ? t('micOn') : t('muted');

    els.toggleCamBtn.classList.toggle('off', !camEnabled);
    els.camCtrlIcon.src = camEnabled ? '/assets/icons/cam-on.png' : '/assets/icons/cam-off.png';
    els.lblCamCtrl.textContent = camEnabled ? t('camOn') : t('camOff');

    els.recordCallBtn.classList.toggle('recording', isRecording);
    els.lblRecordCtrl.textContent = isRecording ? t('recording') : t('record');
  }

  async function startOutgoingCall({ peerId, peerUsername, callType }) {
    if (callState || pendingOffer) {
      showToast(t('finishCallFirst'));
      return;
    }
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      showToast(t('serverWait'));
      ensureSocketAliveOnWake();
      return;
    }

    els.callNoticeBanner.classList.add('hidden');

    try {
      facingMode = 'user';
      localStream = await getMediaStream(callType, facingMode);
      els.localVideo.srcObject = localStream;
      els.localVideo.classList.add('mirrored');

      callState = { peerId, peerUsername, callType, direction: 'outgoing' };
      openActiveCallScreen({ peerUsername, callType, statusLabel: t('ringing') });
      acquireWakeLock();

      pc = await buildPeerConnection(peerId);
      localStream.getTracks().forEach((track) => pc.addTrack(track, localStream));

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      wsSend({ type: 'call-offer', toUserId: peerId, callType, sdp: pc.localDescription });

      // #10: Client-side 1 minute safety timeout
      clearTimeout(outgoingRingTimer);
      outgoingRingTimer = setTimeout(() => {
        if (callState && callState.direction === 'outgoing' && !callTimerInterval) {
          wsSend({ type: 'call-cancel', toUserId: peerId });
          const busyText = t('mightBeBusy', peerUsername);
          showCallNotice(busyText);
          showToast(busyText, 4500);
          cleanupCallUI();
        }
      }, RING_DURATION_MS + 1500);
    } catch {
      showToast(t('permDenied'));
      cleanupCallUI();
    }
  }

  function handleIncomingCall(msg) {
    if (callState) {
      wsSend({ type: 'call-reject', toUserId: msg.fromUserId });
      return;
    }
    if (pendingOffer && pendingOffer.fromUserId === msg.fromUserId) return;

    pendingOffer = msg;
    els.incomingAvatar.textContent = msg.fromUsername[0].toUpperCase();
    els.incomingCallerName.textContent = `@${msg.fromUsername}`;
    els.incomingCallLabel.textContent =
      msg.callType === 'video' ? t('incomingVideo') : t('incomingVoice');
    els.incomingCallOverlay.classList.remove('hidden');
    startRingtone();

    try {
      window.KBKSAndroid?.onIncomingCall?.(msg.fromUsername, msg.callType);
    } catch {
      // Browser
    }

    // 1 minute countdown on incoming screen
    clearInterval(incomingRingCountdownTimer);
    let remainSec = Math.max(1, Math.round((msg.remainingMs || RING_DURATION_MS) / 1000));
    els.incomingCountdown.textContent = formatDuration(remainSec);
    incomingRingCountdownTimer = setInterval(() => {
      remainSec -= 1;
      if (remainSec <= 0) {
        clearInterval(incomingRingCountdownTimer);
        if (pendingOffer) {
          wsSend({ type: 'call-reject', toUserId: pendingOffer.fromUserId });
          cleanupCallUI();
        }
      } else {
        els.incomingCountdown.textContent = formatDuration(remainSec);
      }
    }, 1000);
  }

  els.acceptCallBtn.addEventListener('click', async () => {
    if (!pendingOffer) return;
    const offerMsg = pendingOffer;
    pendingOffer = null;
    clearInterval(incomingRingCountdownTimer);
    stopRingtone();
    els.incomingCallOverlay.classList.add('hidden');
    try {
      window.KBKSAndroid?.onCallEnded?.();
    } catch {}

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
        statusLabel: t('connecting')
      });
      acquireWakeLock();

      pc = await buildPeerConnection(offerMsg.fromUserId);
      localStream.getTracks().forEach((track) => pc.addTrack(track, localStream));

      await pc.setRemoteDescription(new RTCSessionDescription(offerMsg.sdp));
      await flushPendingIce();

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      wsSend({ type: 'call-answer', toUserId: offerMsg.fromUserId, sdp: pc.localDescription });
    } catch {
      showToast(t('permDenied'));
      wsSend({ type: 'call-reject', toUserId: offerMsg.fromUserId });
      cleanupCallUI();
    }
  });

  els.declineCallBtn.addEventListener('click', () => {
    if (!pendingOffer) return;
    wsSend({ type: 'call-reject', toUserId: pendingOffer.fromUserId });
    cleanupCallUI();
  });

  // Expose native Android notification Accept/Decline hooks
  window.__kbksAcceptCall = () => els.acceptCallBtn.click();
  window.__kbksDeclineCall = () => els.declineCallBtn.click();

  async function handleCallAnswer(msg) {
    if (!pc || !callState || msg.fromUserId !== callState.peerId) return;
    clearTimeout(outgoingRingTimer);
    setCallUiStatus(t('connecting'));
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
        // Ignore stale
      }
    } else {
      pendingIceCandidates.push(msg.candidate);
    }
  }

  els.toggleMicBtn.addEventListener('click', () => {
    if (!localStream) return;
    micEnabled = !micEnabled;
    localStream.getAudioTracks().forEach((tr) => {
      tr.enabled = micEnabled;
    });
    updateControlButtons();
  });

  els.toggleCamBtn.addEventListener('click', () => {
    if (!localStream) return;
    camEnabled = !camEnabled;
    localStream.getVideoTracks().forEach((tr) => {
      tr.enabled = camEnabled;
    });
    updateControlButtons();
  });

  // #1: Reliable Android Camera Flip (stop active video track BEFORE acquiring new camera)
  els.flipCamBtn.addEventListener('click', async () => {
    if (!localStream || !pc || callState?.callType !== 'video') return;
    const prevFacing = facingMode;
    const nextFacing = facingMode === 'user' ? 'environment' : 'user';
    const oldVideoTracks = localStream.getVideoTracks();
    const currentDeviceId = oldVideoTracks[0]?.getSettings?.()?.deviceId;

    // Release active camera hardware first (required by most Android HALs/WebViews)
    oldVideoTracks.forEach((tr) => tr.stop());

    let newStream = null;
    try {
      newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: nextFacing,
          width: { ideal: 1280, max: 1280 },
          height: { ideal: 720, max: 720 }
        }
      });
    } catch {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cams = devices.filter((d) => d.kind === 'videoinput');
        const altCam = cams.find((d) => d.deviceId !== currentDeviceId);
        if (altCam) {
          newStream = await navigator.mediaDevices.getUserMedia({
            video: { deviceId: { exact: altCam.deviceId } }
          });
        }
      } catch {
        // Fallback below
      }
    }

    if (!newStream) {
      // Restore previous camera so call doesn't lose video
      try {
        newStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: prevFacing } });
      } catch {
        showToast(t('flipError'));
        return;
      }
      showToast(t('flipError'));
    } else {
      facingMode = nextFacing;
    }

    const newVideoTrack = newStream.getVideoTracks()[0];
    if (newVideoTrack) {
      newVideoTrack.enabled = camEnabled;
      const sender = pc.getSenders().find((s) => s.track && s.track.kind === 'video') ||
        pc.getSenders().find((s) => s.track === null);
      if (sender) await sender.replaceTrack(newVideoTrack);
      localStream = new MediaStream([...localStream.getAudioTracks(), newVideoTrack]);
      els.localVideo.srcObject = localStream;
      els.localVideo.classList.toggle('mirrored', facingMode === 'user');
    }
  });

  // #11: Local Device Call Recording (.mp3 for audio, .mp4/.webm for video)
  function saveBlobToDevice(blob, filename, mimeType) {
    if (window.KBKSAndroid?.saveRecording) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = String(reader.result || '').split(',')[1] || '';
        if (base64) {
          try {
            window.KBKSAndroid.saveRecording(base64, filename, mimeType);
            showToast(t('recSaved', filename), 3800);
          } catch {
            triggerBrowserDownload(blob, filename);
          }
        }
      };
      reader.readAsDataURL(blob);
      return;
    }
    triggerBrowserDownload(blob, filename);
  }

  function triggerBrowserDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast(t('recSaved', filename), 3800);
  }

  function buildMixedAudioGraph(ctx) {
    const dest = ctx.createMediaStreamDestination();
    if (localStream && localStream.getAudioTracks().length > 0) {
      const srcLocal = ctx.createMediaStreamSource(new MediaStream(localStream.getAudioTracks()));
      srcLocal.connect(dest);
    }
    if (remoteStream && remoteStream.getAudioTracks().length > 0) {
      const srcRemote = ctx.createMediaStreamSource(new MediaStream(remoteStream.getAudioTracks()));
      srcRemote.connect(dest);
    }
    return dest;
  }

  function startLocalAudioMp3Recording(stamp, peerName) {
    if (!window.lamejs?.Mp3Encoder) return false;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const recCtx = new Ctx();
    const mixedDest = buildMixedAudioGraph(recCtx);
    const mixSource = recCtx.createMediaStreamSource(mixedDest.stream);
    const processor = recCtx.createScriptProcessor(4096, 1, 1);
    const mp3Encoder = new window.lamejs.Mp3Encoder(1, recCtx.sampleRate, 128);
    const mp3Chunks = [];

    processor.onaudioprocess = (e) => {
      if (!isRecording) return;
      const floatSamples = e.inputBuffer.getChannelData(0);
      const int16 = new Int16Array(floatSamples.length);
      for (let i = 0; i < floatSamples.length; i++) {
        const s = Math.max(-1, Math.min(1, floatSamples[i]));
        int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
      }
      const buf = mp3Encoder.encodeBuffer(int16);
      if (buf.length > 0) mp3Chunks.push(new Uint8Array(buf));
    };

    mixSource.connect(processor);
    processor.connect(recCtx.destination);

    recCleanupFn = () => {
      try {
        processor.disconnect();
        mixSource.disconnect();
        const endBuf = mp3Encoder.flush();
        if (endBuf.length > 0) mp3Chunks.push(new Uint8Array(endBuf));
        const blob = new Blob(mp3Chunks, { type: 'audio/mpeg' });
        saveBlobToDevice(blob, `KBKS_PK_Audio_${peerName}_${stamp}.mp3`, 'audio/mpeg');
      } finally {
        recCtx.close().catch(() => {});
      }
    };
    return true;
  }

  function startLocalVideoRecording(stamp, peerName) {
    if (typeof MediaRecorder === 'undefined') return false;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const recCtx = new Ctx();
    const mixedAudio = buildMixedAudioGraph(recCtx);

    const videoTrack = remoteStream?.getVideoTracks()?.[0] || localStream?.getVideoTracks()?.[0];
    const tracks = [...mixedAudio.stream.getAudioTracks()];
    if (videoTrack) tracks.unshift(videoTrack);
    const combinedStream = new MediaStream(tracks);

    const candidates = [
      { mime: 'video/mp4;codecs=avc1,mp4a.40.2', ext: 'mp4', plain: 'video/mp4' },
      { mime: 'video/mp4', ext: 'mp4', plain: 'video/mp4' },
      { mime: 'video/webm;codecs=vp8,opus', ext: 'webm', plain: 'video/webm' },
      { mime: 'video/webm', ext: 'webm', plain: 'video/webm' }
    ];
    const chosen = candidates.find((c) => MediaRecorder.isTypeSupported(c.mime));
    const recorder = chosen ? new MediaRecorder(combinedStream, { mimeType: chosen.mime }) : new MediaRecorder(combinedStream);
    const chunks = [];

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      const mime = chosen?.plain || recorder.mimeType || 'video/mp4';
      const ext = chosen?.ext || (mime.includes('webm') ? 'webm' : 'mp4');
      const blob = new Blob(chunks, { type: mime });
      saveBlobToDevice(blob, `KBKS_PK_Video_${peerName}_${stamp}.${ext}`, mime);
      recCtx.close().catch(() => {});
    };

    recorder.start(1000);
    recCleanupFn = () => {
      if (recorder.state !== 'inactive') recorder.stop();
    };
    return true;
  }

  function startCallRecording() {
    if (isRecording || !callState) return;
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const peerName = (callState.peerUsername || 'friend').replace(/[^a-zA-Z0-9_-]/g, '');

    let started = false;
    try {
      started =
        callState.callType === 'video'
          ? startLocalVideoRecording(stamp, peerName)
          : startLocalAudioMp3Recording(stamp, peerName);
    } catch {
      started = false;
    }

    if (!started) {
      showToast(t('recUnsupported'));
      return;
    }

    isRecording = true;
    recStartedAt = Date.now();
    els.recTimer.textContent = '00:00';
    els.recBadge.classList.remove('hidden');
    clearInterval(recTimerInterval);
    recTimerInterval = setInterval(() => {
      els.recTimer.textContent = formatDuration(Math.floor((Date.now() - recStartedAt) / 1000));
    }, 1000);
    updateControlButtons();
    showToast(t('recStarted'));
  }

  function stopCallRecording() {
    if (!isRecording) return;
    isRecording = false;
    clearInterval(recTimerInterval);
    recTimerInterval = null;
    els.recBadge.classList.add('hidden');
    const fn = recCleanupFn;
    recCleanupFn = null;
    updateControlButtons();
    if (fn) {
      try {
        fn();
      } catch {
        // Ignore
      }
    }
  }

  els.recordCallBtn.addEventListener('click', () => {
    if (isRecording) stopCallRecording();
    else startCallRecording();
  });

  els.hangupBtn.addEventListener('click', () => {
    if (callState) {
      const msgType = els.hudStatus.textContent === t('ringing') ? 'call-cancel' : 'call-end';
      wsSend({ type: msgType, toUserId: callState.peerId });
    }
    cleanupCallUI();
  });

  function cleanupCallUI() {
    stopCallRecording();
    stopRingtone();
    releaseWakeLock();
    clearTimeout(outgoingRingTimer);
    clearInterval(incomingRingCountdownTimer);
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
      localStream.getTracks().forEach((tr) => tr.stop());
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
    try {
      window.KBKSAndroid?.onCallEnded?.();
    } catch {
      // Browser
    }
  }

  // --- Boot ---
  async function boot() {
    applyTheme(themePreference);
    await loadCustomRingtoneFromDevice();
    applyLanguage(currentLang);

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
