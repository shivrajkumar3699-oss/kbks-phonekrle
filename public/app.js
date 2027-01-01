(() => {
  const TOKEN_KEY = 'kbks_phonekrle_token';
  const USER_KEY = 'kbks_phonekrle_user';
  const FRIENDS_CACHE_KEY = 'kbks_pk_friends_cache';
  const NICKNAMES_KEY = 'kbks_pk_nicknames_v1';
  const HISTORY_KEY = 'kbks_pk_history_v1';
  const LANG_KEY = 'kbks_pk_lang';
  const THEME_KEY = 'kbks_pk_theme';
  const RINGTONE_KEY = 'kbks_pk_ringtone';
  const RING_DURATION_MS = 45000;
  const RINGBACK_URL = '/ringtones/ring-ring.mp3';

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
      account: 'Signed In As',
      logout: 'Logout',
      theme: 'Appearance',
      dark: 'Dark',
      light: 'Light',
      auto: 'System',
      language: 'Language',
      navHistory: 'History',
      navFriends: 'Friends',
      historyTitle: 'History',
      histAll: 'All',
      histMissed: 'Missed',
      histClear: 'Clear',
      histEmpty: 'No call history yet.',
      histSearchPlaceholder: 'Search call history...',
      histOutgoing: 'Outgoing',
      histIncoming: 'Incoming',
      histMissedLabel: 'Missed',
      histGroup: 'Group Call',
      searchTitle: 'Friends',
      searchPlaceholder: 'Search friends or find username...',
      incomingTitle: 'Friend Requests',
      friendsTitle: 'Friends',
      outgoingTitle: 'Sent Requests',
      refresh: '↻ Refresh',
      noFriends: 'No friends yet. Search a username above and send a friend request!',
      noUserMatch: (q) => `No user found for "${q}".`,
      online: 'Online',
      offline: 'Offline',
      onCall: 'On a call',
      voiceCallBtn: 'Voice Call',
      videoCallBtn: 'Video Call',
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
      incomingVideo: 'Incoming Video Call',
      incomingVoice: 'Incoming Voice Call',
      incomingGroupVideo: 'Incoming Group Video Call',
      incomingGroupVoice: 'Incoming Group Voice Call',
      micOn: 'Mic On',
      muted: 'Muted',
      camOn: 'Cam On',
      camOff: 'Cam Off',
      flip: 'Flip',
      speakerOn: 'Speaker',
      speakerOff: 'Earpiece',
      hold: 'Hold',
      onHold: 'On Hold',
      addCall: 'Add',
      peerHoldMsg: 'YOUR FRIEND HAS PUT YOUR CALL ON HOLD',
      addToCallTitle: 'Add People to Call',
      addToCallLimitText: (cur, max) => `${cur} / ${max} participants in call`,
      noOnlineInvite: 'No online friends available to invite right now.',
      inviteBtn: 'Invite',
      inviteSent: (u) => `Invited ${u} to the call!`,
      confLimitToast: (max) => `Maximum ${max} participants allowed in this call.`,
      record: 'Record',
      recording: 'Stop Rec',
      end: 'End',
      settingsTitle: 'Settings',
      ringtoneSection: 'Call Ringtone',
      preview: 'Play',
      stop: 'Stop',
      uploadCustomRingtone: '＋ Upload Custom Ringtone from Device',
      customRingActive: (name) => `Saved on device: ${name}`,
      permTitle: 'Enable Full-Screen Incoming Calls',
      permDesc: 'Allow Display Over Apps & No Battery Restriction so calls pop up even when screen is off.',
      permBtn: 'Allow',
      settingsPermTitle: 'Background Call Permissions',
      settingsPermBtn: 'Grant Display Over Apps & Battery Access',
      aboutTitle: 'About',
      createdBy: 'Created by',
      publishedOn: 'Published on',
      latestUpdate: 'Latest update on',
      version: 'Version',
      editNicknameTitle: 'Set Friend Nickname',
      nicknameHint: 'Supports English, हिन्दी & Emojis (saved on this device)',
      nicknamePlaceholder: 'e.g. भाई ❤️, Bestie...',
      clearNickname: 'Reset',
      saveNickname: 'Save Nickname',
      nicknameSaved: 'Nickname saved!',
      nicknameReset: 'Nickname reset to username.',
      welcome: (u) => `Welcome, @${u}!`,
      loggedOut: 'Logged out.',
      reqAcceptedToast: 'Friend request accepted!',
      reqDeclinedToast: 'Friend request declined.',
      reqSentToast: (u) => `Friend request sent to @${u}!`,
      nowFriendsToast: (u) => `@${u} is now your friend!`,
      confirmUnfriend: (u) => `Remove ${u} from friends?`,
      friendRemoved: (u) => `Removed ${u}.`,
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
      customRingSaved: (name) => `Custom ringtone set: ${name}`,
      myTuneSection: 'MyTunes (Caller Tune)',
      myTuneHint: 'Anyone calling you hears this tune until you pick up (saved on your device only).',
      uploadMyTune: '＋ Upload MyTune from Device',
      noMyTuneSet: 'No MyTune set (callers hear default Ring Ring)',
      myTuneActive: 'Callers hear this tune when calling you',
      myTuneSaved: (name) => `MyTune saved on device: ${name}`,
      myTuneRemoved: 'MyTune removed.',
      myTunePreparing: 'Preparing MyTune clip on device...',
      myTuneTooLarge: 'Audio file could not be compressed under 1.2 MB. Try a shorter clip.',
      removeBtn: 'Remove',
      addToCallSearchPlaceholder: 'Search saved friend or username...',
      savedFriendsHeader: 'Saved Friends',
      otherUsersHeader: 'Find New Users',
      adjustBtn: 'Adjust',
      trimDragHint: 'Drag waveform or slide to pick up to 45s best part',
      trimPlay: '▶ Play Part',
      trimPause: '❚❚ Pause',
      chatBtn: 'Chat',
      chatEmpty: 'Say hi or share photos, documents & files of any size directly device-to-device (zero server storage).',
      chatPlaceholder: 'Message...',
      chatSaveBtn: '⬇ Save to Device',
      chatQueued: '⏳ Waiting for friend',
      chatSent: '✓ Sent',
      chatDelivered: '✓✓ Delivered',
      chatP2PReady: 'P2P Fast Link Ready',
      chatP2PWait: 'Direct Device Transfer',
      updateTitle: 'Update Available',
      updateDesc: (v) => `A new KBKS PK version (${v}) is ready with stability & feature upgrades. Download the updated APK now.`,
      updateDownloadNow: '⬇ Download Update',
      updateLater: 'Download Later'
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
      account: 'लॉगिन अकाउंट',
      logout: 'लॉगआउट',
      theme: 'थीम',
      dark: 'डार्क',
      light: 'लाइट',
      auto: 'सिस्टम',
      language: 'भाषा',
      navHistory: 'हिस्ट्री',
      navFriends: 'दोस्त',
      historyTitle: 'History',
      histAll: 'सभी',
      histMissed: 'मिस्ड',
      histClear: 'साफ़ करें',
      histEmpty: 'अभी कोई कॉल हिस्ट्री नहीं है।',
      histSearchPlaceholder: 'कॉल हिस्ट्री खोजें...',
      histOutgoing: 'आउटगोइंग',
      histIncoming: 'इनकमिंग',
      histMissedLabel: 'मिस्ड कॉल',
      histGroup: 'ग्रुप कॉल',
      searchTitle: 'दोस्त',
      searchPlaceholder: 'दोस्त या नया यूज़रनेम खोजें...',
      incomingTitle: 'फ्रेंड रिक्वेस्ट',
      friendsTitle: 'आपके दोस्त',
      outgoingTitle: 'भेजी गई रिक्वेस्ट',
      refresh: '↻ रीफ्रेश',
      noFriends: 'अभी कोई दोस्त नहीं है। ऊपर यूज़रनेम खोजकर रिक्वेस्ट भेजें!',
      noUserMatch: (q) => `"${q}" नाम का कोई यूज़र नहीं मिला।`,
      online: 'ऑनलाइन',
      offline: 'ऑफ़लाइन',
      onCall: 'कॉल पर हैं',
      voiceCallBtn: 'वॉइस कॉल',
      videoCallBtn: 'वीडियो कॉल',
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
      incomingVideo: 'वीडियो कॉल आ रही है',
      incomingVoice: 'वॉइस कॉल आ रही है',
      incomingGroupVideo: 'ग्रुप वीडियो कॉल आ रही है',
      incomingGroupVoice: 'ग्रुप वॉइस कॉल आ रही है',
      micOn: 'माइक चालू',
      muted: 'म्यूट',
      camOn: 'कैमरा चालू',
      camOff: 'कैमरा बंद',
      flip: 'कैमरा पलटें',
      speakerOn: 'स्पीकर',
      speakerOff: 'ईयरपीस',
      hold: 'होल्ड',
      onHold: 'होल्ड पर',
      addCall: 'जोड़ें',
      peerHoldMsg: 'आपके दोस्त ने आपकी कॉल को होल्ड पर रखा है',
      addToCallTitle: 'कॉल में और लोगों को जोड़ें',
      addToCallLimitText: (cur, max) => `कॉल में ${cur} / ${max} लोग`,
      noOnlineInvite: 'अभी कोई और ऑनलाइन दोस्त उपलब्ध नहीं है।',
      inviteBtn: 'बुलाएं',
      inviteSent: (u) => `${u} को कॉल पर बुलाया गया!`,
      confLimitToast: (max) => `इस कॉल में अधिकतम ${max} लोग जुड़ सकते हैं।`,
      record: 'रिकॉर्ड',
      recording: 'रोकें',
      end: 'काटें',
      settingsTitle: 'सेटिंग्स',
      ringtoneSection: 'कॉल रिंगटोन',
      preview: 'सुनें',
      stop: 'रोकें',
      uploadCustomRingtone: '＋ डिवाइस से अपनी रिंगटोन चुनें',
      customRingActive: (name) => `डिवाइस पर सेव: ${name}`,
      permTitle: 'फुल-स्क्रीन कॉल पॉपअप चालू करें',
      permDesc: 'स्क्रीन बंद होने या दूसरे ऐप में होने पर भी कॉल दिखाने के लिए अनुमति दें।',
      permBtn: 'अनुमति दें',
      settingsPermTitle: 'बैकग्राउंड कॉल अनुमतियाँ',
      settingsPermBtn: 'Display Over Apps व बैटरी अनुमति दें',
      aboutTitle: 'ऐप के बारे में (About)',
      createdBy: 'निर्माता (Created by)',
      publishedOn: 'प्रकाशित (Published on)',
      latestUpdate: 'नया अपडेट (Latest update)',
      version: 'संस्करण (Version)',
      editNicknameTitle: 'दोस्त का निकनेम बदलें',
      nicknameHint: 'हिन्दी, English और Emoji तीनों लिख सकते हैं (फ़ोन में सेव रहेगा)',
      nicknamePlaceholder: 'जैसे: भाई ❤️, Bestie...',
      clearNickname: 'रीसेट',
      saveNickname: 'सेव करें',
      nicknameSaved: 'निकनेम सेव हो गया!',
      nicknameReset: 'निकनेम हट गया।',
      welcome: (u) => `स्वागत है, @${u}!`,
      loggedOut: 'लॉगआउट हो गए।',
      reqAcceptedToast: 'फ्रेंड रिक्वेस्ट स्वीकार हो गई!',
      reqDeclinedToast: 'फ्रेंड रिक्वेस्ट अस्वीकार कर दी गई।',
      reqSentToast: (u) => `@${u} को रिक्वेस्ट भेज दी गई!`,
      nowFriendsToast: (u) => `@${u} अब आपके दोस्त हैं!`,
      confirmUnfriend: (u) => `क्या ${u} को फ्रेंड लिस्ट से हटाना है?`,
      friendRemoved: (u) => `${u} को हटा दिया गया।`,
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
      customRingSaved: (name) => `कस्टम रिंगटोन सेट हो गई: ${name}`,
      myTuneSection: 'मायट्यून्स (कॉलर ट्यून)',
      myTuneHint: 'जब कोई आपको कॉल करेगा, कॉल उठाने तक उन्हें यह ट्यून सुनाई देगी (सिर्फ़ आपके डिवाइस में सेव)।',
      uploadMyTune: '＋ डिवाइस से अपनी MyTune चुनें',
      noMyTuneSet: 'कोई MyTune सेट नहीं है (कॉलर को Ring Ring सुनाई देगा)',
      myTuneActive: 'आपको कॉल करने वालों को यह ट्यून सुनाई देगी',
      myTuneSaved: (name) => `MyTune डिवाइस में सेव हो गई: ${name}`,
      myTuneRemoved: 'MyTune हटा दी गई।',
      myTunePreparing: 'आपके फ़ोन में MyTune तैयार हो रही है...',
      myTuneTooLarge: 'फ़ाइल बहुत बड़ी है और 1.2 MB में कंप्रेस नहीं हो सकी। कृपया छोटी क्लिप चुनें।',
      removeBtn: 'हटाएं',
      addToCallSearchPlaceholder: 'दोस्त या नया यूज़रनेम खोजें...',
      savedFriendsHeader: 'सेव किए गए दोस्त',
      otherUsersHeader: 'अन्य यूज़र्स',
      adjustBtn: 'एडजस्ट',
      trimDragHint: 'गाने का 45 सेकंड का पसंदीदा हिस्सा चुनने के लिए स्लाइड करें',
      trimPlay: '▶ हिस्सा सुनें',
      trimPause: '❚❚ रोकें',
      chatBtn: 'चैट',
      chatEmpty: 'कमज़ोर नेटवर्क में भी टेक्स्ट करें या बिना साइज लिमिट के फ़ोटो/डॉक्यूमेंट सीधे दोस्त के फ़ोन पर भेजें।',
      chatPlaceholder: 'मैसेज लिखें...',
      chatSaveBtn: '⬇ फ़ोन में सेव करें',
      chatQueued: '⏳ इंतज़ार में',
      chatSent: '✓ भेजा गया',
      chatDelivered: '✓✓ मिल गया',
      chatP2PReady: 'फ़ास्ट P2P लिंक चालू',
      chatP2PWait: 'डायरेक्ट डिवाइस शेयरिंग',
      updateTitle: 'नया अपडेट उपलब्ध है',
      updateDesc: (v) => `KBKS PK का नया वर्ज़न (${v}) आ गया है। बेहतर कॉल और नए फ़ीचर्स के लिए अपडेट डाउनलोड करें।`,
      updateDownloadNow: '⬇ अपडेट डाउनलोड करें',
      updateLater: 'बाद में डाउनलोड करें'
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
      account: 'Logged In',
      logout: 'Logout',
      theme: 'Theme',
      dark: 'Dark',
      light: 'Light',
      auto: 'System',
      language: 'Language',
      navHistory: 'History',
      navFriends: 'Friends',
      historyTitle: 'History',
      histAll: 'All',
      histMissed: 'Missed',
      histClear: 'Clear',
      histEmpty: 'Abhi koi call history nahi hai.',
      histSearchPlaceholder: 'Call history search karein...',
      histOutgoing: 'Outgoing',
      histIncoming: 'Incoming',
      histMissedLabel: 'Missed',
      histGroup: 'Group Call',
      searchTitle: 'Friends',
      searchPlaceholder: 'Dost search karein ya username likhein...',
      incomingTitle: 'Friend Requests',
      friendsTitle: 'Friends',
      outgoingTitle: 'Bheji Hui Requests',
      refresh: '↻ Refresh',
      noFriends: 'Abhi koi friend nahi hai. Upar username search karke friend request bhejein!',
      noUserMatch: (q) => `"${q}" naam ka koi user nahi mila.`,
      online: 'Online',
      offline: 'Offline',
      onCall: 'On a call',
      voiceCallBtn: 'Voice Call',
      videoCallBtn: 'Video Call',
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
      incomingVideo: 'Incoming Video Call',
      incomingVoice: 'Incoming Voice Call',
      incomingGroupVideo: 'Incoming Group Video Call',
      incomingGroupVoice: 'Incoming Group Voice Call',
      micOn: 'Mic On',
      muted: 'Muted',
      camOn: 'Cam On',
      camOff: 'Cam Off',
      flip: 'Flip',
      speakerOn: 'Speaker',
      speakerOff: 'Earpiece',
      hold: 'Hold',
      onHold: 'Hold Par',
      addCall: 'Add',
      peerHoldMsg: 'AAPKE DOST NE CALL KO HOLD PAR RAKHA HAI',
      addToCallTitle: 'Call Mein Aur Log Jodein',
      addToCallLimitText: (cur, max) => `Call mein ${cur} / ${max} users`,
      noOnlineInvite: 'Abhi koi aur online friend available nahi hai.',
      inviteBtn: 'Invite',
      inviteSent: (u) => `${u} ko call par bulaya gaya!`,
      confLimitToast: (max) => `Maximum ${max} users hi is call mein jud sakte hain.`,
      record: 'Record',
      recording: 'Stop Rec',
      end: 'End',
      settingsTitle: 'Settings',
      ringtoneSection: 'Call Ringtone',
      preview: 'Play',
      stop: 'Stop',
      uploadCustomRingtone: '＋ Phone se Custom Ringtone Lagayein',
      customRingActive: (name) => `Device par saved: ${name}`,
      permTitle: 'Full-Screen Call Popup On Karein',
      permDesc: 'Screen off ya doosre app mein bhi caller screen dikhane ke liye permission dein.',
      permBtn: 'Allow',
      settingsPermTitle: 'Background Call Permissions',
      settingsPermBtn: 'Display Over Apps & Battery Access Dein',
      aboutTitle: 'About',
      createdBy: 'Created by',
      publishedOn: 'Published on',
      latestUpdate: 'Latest update on',
      version: 'Version',
      editNicknameTitle: 'Friend ka Nickname Set Karein',
      nicknameHint: 'Hindi, English aur Emoji sab support hai (device par save rahega)',
      nicknamePlaceholder: 'e.g. भाई ❤️, Bestie...',
      clearNickname: 'Reset',
      saveNickname: 'Save Karein',
      nicknameSaved: 'Nickname save ho gaya!',
      nicknameReset: 'Nickname reset ho gaya.',
      welcome: (u) => `Swagat hai, @${u}!`,
      loggedOut: 'Logged out ho gaye.',
      reqAcceptedToast: 'Friend request accept ho gayi!',
      reqDeclinedToast: 'Request decline kar di.',
      reqSentToast: (u) => `@${u} ko friend request bhej di!`,
      nowFriendsToast: (u) => `@${u} ab aapke friend ban gaye!`,
      confirmUnfriend: (u) => `${u} ko friends list se hatana hai?`,
      friendRemoved: (u) => `${u} ko remove kar diya.`,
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
      customRingSaved: (name) => `Custom ringtone lag gayi: ${name}`,
      myTuneSection: 'MyTunes (Caller Tune)',
      myTuneHint: 'Jab koi aapko call karega, pickup tak unhe ye tune sunai degi (sirf aapke phone mein save).',
      uploadMyTune: '＋ Phone se Apni MyTune Upload Karein',
      noMyTuneSet: 'Koi MyTune set nahi hai (caller ko Ring Ring sunai dega)',
      myTuneActive: 'Aapko call karne walon ko ye tune sunai degi',
      myTuneSaved: (name) => `MyTune device par save ho gayi: ${name}`,
      myTuneRemoved: 'MyTune hata di gayi.',
      myTunePreparing: 'Aapke device par MyTune set ho rahi hai...',
      myTuneTooLarge: 'File bahut badi hai aur compact nahi ho saki. Thodi chhoti audio clip chunein.',
      removeBtn: 'Remove',
      addToCallSearchPlaceholder: 'Saved friend ya username search karein...',
      savedFriendsHeader: 'Saved Friends',
      otherUsersHeader: 'Naye Users',
      adjustBtn: 'Adjust',
      trimDragHint: 'Song ka 45s tak ka best part chunne ke liye slide karein',
      trimPlay: '▶ Suno',
      trimPause: '❚❚ Pause',
      chatBtn: 'Chat',
      chatEmpty: 'Train/bus ya weak network mein bhi message bhejein, ya bina size limit ke photos, docs & files seedha friend ke device par share karein.',
      chatPlaceholder: 'Message likhein...',
      chatSaveBtn: '⬇ Device mein Save Karein',
      chatQueued: '⏳ Network wait',
      chatSent: '✓ Sent',
      chatDelivered: '✓✓ Delivered',
      chatP2PReady: 'P2P Fast Link Ready',
      chatP2PWait: 'Direct Device Transfer',
      updateTitle: 'Naya Update Aaya Hai',
      updateDesc: (v) => `KBKS PK ka naya update (${v}) available hai. Better call stability aur naye features ke liye download karein.`,
      updateDownloadNow: '⬇ Download Update',
      updateLater: 'Download Later'
    }
  };

  const els = {
    toast: document.getElementById('toast'),
    authView: document.getElementById('authView'),
    appView: document.getElementById('appView'),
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
    authApkDownload: document.getElementById('authApkDownload'),
    authApkTitle: document.getElementById('authApkTitle'),
    authApkMeta: document.getElementById('authApkMeta'),
    homeApkDownload: document.getElementById('homeApkDownload'),
    homeApkTitle: document.getElementById('homeApkTitle'),
    homeApkMeta: document.getElementById('homeApkMeta'),
    meAvatar: document.getElementById('meAvatar'),
    meUsername: document.getElementById('meUsername'),
    settingsAccountName: document.getElementById('settingsAccountName'),
    wsStatus: document.getElementById('wsStatus'),
    installBtn: document.getElementById('installBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    bentoAccountLabel: document.getElementById('bentoAccountLabel'),
    bgPermBanner: document.getElementById('bgPermBanner'),
    permTitle: document.getElementById('permTitle'),
    permDesc: document.getElementById('permDesc'),
    grantBgPermBtn: document.getElementById('grantBgPermBtn'),
    callNoticeBanner: document.getElementById('callNoticeBanner'),
    callNoticeText: document.getElementById('callNoticeText'),
    dismissNoticeBtn: document.getElementById('dismissNoticeBtn'),
    historyTabPanel: document.getElementById('historyTabPanel'),
    friendsTabPanel: document.getElementById('friendsTabPanel'),
    tabHistoryBtn: document.getElementById('tabHistoryBtn'),
    tabFriendsBtn: document.getElementById('tabFriendsBtn'),
    navHistoryLabel: document.getElementById('navHistoryLabel'),
    navFriendsLabel: document.getElementById('navFriendsLabel'),
    historyLargeTitle: document.getElementById('historyLargeTitle'),
    friendsLargeTitle: document.getElementById('friendsLargeTitle'),
    histFilterAll: document.getElementById('histFilterAll'),
    histFilterMissed: document.getElementById('histFilterMissed'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    historySearchInput: document.getElementById('historySearchInput'),
    historyList: document.getElementById('historyList'),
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
    bentoThemeLabel: document.getElementById('bentoThemeLabel'),
    themeBtnDark: document.getElementById('themeBtnDark'),
    themeBtnLight: document.getElementById('themeBtnLight'),
    themeBtnSystem: document.getElementById('themeBtnSystem'),
    bentoLangLabel: document.getElementById('bentoLangLabel'),
    ringtoneSectionTitle: document.getElementById('ringtoneSectionTitle'),
    ringtoneList: document.getElementById('ringtoneList'),
    customRingtoneInput: document.getElementById('customRingtoneInput'),
    customRingtoneBtnLabel: document.getElementById('customRingtoneBtnLabel'),
    customRingtoneInfo: document.getElementById('customRingtoneInfo'),
    myTuneSectionTitle: document.getElementById('myTuneSectionTitle'),
    myTuneHint: document.getElementById('myTuneHint'),
    myTuneStatusCard: document.getElementById('myTuneStatusCard'),
    myTuneInput: document.getElementById('myTuneInput'),
    myTuneBtnLabel: document.getElementById('myTuneBtnLabel'),
    myTuneTrimmerModal: document.getElementById('myTuneTrimmerModal'),
    closeMyTuneTrimmerBtn: document.getElementById('closeMyTuneTrimmerBtn'),
    confirmMyTuneTrimBtn: document.getElementById('confirmMyTuneTrimBtn'),
    trimSongTitle: document.getElementById('trimSongTitle'),
    trimWindowText: document.getElementById('trimWindowText'),
    trimDragHint: document.getElementById('trimDragHint'),
    trimWaveStage: document.getElementById('trimWaveStage'),
    trimWaveTrack: document.getElementById('trimWaveTrack'),
    trimSelectorBox: document.getElementById('trimSelectorBox'),
    trimPlayProgress: document.getElementById('trimPlayProgress'),
    trimStartLabel: document.getElementById('trimStartLabel'),
    trimStartRange: document.getElementById('trimStartRange'),
    trimEndLabel: document.getElementById('trimEndLabel'),
    trimPlayToggleBtn: document.getElementById('trimPlayToggleBtn'),
    trimTotalLabel: document.getElementById('trimTotalLabel'),
    settingsPermBlock: document.getElementById('settingsPermBlock'),
    settingsPermTitle: document.getElementById('settingsPermTitle'),
    settingsBgPermBtn: document.getElementById('settingsBgPermBtn'),
    settingsApkBlock: document.getElementById('settingsApkBlock'),
    settingsApkLabel: document.getElementById('settingsApkLabel'),
    aboutSectionTitle: document.getElementById('aboutSectionTitle'),
    aboutCreatedLabel: document.getElementById('aboutCreatedLabel'),
    aboutPublishedLabel: document.getElementById('aboutPublishedLabel'),
    aboutUpdatedLabel: document.getElementById('aboutUpdatedLabel'),
    aboutVersionLabel: document.getElementById('aboutVersionLabel'),
    nicknameModal: document.getElementById('nicknameModal'),
    nicknameModalTitle: document.getElementById('nicknameModalTitle'),
    closeNicknameBtn: document.getElementById('closeNicknameBtn'),
    nicknameForm: document.getElementById('nicknameForm'),
    nicknameHint: document.getElementById('nicknameHint'),
    nicknameInput: document.getElementById('nicknameInput'),
    clearNicknameBtn: document.getElementById('clearNicknameBtn'),
    saveNicknameBtn: document.getElementById('saveNicknameBtn'),
    addToCallModal: document.getElementById('addToCallModal'),
    addToCallTitle: document.getElementById('addToCallTitle'),
    addToCallLimit: document.getElementById('addToCallLimit'),
    closeAddToCallBtn: document.getElementById('closeAddToCallBtn'),
    addToCallSearchInput: document.getElementById('addToCallSearchInput'),
    addToCallSearchClear: document.getElementById('addToCallSearchClear'),
    addToCallList: document.getElementById('addToCallList'),
    incomingCallOverlay: document.getElementById('incomingCallOverlay'),
    incomingAvatar: document.getElementById('incomingAvatar'),
    incomingCallLabel: document.getElementById('incomingCallLabel'),
    incomingCallerName: document.getElementById('incomingCallerName'),
    incomingCallerSub: document.getElementById('incomingCallerSub'),
    incomingCountdown: document.getElementById('incomingCountdown'),
    lblDecline: document.getElementById('lblDecline'),
    lblAccept: document.getElementById('lblAccept'),
    acceptCallBtn: document.getElementById('acceptCallBtn'),
    declineCallBtn: document.getElementById('declineCallBtn'),
    activeCallOverlay: document.getElementById('activeCallOverlay'),
    remoteVideoGrid: document.getElementById('remoteVideoGrid'),
    voiceStage: document.getElementById('voiceStage'),
    audioParticipantsGrid: document.getElementById('audioParticipantsGrid'),
    audioStreamPool: document.getElementById('audioStreamPool'),
    localVideoWrap: document.getElementById('localVideoWrap'),
    localVideo: document.getElementById('localVideo'),
    localFreezeCanvas: document.getElementById('localFreezeCanvas'),
    peerHoldBanner: document.getElementById('peerHoldBanner'),
    peerHoldText: document.getElementById('peerHoldText'),
    activePeerAvatar: document.getElementById('activePeerAvatar'),
    activePeerName: document.getElementById('activePeerName'),
    activeCallState: document.getElementById('activeCallState'),
    callTimer: document.getElementById('callTimer'),
    hudPeerName: document.getElementById('hudPeerName'),
    hudStatus: document.getElementById('hudStatus'),
    hudTimer: document.getElementById('hudTimer'),
    confCountBadge: document.getElementById('confCountBadge'),
    recBadge: document.getElementById('recBadge'),
    recTimer: document.getElementById('recTimer'),
    callDock: document.getElementById('callDock'),
    toggleMicBtn: document.getElementById('toggleMicBtn'),
    micCtrlIcon: document.getElementById('micCtrlIcon'),
    lblMicCtrl: document.getElementById('lblMicCtrl'),
    toggleCamBtn: document.getElementById('toggleCamBtn'),
    camCtrlIcon: document.getElementById('camCtrlIcon'),
    lblCamCtrl: document.getElementById('lblCamCtrl'),
    flipCamBtn: document.getElementById('flipCamBtn'),
    lblFlipCtrl: document.getElementById('lblFlipCtrl'),
    toggleSpeakerBtn: document.getElementById('toggleSpeakerBtn'),
    speakerCtrlIcon: document.getElementById('speakerCtrlIcon'),
    lblSpeakerCtrl: document.getElementById('lblSpeakerCtrl'),
    toggleHoldBtn: document.getElementById('toggleHoldBtn'),
    lblHoldCtrl: document.getElementById('lblHoldCtrl'),
    addToCallBtn: document.getElementById('addToCallBtn'),
    lblAddCallCtrl: document.getElementById('lblAddCallCtrl'),
    recordCallBtn: document.getElementById('recordCallBtn'),
    recordCtrlIcon: document.getElementById('recordCtrlIcon'),
    lblRecordCtrl: document.getElementById('lblRecordCtrl'),
    hangupBtn: document.getElementById('hangupBtn'),
    lblEndCtrl: document.getElementById('lblEndCtrl'),
    chatOverlay: document.getElementById('chatOverlay'),
    chatBackBtn: document.getElementById('chatBackBtn'),
    chatPeerAvatar: document.getElementById('chatPeerAvatar'),
    chatPeerName: document.getElementById('chatPeerName'),
    chatPeerStatus: document.getElementById('chatPeerStatus'),
    chatCallAudioBtn: document.getElementById('chatCallAudioBtn'),
    chatCallVideoBtn: document.getElementById('chatCallVideoBtn'),
    chatMessagesList: document.getElementById('chatMessagesList'),
    chatTypingIndicator: document.getElementById('chatTypingIndicator'),
    chatComposerForm: document.getElementById('chatComposerForm'),
    chatFileInput: document.getElementById('chatFileInput'),
    chatTextInput: document.getElementById('chatTextInput'),
    chatSendBtn: document.getElementById('chatSendBtn'),
    updateAppModal: document.getElementById('updateAppModal'),
    updateModalTitle: document.getElementById('updateModalTitle'),
    updateModalDesc: document.getElementById('updateModalDesc'),
    updateDownloadNowBtn: document.getElementById('updateDownloadNowBtn'),
    updateDownloadLaterBtn: document.getElementById('updateDownloadLaterBtn')
  };

  let currentLang = localStorage.getItem(LANG_KEY) || 'hinglish';
  if (!I18N[currentLang]) currentLang = 'hinglish';
  let themePreference = localStorage.getItem(THEME_KEY) || 'system';
  let selectedRingtoneId = localStorage.getItem(RINGTONE_KEY) || FIXED_RINGTONES[0].id;
  let customRingtoneMeta = null;
  let myTuneMeta = null;

  let authMode = 'login';
  let token = localStorage.getItem(TOKEN_KEY) || '';
  let currentUser = null;
  try {
    const rawUser = localStorage.getItem(USER_KEY);
    if (rawUser) currentUser = JSON.parse(rawUser);
  } catch {}

  let nicknamesMap = {};
  try {
    nicknamesMap = JSON.parse(localStorage.getItem(NICKNAMES_KEY) || '{}') || {};
  } catch {
    nicknamesMap = {};
  }
  let editingNicknameFriend = null;

  let callHistory = [];
  function normalizeCallHistory(list) {
    if (!Array.isArray(list)) return [];
    const byUser = new Map();
    for (const item of list) {
      if (!item || item.peerId === undefined || item.peerId === null) continue;
      const key = String(item.peerId);
      const prev = byUser.get(key);
      if (!prev || (item.timestamp || 0) >= (prev.timestamp || 0)) {
        byUser.set(key, item);
      }
    }
    return [...byUser.values()].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)).slice(0, 100);
  }
  try {
    callHistory = normalizeCallHistory(JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]') || []);
  } catch {
    callHistory = [];
  }
  let activeBottomTab = 'history';
  let historyFilter = 'all';
  let expandedFriendId = null;
  let activeChatPeer = null; // { id, username }
  const unreadChatCounts = new Map();
  const chatPeersMap = new Map(); // peerId -> { pc, dc, ready, queue: [] }
  let activeTypingClearTimer = null;

  let friendsState = { friends: [], incoming: [], outgoing: [] };
  try {
    const cachedFriends = localStorage.getItem(FRIENDS_CACHE_KEY);
    if (cachedFriends) friendsState = JSON.parse(cachedFriends);
  } catch {}

  let ws = null;
  let wsReconnectTimer = null;
  let wsHeartbeatTimer = null;
  let wsPongTimeout = null;
  let wsConnState = 'connecting';
  let searchDebounce = null;
  let addToCallDebounce = null;
  let deferredInstallPrompt = null;
  let sharedIceServers = null;

  // Multi-peer Call State
  let localStream = null;
  let callState = null; // { callType, direction, roomId, isConference, primaryPeerId, primaryPeerUsername, peers: Map<id, PeerEntry> }
  let pendingOffer = null;
  let isAcceptingCall = false;
  const recentlyAcceptedFromIds = new Map();
  let autoAcceptFromUserId = null;
  let autoAcceptKeepInGame = false;
  let keepInGameActive = false;
  let autoAcceptExpireTimer = null;
  const earlyIceByPeer = new Map();
  let relayFallbackTimer = null;
  let relayActive = false;
  let relayStopFn = null;
  let relayPlayCtx = null;
  let relayPlayNextTime = 0;
  let micEnabled = true;
  let camEnabled = true;
  let speakerEnabled = false;
  let isOnHold = false;
  let facingMode = 'user';
  let callTimerInterval = null;
  let callStartedAt = 0;
  let outgoingRingTimer = null;
  let incomingRingCountdownTimer = null;
  let wakeLock = null;
  let toastTimeout = null;

  let ringAudioEl = null;
  let ringbackAudioEl = null;
  let ringbackBlobUrl = null;
  let ringbackCustomApplied = false;
  let trimSession = null;
  let previewAudioEl = null;
  let previewingId = null;
  let fallbackRingInterval = null;
  let vibrateInterval = null;
  let ringMuteStage = 'idle'; // 'idle' | 'ring_and_vibrate' | 'vibrate_only' | 'muted'
  let audioCtx = null;

  let isRecording = false;
  let recTimerInterval = null;
  let recStartedAt = 0;
  let recCleanupFn = null;

  function t(key, ...args) {
    const dict = I18N[currentLang] || I18N.hinglish;
    const val = dict[key] ?? I18N.en[key] ?? key;
    return typeof val === 'function' ? val(...args) : val;
  }

  function getDisplayName(userId, username) {
    const nick = nicknamesMap[String(userId)];
    return nick && nick.trim() ? nick.trim() : `@${username}`;
  }

  function getAvatarInitial(displayName) {
    const cleaned = String(displayName || '?').replace(/^@/, '').trim();
    const first = Array.from(cleaned)[0] || '?';
    return first.toUpperCase();
  }

  function saveNicknames() {
    localStorage.setItem(NICKNAMES_KEY, JSON.stringify(nicknamesMap));
    try {
      window.KBKSAndroid?.syncNicknames?.(JSON.stringify(nicknamesMap));
    } catch {}
  }

  function triggerHaptic(ms = 10) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch {}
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

  // --- Website APK Download & Android Update Reminder (#7) ---
  function normalizeVer(v) {
    return String(v || '').trim().replace(/^v/i, '');
  }

  async function loadApkDownloadCard() {
    try {
      const info = await api('/api/apk-info');
      if (!info || !info.available) return;

      if (window.KBKSAndroid) {
        const installed = normalizeVer(window.KBKSAndroid.getAppVersion?.() || '0.2');
        const latest = normalizeVer(info.version);
        if (installed && latest && installed !== latest) {
          els.updateModalTitle.textContent = t('updateTitle');
          els.updateModalDesc.textContent = t('updateDesc', info.version);
          els.updateDownloadNowBtn.textContent = t('updateDownloadNow');
          els.updateDownloadLaterBtn.textContent = t('updateLater');
          els.updateAppModal.classList.remove('hidden');
        }
        return;
      }

      const mb = (info.sizeBytes / (1024 * 1024)).toFixed(1);
      els.authApkMeta.textContent = `${info.version} • ${mb} MB • Android APK`;
      els.homeApkMeta.textContent = `Latest ${info.version} • ${mb} MB • Tap to Install`;
      els.settingsApkLabel.textContent = `⬇ Download KBKS-PK.apk (${info.version} • ${mb} MB)`;
      els.authApkDownload.classList.remove('hidden');
      els.homeApkDownload.classList.remove('hidden');
      els.settingsApkBlock.classList.remove('hidden');
    } catch {}
  }

  els.updateDownloadNowBtn.addEventListener('click', () => {
    const url = `${window.location.origin}/?autodownload=1`;
    if (window.KBKSAndroid?.openExternalUrl) {
      window.KBKSAndroid.openExternalUrl(url);
    } else {
      window.location.href = '/download/apk';
    }
    els.updateAppModal.classList.add('hidden');
  });

  els.updateDownloadLaterBtn.addEventListener('click', () => {
    els.updateAppModal.classList.add('hidden');
  });

  // --- Bottom Tabs (History Left, Friends Right) ---
  function switchBottomTab(tab) {
    activeBottomTab = tab === 'history' ? 'history' : 'friends';
    const isHist = activeBottomTab === 'history';
    els.historyTabPanel.classList.toggle('hidden', !isHist);
    els.friendsTabPanel.classList.toggle('hidden', isHist);
    els.tabHistoryBtn.classList.toggle('active', isHist);
    els.tabFriendsBtn.classList.toggle('active', !isHist);
    els.tabHistoryBtn.setAttribute('aria-selected', String(isHist));
    els.tabFriendsBtn.setAttribute('aria-selected', String(!isHist));
    if (isHist) renderCallHistory();
  }

  els.tabHistoryBtn.addEventListener('click', () => switchBottomTab('history'));
  els.tabFriendsBtn.addEventListener('click', () => switchBottomTab('friends'));

  // --- Call History Management (One Entry Per User, Latest First #5) ---
  function addCallHistoryEntry(entry) {
    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      peerId: entry.peerId,
      peerUsername: entry.peerUsername,
      callType: entry.callType || 'audio',
      direction: entry.direction || 'outgoing', // 'outgoing' | 'incoming' | 'missed'
      isConference: Boolean(entry.isConference),
      participantCount: entry.participantCount || 2,
      timestamp: Date.now(),
      durationSec: entry.durationSec || 0
    };
    callHistory = normalizeCallHistory([newEntry, ...callHistory]);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(callHistory));
    if (activeBottomTab === 'history') renderCallHistory();
  }

  function formatHistoryTime(ts) {
    const d = new Date(ts);
    const today = new Date();
    const isToday = d.toDateString() === today.toDateString();
    if (isToday) {
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }

  function renderCallHistory() {
    const q = els.historySearchInput.value.trim().toLowerCase();
    const filtered = callHistory.filter((item) => {
      if (historyFilter === 'missed' && item.direction !== 'missed') return false;
      if (!q) return true;
      const disp = getDisplayName(item.peerId, item.peerUsername).toLowerCase();
      return disp.includes(q) || item.peerUsername.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      els.historyList.innerHTML = `<div class="empty-state">${escapeHtml(t('histEmpty'))}</div>`;
      return;
    }

    els.historyList.innerHTML = filtered
      .map((item) => {
        const display = getDisplayName(item.peerId, item.peerUsername);
        const dirIcon =
          item.direction === 'missed' ? '↙' : item.direction === 'incoming' ? '↙' : '↗';
        const dirText =
          item.direction === 'missed'
            ? t('histMissedLabel')
            : item.direction === 'incoming'
            ? t('histIncoming')
            : t('histOutgoing');
        const groupText = item.isConference ? ` • ${t('histGroup')} (${item.participantCount})` : '';
        const durText = item.durationSec > 0 ? ` • ${formatDuration(item.durationSec)}` : '';
        return `
          <div class="user-row">
            <div class="user-left">
              <div class="avatar">${escapeHtml(getAvatarInitial(display))}</div>
              <div class="user-meta">
                <div class="user-title ${item.direction === 'missed' ? 'hist-missed' : ''}">${escapeHtml(display)}</div>
                <div class="hist-meta-line">
                  <span>${dirIcon} ${item.callType === 'video' ? '📹' : '📞'} ${escapeHtml(dirText)}${escapeHtml(groupText)}${escapeHtml(durText)}</span>
                  <span>• ${escapeHtml(formatHistoryTime(item.timestamp))}</span>
                </div>
              </div>
            </div>
            <div class="row-actions">
              <button class="ios-circle-btn pressable" data-call-id="${item.peerId}" data-call-name="${escapeHtml(item.peerUsername)}" data-call-type="${item.callType}" title="Call Back">
                <img class="theme-icon" style="width:18px;height:18px;" src="/assets/icons/${item.callType === 'video' ? 'video-call.png' : 'mic-on.png'}" alt="Call" />
              </button>
            </div>
          </div>`;
      })
      .join('');
  }

  document.getElementById('historyFilterSwitch').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hist-filter]');
    if (!btn) return;
    historyFilter = btn.dataset.histFilter;
    document.querySelectorAll('[data-hist-filter]').forEach((b) =>
      b.classList.toggle('active', b.dataset.histFilter === historyFilter)
    );
    renderCallHistory();
  });

  els.historySearchInput.addEventListener('input', renderCallHistory);
  els.clearHistoryBtn.addEventListener('click', () => {
    callHistory = [];
    localStorage.setItem(HISTORY_KEY, '[]');
    renderCallHistory();
  });

  // --- Android Permission UI ---
  function refreshAndroidPermissionUI() {
    if (!window.KBKSAndroid) return;
    els.settingsPermBlock.classList.remove('hidden');
    try {
      const needs = window.KBKSAndroid.needsBackgroundPermissions?.() === true;
      els.bgPermBanner.classList.toggle('hidden', !needs);
    } catch {
      els.bgPermBanner.classList.add('hidden');
    }
  }
  window.__kbksRefreshPermissions = refreshAndroidPermissionUI;
  els.grantBgPermBtn.addEventListener('click', () => window.KBKSAndroid?.requestBackgroundPermissions?.());
  els.settingsBgPermBtn.addEventListener('click', () => window.KBKSAndroid?.requestBackgroundPermissions?.());

  // --- Theme & Language ---
  const sysDarkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme(pref) {
    themePreference = ['dark', 'light', 'system'].includes(pref) ? pref : 'system';
    localStorage.setItem(THEME_KEY, themePreference);

    const resolvedDark =
      themePreference === 'dark' || (themePreference === 'system' && (!sysDarkQuery || sysDarkQuery.matches));
    document.documentElement.setAttribute('data-theme', resolvedDark ? 'dark' : 'light');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', resolvedDark ? '#000000' : '#f2f2f7');

    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeChoice === themePreference);
    });

    try {
      window.KBKSAndroid?.setTheme?.(resolvedDark);
    } catch {}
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
    if (e.target.closest('.pressable')) triggerHaptic(8);
  });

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

    els.navHistoryLabel.textContent = t('navHistory');
    els.navFriendsLabel.textContent = t('navFriends');
    els.historyLargeTitle.textContent = t('historyTitle');
    els.friendsLargeTitle.textContent = t('friendsTitle');
    els.histFilterAll.textContent = t('histAll');
    els.histFilterMissed.textContent = t('histMissed');
    els.clearHistoryBtn.textContent = t('histClear');
    els.historySearchInput.placeholder = t('histSearchPlaceholder');

    els.bentoAccountLabel.textContent = t('account');
    els.logoutBtn.textContent = t('logout');
    els.permTitle.textContent = t('permTitle');
    els.permDesc.textContent = t('permDesc');
    els.grantBgPermBtn.textContent = t('permBtn');

    els.searchInput.placeholder = t('searchPlaceholder');
    els.incomingTitle.textContent = t('incomingTitle');
    els.friendsTitle.textContent = t('friendsTitle');
    els.outgoingTitle.textContent = t('outgoingTitle');
    els.refreshBtn.textContent = t('refresh');

    els.settingsHeading.textContent = t('settingsTitle');
    els.bentoThemeLabel.textContent = t('theme');
    els.themeBtnDark.textContent = t('dark');
    els.themeBtnLight.textContent = t('light');
    els.themeBtnSystem.textContent = t('auto');
    els.bentoLangLabel.textContent = t('language');
    els.ringtoneSectionTitle.textContent = t('ringtoneSection');
    els.customRingtoneBtnLabel.textContent = t('uploadCustomRingtone');
    els.myTuneSectionTitle.textContent = t('myTuneSection');
    els.myTuneHint.textContent = t('myTuneHint');
    els.myTuneBtnLabel.textContent = t('uploadMyTune');
    els.trimDragHint.textContent = t('trimDragHint');
    els.chatTextInput.placeholder = t('chatPlaceholder');
    els.addToCallSearchInput.placeholder = t('addToCallSearchPlaceholder');
    els.settingsPermTitle.textContent = t('settingsPermTitle');
    els.settingsBgPermBtn.textContent = t('settingsPermBtn');
    els.aboutSectionTitle.textContent = t('aboutTitle');
    els.aboutCreatedLabel.textContent = t('createdBy');
    els.aboutPublishedLabel.textContent = t('publishedOn');
    els.aboutUpdatedLabel.textContent = t('latestUpdate');
    els.aboutVersionLabel.textContent = t('version');

    els.nicknameModalTitle.textContent = t('editNicknameTitle');
    els.nicknameHint.textContent = t('nicknameHint');
    els.nicknameInput.placeholder = t('nicknamePlaceholder');
    els.clearNicknameBtn.textContent = t('clearNickname');
    els.saveNicknameBtn.textContent = t('saveNickname');

    els.addToCallTitle.textContent = t('addToCallTitle');
    els.lblDecline.textContent = t('decline');
    els.lblAccept.textContent = t('accept');
    els.lblFlipCtrl.textContent = t('flip');
    els.lblAddCallCtrl.textContent = t('addCall');
    els.lblEndCtrl.textContent = t('end');
    els.peerHoldText.textContent = t('peerHoldMsg');

    setWsStatus(wsConnState);
    updateControlButtons();
    renderFriendsState();
    renderCallHistory();
    renderRingtoneList();
    renderMyTuneCard();
    if (els.searchInput.value.trim()) runSearch();
  }

  function setWsStatus(state) {
    wsConnState = state;
    els.wsStatus.className = `status-pill ${state}`;
    els.wsStatus.textContent =
      state === 'online' ? t('online') : state === 'offline' ? t('reconnecting') : t('connecting');
  }

  // --- Ringtone Storage + Native Sync ---
  function openRingtoneDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open('kbks_pk_ringtones', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('files');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || '').split(',')[1] || '');
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function syncRingtoneToAndroidNative(customBlob = null) {
    if (!window.KBKSAndroid?.setRingtoneConfig) return;
    try {
      let b64 = '';
      if (selectedRingtoneId === 'custom' && customBlob) b64 = await blobToBase64(customBlob);
      window.KBKSAndroid.setRingtoneConfig(selectedRingtoneId, b64);
    } catch {}
  }

  async function syncMyTuneToAndroidNative() {
    if (!window.KBKSAndroid?.setMyTuneConfig) return;
    try {
      window.KBKSAndroid.setMyTuneConfig(
        myTuneMeta?.relayBase64 || '',
        myTuneMeta?.mimeType || 'audio/mpeg'
      );
    } catch {}
  }

  async function prepareMyTuneClipForDevice(file) {
    // Prepare a compact <=45s audio clip (<= ~400 KB) so callers hear it instantly while stored ONLY on user device
    const cleanName = file.name.replace(/\.[^.]+$/, '') || 'MyTune';
    try {
      if (window.lamejs && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const decodeCtx = new Ctx();
        const arrayBuf = await file.arrayBuffer();
        const decoded = await decodeCtx.decodeAudioData(arrayBuf.slice(0));
        await decodeCtx.close().catch(() => {});

        const sampleRate = decoded.sampleRate || 44100;
        const maxSamples = Math.min(decoded.length, Math.floor(sampleRate * 45));
        const ch0 = decoded.getChannelData(0);
        const ch1 = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : null;
        const pcm = new Int16Array(maxSamples);
        for (let i = 0; i < maxSamples; i++) {
          const val = ch1 ? (ch0[i] + ch1[i]) * 0.5 : ch0[i];
          const clamped = Math.max(-1, Math.min(1, val));
          pcm[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
        }
        const encoder = new window.lamejs.Mp3Encoder(1, sampleRate, 64);
        const chunks = [];
        for (let i = 0; i < pcm.length; i += 1152) {
          const buf = encoder.encodeBuffer(pcm.subarray(i, i + 1152));
          if (buf.length > 0) chunks.push(buf);
        }
        const end = encoder.flush();
        if (end.length > 0) chunks.push(end);
        const mp3Blob = new Blob(chunks, { type: 'audio/mpeg' });
        const b64 = await blobToBase64(mp3Blob);
        if (b64 && b64.length <= 1700000) {
          return { name: cleanName, mimeType: 'audio/mpeg', relayBase64: b64, blob: mp3Blob };
        }
      }
    } catch {}

    if (file.size <= 1250000) {
      const b64 = await blobToBase64(file);
      return { name: cleanName, mimeType: file.type || 'audio/mpeg', relayBase64: b64, blob: file };
    }
    throw new Error(t('myTuneTooLarge'));
  }

  async function saveMyTuneToDevice(record, rawRecord = undefined) {
    const db = await openRingtoneDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('files', 'readwrite');
      const store = tx.objectStore('files');
      if (record) store.put(record, 'mytune');
      else {
        store.delete('mytune');
        store.delete('mytune_raw');
      }
      if (rawRecord) store.put(rawRecord, 'mytune_raw');
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }

  async function loadMyTuneRawFromDevice() {
    const db = await openRingtoneDb();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction('files', 'readonly');
      const req = tx.objectStore('files').get('mytune_raw');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return record;
  }

  async function loadMyTuneFromDevice() {
    try {
      const db = await openRingtoneDb();
      const record = await new Promise((resolve, reject) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').get('mytune');
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      db.close();
      if (myTuneMeta?.blobUrl) URL.revokeObjectURL(myTuneMeta.blobUrl);
      if (record && record.blob && record.relayBase64) {
        myTuneMeta = {
          name: record.name,
          mimeType: record.mimeType || 'audio/mpeg',
          relayBase64: record.relayBase64,
          startSec: Number(record.startSec) || 0,
          clipDuration: Number(record.clipDuration) || 0,
          totalDuration: Number(record.totalDuration) || 0,
          blobUrl: URL.createObjectURL(record.blob)
        };
      } else {
        myTuneMeta = null;
      }
      await syncMyTuneToAndroidNative();
    } catch {}
  }

  function renderMyTuneCard() {
    if (!els.myTuneStatusCard) return;
    if (!myTuneMeta) {
      els.myTuneStatusCard.innerHTML = `
        <div class="mytune-row">
          <div class="mytune-name-wrap">
            <span class="mytune-sub">${escapeHtml(t('noMyTuneSet'))}</span>
          </div>
        </div>`;
      return;
    }
    const isPlaying = previewingId === 'mytune';
    const hasWindow = myTuneMeta.totalDuration > 0 && myTuneMeta.clipDuration > 0;
    const rangeTxt = hasWindow
      ? `${formatDuration(Math.round(myTuneMeta.startSec))}–${formatDuration(Math.round(myTuneMeta.startSec + myTuneMeta.clipDuration))} • ${t('myTuneActive')}`
      : t('myTuneActive');
    els.myTuneStatusCard.innerHTML = `
      <div class="mytune-row">
        <div class="mytune-name-wrap">
          <span class="mytune-name">🎵 ${escapeHtml(myTuneMeta.name)}</span>
          <span class="mytune-sub">${escapeHtml(rangeTxt)}</span>
        </div>
        <div class="mytune-actions">
          <button type="button" class="mytune-adjust-btn pressable" data-adjust-mytune="1" title="${escapeHtml(t('adjustBtn'))}">
            <img class="mytune-adjust-img" src="/assets/icons/song-adjust.png" alt="Adjust" />
          </button>
          <button type="button" class="ring-preview-btn pressable" data-preview-mytune="1">
            ${isPlaying ? t('stop') : t('preview')}
          </button>
          <button type="button" class="pill-danger-btn pressable" data-remove-mytune="1">
            ${escapeHtml(t('removeBtn'))}
          </button>
        </div>
      </div>`;
  }

  // --- MyTunes Instagram-Style Trimmer ---
  async function encodeMyTuneSlice(decoded, startSec, clipDuration, cleanName) {
    const sampleRate = decoded.sampleRate || 44100;
    const startSample = Math.max(0, Math.floor(startSec * sampleRate));
    const maxLen = Math.min(decoded.length - startSample, Math.floor(clipDuration * sampleRate));
    const ch0 = decoded.getChannelData(0);
    const ch1 = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : null;
    const pcm = new Int16Array(Math.max(0, maxLen));
    for (let i = 0; i < pcm.length; i++) {
      const idx = startSample + i;
      const val = ch1 ? (ch0[idx] + ch1[idx]) * 0.5 : ch0[idx];
      const clamped = Math.max(-1, Math.min(1, val));
      pcm[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    }
    const encoder = new window.lamejs.Mp3Encoder(1, sampleRate, 64);
    const chunks = [];
    for (let i = 0; i < pcm.length; i += 1152) {
      const buf = encoder.encodeBuffer(pcm.subarray(i, i + 1152));
      if (buf.length > 0) chunks.push(buf);
    }
    const end = encoder.flush();
    if (end.length > 0) chunks.push(end);
    const mp3Blob = new Blob(chunks, { type: 'audio/mpeg' });
    const b64 = await blobToBase64(mp3Blob);
    if (!b64 || b64.length > 1700000) throw new Error(t('myTuneTooLarge'));
    return {
      name: cleanName,
      mimeType: 'audio/mpeg',
      relayBase64: b64,
      blob: mp3Blob,
      startSec,
      clipDuration,
      totalDuration: decoded.duration
    };
  }

  function closeMyTuneTrimmer() {
    if (trimSession) {
      cancelAnimationFrame(trimSession.rafId);
      if (trimSession.previewEl) {
        trimSession.previewEl.pause();
        trimSession.previewEl.src = '';
      }
      if (trimSession.blobUrl) URL.revokeObjectURL(trimSession.blobUrl);
      trimSession = null;
    }
    els.myTuneTrimmerModal.classList.add('hidden');
  }

  function updateTrimmerGeometryAndLabels() {
    if (!trimSession) return;
    const { startSec, clipDuration, totalDuration, barEls, boxLeft, boxW, pixelsPerSec } = trimSession;
    const endSec = Math.min(totalDuration, startSec + clipDuration);

    els.trimWindowText.textContent = `${formatDuration(Math.round(startSec))} – ${formatDuration(Math.round(endSec))} • ${Math.round(endSec - startSec)}s`;
    els.trimStartLabel.textContent = formatDuration(Math.round(startSec));
    els.trimEndLabel.textContent = formatDuration(Math.round(endSec));
    els.trimTotalLabel.textContent = formatDuration(Math.round(totalDuration));
    els.trimStartRange.value = String(startSec);

    const offsetPx = boxLeft - startSec * pixelsPerSec;
    els.trimWaveTrack.style.transform = `translate3d(${offsetPx.toFixed(1)}px, 0, 0)`;

    const totalBars = barEls.length;
    barEls.forEach((bar, i) => {
      const barTime = (i / Math.max(1, totalBars - 1)) * totalDuration;
      const inWin = barTime >= startSec - 0.3 && barTime <= endSec + 0.3;
      bar.classList.toggle('in-window', inWin);
    });
  }

  function syncTrimmerPlaybackTick() {
    if (!trimSession || !trimSession.previewEl || trimSession.previewEl.paused) return;
    const { startSec, clipDuration, totalDuration, previewEl, barEls } = trimSession;
    const endSec = Math.min(totalDuration, startSec + clipDuration);
    if (previewEl.currentTime >= endSec || previewEl.currentTime < startSec - 0.25) {
      previewEl.currentTime = startSec;
    }
    const pct = Math.max(0, Math.min(100, ((previewEl.currentTime - startSec) / Math.max(0.5, endSec - startSec)) * 100));
    els.trimPlayProgress.style.width = `${pct.toFixed(1)}%`;

    const totalBars = barEls.length;
    barEls.forEach((bar, i) => {
      const barTime = (i / Math.max(1, totalBars - 1)) * totalDuration;
      bar.classList.toggle('played', barTime >= startSec && barTime <= previewEl.currentTime);
    });
    trimSession.rafId = requestAnimationFrame(syncTrimmerPlaybackTick);
  }

  function startTrimmerPreviewFromStart() {
    if (!trimSession || !trimSession.previewEl) return;
    try {
      trimSession.previewEl.currentTime = trimSession.startSec;
      trimSession.previewEl.play().then(() => {
        els.trimPlayToggleBtn.textContent = t('trimPause');
        cancelAnimationFrame(trimSession.rafId);
        trimSession.rafId = requestAnimationFrame(syncTrimmerPlaybackTick);
      }).catch(() => {});
    } catch {}
  }

  function layoutTrimmerStage() {
    if (!trimSession) return;
    const stageW = els.trimWaveStage.clientWidth || 320;
    const ratio = trimSession.totalDuration > 0 ? Math.min(1, trimSession.clipDuration / trimSession.totalDuration) : 1;
    const boxW = Math.max(108, Math.min(Math.round(stageW * 0.56), Math.round(stageW * ratio * 1.8) || Math.round(stageW * 0.56)));
    const boxLeft = Math.round((stageW - boxW) / 2);
    const pixelsPerSec = boxW / Math.max(1, trimSession.clipDuration);

    els.trimSelectorBox.style.left = `${boxLeft}px`;
    els.trimSelectorBox.style.width = `${boxW}px`;

    const barCount = trimSession.amplitudes.length;
    const trackContentW = Math.max(boxW, Math.round(trimSession.totalDuration * pixelsPerSec));
    const stepPx = trackContentW / Math.max(1, barCount);
    const gapPx = Math.max(2, stepPx - 4);
    els.trimWaveTrack.style.padding = '0';
    els.trimWaveTrack.style.gap = `${gapPx.toFixed(2)}px`;
    els.trimWaveTrack.querySelectorAll('.trim-bar').forEach((el) => {
      el.style.width = `${Math.max(3, stepPx - gapPx).toFixed(2)}px`;
    });

    trimSession.boxW = boxW;
    trimSession.boxLeft = boxLeft;
    trimSession.pixelsPerSec = pixelsPerSec;
    updateTrimmerGeometryAndLabels();
  }

  async function openMyTuneTrimmer(blob, rawName, initialStart = 0) {
    stopPreviewRingtone();
    closeMyTuneTrimmer();
    const cleanName = String(rawName || 'MyTune').replace(/\.[^.]+$/, '') || 'MyTune';

    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx || !window.lamejs) {
      throw new Error('NO_TRIMMABLE_CODEC');
    }

    const decodeCtx = new Ctx();
    let decoded;
    try {
      const arrayBuf = await blob.arrayBuffer();
      decoded = await decodeCtx.decodeAudioData(arrayBuf.slice(0));
    } finally {
      await decodeCtx.close().catch(() => {});
    }

    const totalDuration = decoded.duration || 0;
    if (totalDuration <= 0.2) throw new Error('NO_TRIMMABLE_CODEC');
    const clipDuration = Math.min(45, totalDuration);
    const maxStart = Math.max(0, totalDuration - clipDuration);
    const startSec = Math.max(0, Math.min(maxStart, initialStart));

    // Compute normalized waveform amplitudes across the whole track
    const barCount = Math.max(48, Math.min(220, Math.round(totalDuration * 1.15)));
    const ch = decoded.getChannelData(0);
    const blockSize = Math.max(1, Math.floor(ch.length / barCount));
    const amplitudes = [];
    let globalMax = 0.01;
    for (let i = 0; i < barCount; i++) {
      let peak = 0;
      const start = i * blockSize;
      const end = Math.min(ch.length, start + blockSize);
      for (let j = start; j < end; j += Math.max(1, Math.floor((end - start) / 40))) {
        const v = Math.abs(ch[j]);
        if (v > peak) peak = v;
      }
      if (peak > globalMax) globalMax = peak;
      amplitudes.push(peak);
    }

    els.trimWaveTrack.innerHTML = amplitudes
      .map((amp) => {
        const hPct = Math.round(18 + (amp / globalMax) * 70);
        return `<span class="trim-bar" style="height:${hPct}%"></span>`;
      })
      .join('');

    const blobUrl = URL.createObjectURL(blob);
    const previewEl = new Audio(blobUrl);

    els.trimSongTitle.textContent = cleanName;
    els.trimStartRange.min = '0';
    els.trimStartRange.max = String(maxStart.toFixed(1));
    els.trimStartRange.step = '0.5';
    els.trimStartRange.disabled = maxStart <= 0.2;
    els.trimPlayProgress.style.width = '0%';
    els.trimPlayToggleBtn.textContent = t('trimPlay');

    trimSession = {
      name: cleanName,
      rawBlob: blob,
      blobUrl,
      decoded,
      totalDuration,
      clipDuration,
      maxStart,
      startSec,
      amplitudes,
      barEls: [...els.trimWaveTrack.querySelectorAll('.trim-bar')],
      boxW: 160,
      boxLeft: 60,
      pixelsPerSec: 4,
      previewEl,
      rafId: 0
    };

    els.myTuneTrimmerModal.classList.remove('hidden');
    requestAnimationFrame(() => {
      layoutTrimmerStage();
      startTrimmerPreviewFromStart();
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
        customRingtoneMeta = {
          name: record.name.replace(/\.[^.]+$/, ''),
          blob: record.blob,
          blobUrl: URL.createObjectURL(record.blob)
        };
      }
      await syncRingtoneToAndroidNative(customRingtoneMeta?.blob || null);
    } catch {}
  }

  function getActiveRingtone() {
    if (selectedRingtoneId === 'custom' && customRingtoneMeta) {
      return { id: 'custom', name: customRingtoneMeta.name, url: customRingtoneMeta.blobUrl };
    }
    return FIXED_RINGTONES.find((r) => r.id === selectedRingtoneId) || FIXED_RINGTONES[0];
  }

  function renderRingtoneList() {
    const items = [...FIXED_RINGTONES];
    if (customRingtoneMeta) items.push({ id: 'custom', name: customRingtoneMeta.name, url: customRingtoneMeta.blobUrl });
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
            <button type="button" class="ring-preview-btn pressable" data-preview-ring="${escapeHtml(r.id)}">
              ${isPlaying ? t('stop') : t('preview')}
            </button>
          </div>`;
      })
      .join('');

    if (customRingtoneMeta) {
      els.customRingtoneInfo.textContent = t('customRingActive', customRingtoneMeta.name);
      els.customRingtoneInfo.classList.remove('hidden');
    } else {
      els.customRingtoneInfo.classList.add('hidden');
    }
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
      await syncRingtoneToAndroidNative(file);
      renderRingtoneList();
      showToast(t('customRingSaved', customRingtoneMeta.name));
    } catch {
      showToast('Ringtone save error');
    }
    e.target.value = '';
  });

  els.myTuneInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    showToast(t('myTunePreparing'), 1800);
    try {
      await openMyTuneTrimmer(file, file.name, 0);
    } catch {
      try {
        const prepared = await prepareMyTuneClipForDevice(file);
        await saveMyTuneToDevice(prepared, { name: prepared.name, blob: file });
        await loadMyTuneFromDevice();
        renderMyTuneCard();
        showToast(t('myTuneSaved', prepared.name));
      } catch (err) {
        showToast(err?.message || t('myTuneTooLarge'));
      }
    }
  });

  // Trimmer drag, range slider, play/pause, close, and ✔ confirm
  let trimDragging = false;
  let trimDragStartX = 0;
  let trimDragStartSec = 0;

  els.trimWaveStage.addEventListener('pointerdown', (e) => {
    if (!trimSession) return;
    trimDragging = true;
    trimDragStartX = e.clientX;
    trimDragStartSec = trimSession.startSec;
    els.trimWaveStage.setPointerCapture?.(e.pointerId);
  });

  els.trimWaveStage.addEventListener('pointermove', (e) => {
    if (!trimDragging || !trimSession) return;
    const dx = e.clientX - trimDragStartX;
    const nextSec = Math.max(
      0,
      Math.min(trimSession.maxStart, trimDragStartSec - dx / Math.max(1, trimSession.pixelsPerSec))
    );
    trimSession.startSec = Math.round(nextSec * 2) / 2;
    updateTrimmerGeometryAndLabels();
  });

  const endTrimDrag = () => {
    if (!trimDragging) return;
    trimDragging = false;
    startTrimmerPreviewFromStart();
  };
  els.trimWaveStage.addEventListener('pointerup', endTrimDrag);
  els.trimWaveStage.addEventListener('pointercancel', endTrimDrag);

  els.trimStartRange.addEventListener('input', () => {
    if (!trimSession) return;
    trimSession.startSec = Number(els.trimStartRange.value) || 0;
    updateTrimmerGeometryAndLabels();
  });
  els.trimStartRange.addEventListener('change', () => {
    startTrimmerPreviewFromStart();
  });

  els.trimPlayToggleBtn.addEventListener('click', () => {
    if (!trimSession || !trimSession.previewEl) return;
    if (trimSession.previewEl.paused) {
      startTrimmerPreviewFromStart();
    } else {
      trimSession.previewEl.pause();
      cancelAnimationFrame(trimSession.rafId);
      els.trimPlayToggleBtn.textContent = t('trimPlay');
    }
  });

  els.closeMyTuneTrimmerBtn.addEventListener('click', closeMyTuneTrimmer);
  els.myTuneTrimmerModal.addEventListener('click', (e) => {
    if (e.target === els.myTuneTrimmerModal) closeMyTuneTrimmer();
  });

  els.confirmMyTuneTrimBtn.addEventListener('click', async () => {
    if (!trimSession) return;
    const s = trimSession;
    els.confirmMyTuneTrimBtn.disabled = true;
    showToast(t('myTunePreparing'), 1800);
    try {
      const prepared = await encodeMyTuneSlice(s.decoded, s.startSec, s.clipDuration, s.name);
      await saveMyTuneToDevice(prepared, { name: s.name, blob: s.rawBlob });
      closeMyTuneTrimmer();
      await loadMyTuneFromDevice();
      renderMyTuneCard();
      showToast(t('myTuneSaved', prepared.name));
    } catch (err) {
      showToast(err?.message || t('myTuneTooLarge'));
    } finally {
      els.confirmMyTuneTrimBtn.disabled = false;
    }
  });

  els.openSettingsBtn.addEventListener('click', () => {
    renderRingtoneList();
    renderMyTuneCard();
    refreshAndroidPermissionUI();
    els.settingsModal.classList.remove('hidden');
  });
  els.closeSettingsBtn.addEventListener('click', () => {
    stopPreviewRingtone();
    renderRingtoneList();
    renderMyTuneCard();
    els.settingsModal.classList.add('hidden');
  });
  els.settingsModal.addEventListener('click', (e) => {
    if (e.target === els.settingsModal) {
      stopPreviewRingtone();
      renderRingtoneList();
      renderMyTuneCard();
      els.settingsModal.classList.add('hidden');
    }
  });

  els.closeNicknameBtn.addEventListener('click', () => {
    editingNicknameFriend = null;
    els.nicknameModal.classList.add('hidden');
  });
  els.nicknameModal.addEventListener('click', (e) => {
    if (e.target === els.nicknameModal) {
      editingNicknameFriend = null;
      els.nicknameModal.classList.add('hidden');
    }
  });
  els.clearNicknameBtn.addEventListener('click', () => {
    if (!editingNicknameFriend) return;
    delete nicknamesMap[String(editingNicknameFriend.id)];
    saveNicknames();
    els.nicknameModal.classList.add('hidden');
    editingNicknameFriend = null;
    renderFriendsState();
    renderCallHistory();
    showToast(t('nicknameReset'));
  });
  els.nicknameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!editingNicknameFriend) return;
    const val = els.nicknameInput.value.trim();
    if (val) nicknamesMap[String(editingNicknameFriend.id)] = val;
    else delete nicknamesMap[String(editingNicknameFriend.id)];
    saveNicknames();
    els.nicknameModal.classList.add('hidden');
    editingNicknameFriend = null;
    renderFriendsState();
    renderCallHistory();
    showToast(val ? t('nicknameSaved') : t('nicknameReset'));
  });

  els.dismissNoticeBtn.addEventListener('click', () => els.callNoticeBanner.classList.add('hidden'));

  // --- Ringtone Playback ---
  function ensureAudioContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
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
    } catch {}
  }

  function startRingtone() {
    stopRingtone();
    const isSilentMode = window.KBKSAndroid?.getRingerMode?.() === 'silent';
    try {
      window.KBKSAndroid?.setIncomingRingingState?.(true);
    } catch {}

    if (!isSilentMode) {
      const ring = getActiveRingtone();
      ringAudioEl = new Audio(ring.url);
      ringAudioEl.loop = true;
      ringAudioEl.play().catch(() => {
        playFallbackChimeOnce();
        fallbackRingInterval = setInterval(playFallbackChimeOnce, 2100);
      });
      ringMuteStage = 'ring_and_vibrate';
    } else {
      ringMuteStage = 'vibrate_only';
    }

    if (navigator.vibrate) {
      navigator.vibrate([450, 300, 450]);
      vibrateInterval = setInterval(() => navigator.vibrate([450, 300, 450]), 2200);
    }
  }

  function stopRingtoneAudioOnly() {
    if (ringAudioEl) {
      ringAudioEl.pause();
      ringAudioEl.currentTime = 0;
      ringAudioEl = null;
    }
    if (fallbackRingInterval) {
      clearInterval(fallbackRingInterval);
      fallbackRingInterval = null;
    }
  }

  function stopVibrationOnly() {
    if (vibrateInterval) {
      clearInterval(vibrateInterval);
      vibrateInterval = null;
    }
    if (navigator.vibrate) navigator.vibrate(0);
  }

  function stopRingtone() {
    stopRingtoneAudioOnly();
    stopVibrationOnly();
    ringMuteStage = 'idle';
    try {
      window.KBKSAndroid?.setIncomingRingingState?.(false);
    } catch {}
  }

  window.__kbksOnVolumeKeyMute = () => {
    if (ringMuteStage === 'ring_and_vibrate') {
      stopRingtoneAudioOnly();
      ringMuteStage = 'vibrate_only';
    } else if (ringMuteStage === 'vibrate_only') {
      stopVibrationOnly();
      ringMuteStage = 'muted';
      try {
        window.KBKSAndroid?.setIncomingRingingState?.(false);
      } catch {}
    }
  };

  function startOutgoingRingback(url = RINGBACK_URL, isCustomMyTune = false) {
    if (isCustomMyTune && ringbackCustomApplied) return;
    if (isCustomMyTune) ringbackCustomApplied = true;
    else ringbackCustomApplied = false;

    if (ringbackAudioEl) {
      ringbackAudioEl.pause();
      ringbackAudioEl.currentTime = 0;
      ringbackAudioEl = null;
    }
    ringbackAudioEl = new Audio(url);
    ringbackAudioEl.loop = true;
    ringbackAudioEl.play().catch(() => {});
  }

  function stopOutgoingRingback() {
    if (ringbackAudioEl) {
      ringbackAudioEl.pause();
      ringbackAudioEl.currentTime = 0;
      ringbackAudioEl = null;
    }
    if (ringbackBlobUrl) {
      URL.revokeObjectURL(ringbackBlobUrl);
      ringbackBlobUrl = null;
    }
    ringbackCustomApplied = false;
  }

  // --- PWA Install ---
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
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
    if (currentUser) {
      els.meUsername.textContent = `@${currentUser.username}`;
      els.settingsAccountName.textContent = `@${currentUser.username}`;
      els.meAvatar.textContent = getAvatarInitial(currentUser.username);
      try {
        window.KBKSAndroid?.onLoggedIn?.(currentUser.username, token);
        window.KBKSAndroid?.syncNicknames?.(JSON.stringify(nicknamesMap));
      } catch {}
    }
    refreshAndroidPermissionUI();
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
    localStorage.removeItem(FRIENDS_CACHE_KEY);
    if (ws) {
      ws.close();
      ws = null;
    }
    clearTimeout(wsReconnectTimer);
    cleanupCallUI();
    try {
      window.KBKSAndroid?.onLoggedOut?.();
    } catch {}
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
    els.settingsModal.classList.add('hidden');
    clearSession();
    showToast(t('loggedOut'));
  });

  // --- Friends & Smooth Accordion Contact Cards (#3) ---
  async function loadFriends() {
    if (!token) return;
    try {
      friendsState = await api('/api/friends');
      localStorage.setItem(FRIENDS_CACHE_KEY, JSON.stringify(friendsState));
      renderFriendsState();
    } catch (err) {
      if (err.status === 401) clearSession();
    }
  }

  function toggleExpandedFriend(friendId) {
    const prevId = expandedFriendId;
    const nextId = prevId === friendId ? null : friendId;
    expandedFriendId = nextId;

    if (prevId !== null) {
      const prevEl = els.friendsList.querySelector(`[data-friend-card="${prevId}"]`);
      if (prevEl) {
        prevEl.classList.remove('expanded');
        prevEl.querySelector('.friend-main-row')?.setAttribute('aria-expanded', 'false');
      }
    }
    if (nextId !== null) {
      const nextEl = els.friendsList.querySelector(`[data-friend-card="${nextId}"]`);
      if (nextEl) {
        nextEl.classList.add('expanded');
        nextEl.querySelector('.friend-main-row')?.setAttribute('aria-expanded', 'true');
      }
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
            <div class="avatar">${escapeHtml(getAvatarInitial(req.username))}</div>
            <div class="user-meta">
              <div class="user-title">@${escapeHtml(req.username)}</div>
              <div class="user-state">${escapeHtml(t('reqReceivedHint'))}</div>
            </div>
          </div>
          <div class="row-actions">
            <button class="btn-sm accept pressable" data-respond="${req.requestId}" data-action="accept">${escapeHtml(t('accept'))}</button>
            <button class="btn-sm reject pressable" data-respond="${req.requestId}" data-action="reject">${escapeHtml(t('decline'))}</button>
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
          const hasNick = Boolean(nicknamesMap[String(f.id)]?.trim());
          const display = hasNick ? nicknamesMap[String(f.id)].trim() : f.username;
          const stateClass = f.busy ? 'busy' : f.online ? 'online' : '';
          const stateLabel = f.busy ? t('onCall') : f.online ? t('online') : t('offline');
          const isExp = expandedFriendId === f.id;
          return `
            <div class="friend-card ${isExp ? 'expanded' : ''}" data-friend-card="${f.id}">
              <div class="friend-main-row" data-toggle-friend="${f.id}" role="button" tabindex="0" aria-expanded="${isExp}">
                <div class="user-left">
                  <div class="avatar">
                    ${escapeHtml(getAvatarInitial(display))}
                    <span class="avatar-dot ${stateClass}"></span>
                  </div>
                  <div class="user-meta">
                    <div class="user-title-row">
                      <span class="user-title">${escapeHtml(display)}</span>
                      <button class="edit-nick-btn pressable" type="button" data-edit-nick-id="${f.id}" data-edit-nick-user="${escapeHtml(f.username)}" title="Rename"><img class="theme-icon edit-nick-icon" src="/assets/icons/edit-nickname.png" alt="Rename" /></button>
                      ${unreadChatCounts.get(f.id) ? `<span class="unread-pill">${unreadChatCounts.get(f.id)}</span>` : ''}
                    </div>
                    <div class="user-sub-handle">@${escapeHtml(f.username)} • <span class="user-state ${stateClass}">${escapeHtml(stateLabel)}</span></div>
                  </div>
                </div>
                <div class="row-actions">
                  <button class="call-btn remove pressable" data-unfriend-id="${f.id}" data-unfriend-name="${escapeHtml(display)}" title="Remove">✕</button>
                  <span class="chevron-icon" aria-hidden="true">›</span>
                </div>
              </div>
              <div class="friend-expand-wrap">
                <div class="friend-expand-inner">
                  <div class="friend-call-actions">
                    <button class="big-call-action voice pressable" type="button" data-call-id="${f.id}" data-call-name="${escapeHtml(f.username)}" data-call-type="audio">
                      <img class="theme-icon" src="/assets/icons/mic-on.png" alt="Voice" />
                      <span>${escapeHtml(t('voiceCallBtn'))}</span>
                    </button>
                    <button class="big-call-action video pressable" type="button" data-call-id="${f.id}" data-call-name="${escapeHtml(f.username)}" data-call-type="video">
                      <img class="theme-icon" src="/assets/icons/video-call.png" alt="Video" />
                      <span>${escapeHtml(t('videoCallBtn'))}</span>
                    </button>
                    <button class="big-call-action chat pressable" type="button" data-chat-id="${f.id}" data-chat-name="${escapeHtml(f.username)}">
                      <span>💬</span>
                      <span>${escapeHtml(t('chatBtn'))}</span>
                    </button>
                  </div>
                </div>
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
            <div class="avatar">${escapeHtml(getAvatarInitial(req.username))}</div>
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
      els.searchResults.classList.add('hidden');
      return;
    }

    try {
      const { users } = await api(`/api/users/search?q=${encodeURIComponent(q)}`);
      els.searchResults.classList.remove('hidden');
      if (users.length === 0) {
        els.searchResults.innerHTML = `<div class="empty-state">${escapeHtml(t('noUserMatch', q))}</div>`;
        return;
      }
      els.searchResults.innerHTML = users
        .map((u) => {
          const display = getDisplayName(u.id, u.username);
          let actionHtml = `<button class="btn-sm add pressable" data-add-id="${u.id}" data-add-name="${escapeHtml(u.username)}">${escapeHtml(t('addFriend'))}</button>`;
          if (u.relation === 'friends') actionHtml = `<span class="btn-sm muted">${escapeHtml(t('friendsTick'))}</span>`;
          else if (u.relation === 'outgoing') actionHtml = `<span class="btn-sm muted">${escapeHtml(t('sent'))}</span>`;
          else if (u.relation === 'incoming') actionHtml = `<button class="btn-sm accept pressable" data-add-id="${u.id}" data-add-name="${escapeHtml(u.username)}">${escapeHtml(t('accept'))}</button>`;

          return `
            <div class="user-row">
              <div class="user-left">
                <div class="avatar">${escapeHtml(getAvatarInitial(display))}</div>
                <div class="user-meta">
                  <div class="user-title">${escapeHtml(display)}</div>
                  <div class="user-sub-handle">@${escapeHtml(u.username)} • <span class="user-state ${u.online ? 'online' : ''}">${escapeHtml(u.online ? t('online') : t('offline'))}</span></div>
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
    els.searchResults.classList.add('hidden');
  });
  els.refreshBtn.addEventListener('click', () => loadFriends());

  // Delegated Clicks
  document.addEventListener('click', async (e) => {
    const editNick = e.target.closest('[data-edit-nick-id]');
    if (editNick) {
      e.stopPropagation();
      const id = Number(editNick.dataset.editNickId);
      const username = editNick.dataset.editNickUser;
      editingNicknameFriend = { id, username };
      els.nicknameInput.value = nicknamesMap[String(id)] || '';
      els.nicknameModal.classList.remove('hidden');
      setTimeout(() => els.nicknameInput.focus(), 120);
      return;
    }

    const unfriendBtn = e.target.closest('[data-unfriend-id]');
    if (unfriendBtn) {
      e.stopPropagation();
      const friendId = Number(unfriendBtn.dataset.unfriendId);
      const name = unfriendBtn.dataset.unfriendName;
      if (!window.confirm(t('confirmUnfriend', name))) return;
      try {
        await api(`/api/friends/${friendId}`, { method: 'DELETE' });
        delete nicknamesMap[String(friendId)];
        saveNicknames();
        if (expandedFriendId === friendId) expandedFriendId = null;
        showToast(t('friendRemoved', name));
        await loadFriends();
      } catch (err) {
        showToast(err.message);
      }
      return;
    }

    const callBtn = e.target.closest('[data-call-id]');
    if (callBtn) {
      e.stopPropagation();
      const peerId = Number(callBtn.dataset.callId);
      const peerUsername = callBtn.dataset.callName;
      const callType = callBtn.dataset.callType;
      startOutgoingCall({ peerId, peerUsername, callType });
      return;
    }

    const toggleCard = e.target.closest('[data-toggle-friend]');
    if (toggleCard) {
      const friendId = Number(toggleCard.dataset.toggleFriend);
      triggerHaptic(8);
      toggleExpandedFriend(friendId);
      return;
    }

    const inviteBtn = e.target.closest('[data-invite-id]');
    if (inviteBtn && callState) {
      const targetUserId = Number(inviteBtn.dataset.inviteId);
      const name = inviteBtn.dataset.inviteName;
      inviteBtn.disabled = true;
      wsSend({
        type: 'conf-invite',
        toUserId: targetUserId,
        roomId: callState.roomId,
        callType: callState.callType
      });
      showToast(t('inviteSent', getDisplayName(targetUserId, name)));
      els.addToCallModal.classList.add('hidden');
      return;
    }

    const pickRing = e.target.closest('[data-pick-ring]');
    if (pickRing) {
      selectedRingtoneId = pickRing.dataset.pickRing;
      localStorage.setItem(RINGTONE_KEY, selectedRingtoneId);
      syncRingtoneToAndroidNative(customRingtoneMeta?.blob || null);
      renderRingtoneList();
      return;
    }

    const prevRing = e.target.closest('[data-preview-ring]');
    if (prevRing) {
      const id = prevRing.dataset.previewRing;
      if (previewingId === id) {
        stopPreviewRingtone();
        renderRingtoneList();
        renderMyTuneCard();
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
        renderMyTuneCard();
      }
      return;
    }

    const adjMyTune = e.target.closest('[data-adjust-mytune]');
    if (adjMyTune && myTuneMeta) {
      try {
        const rawRec = await loadMyTuneRawFromDevice();
        if (rawRec && rawRec.blob) {
          await openMyTuneTrimmer(rawRec.blob, rawRec.name || myTuneMeta.name, myTuneMeta.startSec || 0);
        } else {
          const resp = await fetch(myTuneMeta.blobUrl);
          const b = await resp.blob();
          await openMyTuneTrimmer(b, myTuneMeta.name, myTuneMeta.startSec || 0);
        }
      } catch {
        showToast(t('myTuneTooLarge'));
      }
      return;
    }

    const prevMyTune = e.target.closest('[data-preview-mytune]');
    if (prevMyTune && myTuneMeta) {
      if (previewingId === 'mytune') {
        stopPreviewRingtone();
        renderMyTuneCard();
        return;
      }
      stopPreviewRingtone();
      previewingId = 'mytune';
      previewAudioEl = new Audio(myTuneMeta.blobUrl);
      previewAudioEl.onended = () => {
        previewingId = null;
        renderMyTuneCard();
      };
      previewAudioEl.play().catch(() => {});
      renderRingtoneList();
      renderMyTuneCard();
      return;
    }

    const rmMyTune = e.target.closest('[data-remove-mytune]');
    if (rmMyTune) {
      stopPreviewRingtone();
      await saveMyTuneToDevice(null);
      await loadMyTuneFromDevice();
      renderMyTuneCard();
      showToast(t('myTuneRemoved'));
      return;
    }

    const addInCallBtn = e.target.closest('[data-add-in-call-id]');
    if (addInCallBtn) {
      const targetUserId = Number(addInCallBtn.dataset.addInCallId);
      const name = addInCallBtn.dataset.addInCallName;
      addInCallBtn.disabled = true;
      try {
        const res = await api('/api/friends/request', { method: 'POST', body: { targetUserId } });
        showToast(res.status === 'accepted' ? t('nowFriendsToast', name) : t('reqSentToast', name));
        await loadFriends();
        renderAddToCallModal();
      } catch (err) {
        showToast(err.message);
        addInCallBtn.disabled = false;
      }
      return;
    }

    const chatBtn = e.target.closest('[data-chat-id]');
    if (chatBtn) {
      e.stopPropagation();
      openChatWithPeer(Number(chatBtn.dataset.chatId), chatBtn.dataset.chatName);
      return;
    }

    const saveChatBtn = e.target.closest('[data-save-chat-file]');
    if (saveChatBtn) {
      exportChatFileToDevice(saveChatBtn.dataset.saveChatFile);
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
    }
  });

  // --- WebSocket Signaling ---
  function connectWebSocket() {
    if (!token) return;
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

    setWsStatus('connecting');
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${proto}//${window.location.host}/ws?token=${encodeURIComponent(token)}`);

    ws.addEventListener('open', () => {
      setWsStatus('online');
      clearInterval(wsHeartbeatTimer);
      clearTimeout(wsPongTimeout);
      wsHeartbeatTimer = setInterval(() => {
        if (!ws || ws.readyState !== WebSocket.OPEN) return;
        try {
          ws.send(JSON.stringify({ type: 'ping' }));
          clearTimeout(wsPongTimeout);
          wsPongTimeout = setTimeout(() => {
            try { ws?.close(); } catch {}
          }, 6000);
        } catch {}
      }, 14000);
    });

    ws.addEventListener('message', async (event) => {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }

      if (msg.type === 'pong') {
        clearTimeout(wsPongTimeout);
        return;
      }

      switch (msg.type) {
        case 'connected':
          setWsStatus('online');
          loadFriends();
          flushAllQueuedChatMessages();
          break;

        case 'presence': {
          if (msg.online) flushQueuedChatForPeer(msg.userId);
          if (activeChatPeer && activeChatPeer.id === msg.userId) updateChatHeaderStatus();
          const friend = friendsState.friends.find((f) => f.id === msg.userId);
          if (friend) {
            friend.online = msg.online;
            friend.busy = msg.busy;
            // Update dot & status text in-place without breaking accordion animation
            const card = els.friendsList.querySelector(`[data-friend-card="${msg.userId}"]`);
            if (card) {
              const sc = friend.busy ? 'busy' : friend.online ? 'online' : '';
              const sl = friend.busy ? t('onCall') : friend.online ? t('online') : t('offline');
              const dot = card.querySelector('.avatar-dot');
              const st = card.querySelector('.user-state');
              if (dot) dot.className = `avatar-dot ${sc}`;
              if (st) {
                st.className = `user-state ${sc}`;
                st.textContent = sl;
              }
            } else {
              renderFriendsState();
            }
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
          await handleRemoteIceCandidate(msg, msg.fromUserId);
          break;

        case 'conf-state':
          await handleConfState(msg);
          break;

        case 'conf-offer':
          await handleConfOffer(msg);
          break;

        case 'conf-answer':
          await handleConfAnswer(msg);
          break;

        case 'conf-ice':
          await handleRemoteIceCandidate(msg, msg.fromUserId);
          break;

        case 'conf-peer-left':
          handleConfPeerLeft(msg);
          break;

        case 'conf-limit':
          showToast(t('confLimitToast', msg.maxUsers || 9));
          break;

        case 'call-hold':
          handleRemoteCallHold(msg);
          break;

        case 'mytune-audio': {
          if (
            callState &&
            callState.direction === 'outgoing' &&
            !callTimerInterval &&
            Number(msg.fromUserId) === Number(callState.primaryPeerId) &&
            msg.dataBase64 &&
            !ringbackCustomApplied
          ) {
            try {
              const bin = atob(msg.dataBase64);
              const bytes = new Uint8Array(bin.length);
              for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
              const blob = new Blob([bytes], { type: msg.mimeType || 'audio/mpeg' });
              if (ringbackBlobUrl) URL.revokeObjectURL(ringbackBlobUrl);
              ringbackBlobUrl = URL.createObjectURL(blob);
              startOutgoingRingback(ringbackBlobUrl, true);
            } catch {}
          }
          break;
        }

        case 'call-busy':
          showToast(t('busyMsg'));
          if (!callState?.isConference && callState?.peers?.size <= 1) cleanupCallUI();
          break;

        case 'call-timeout': {
          const rawName = msg.peerUsername || callState?.primaryPeerUsername || 'User';
          const display = getDisplayName(msg.toUserId || callState?.primaryPeerId, rawName);
          const busyText = t('mightBeBusy', display.replace(/^@/, ''));
          showCallNotice(busyText);
          showToast(busyText, 4500);
          if (!msg.isConference) {
            if (callState) {
              addCallHistoryEntry({
                peerId: callState.primaryPeerId,
                peerUsername: callState.primaryPeerUsername,
                callType: callState.callType,
                direction: 'outgoing',
                durationSec: 0
              });
            }
            cleanupCallUI();
          }
          break;
        }

        case 'call-reject':
          showToast(t('declinedMsg'));
          if (!msg.isConference) {
            if (callState) {
              addCallHistoryEntry({
                peerId: callState.primaryPeerId,
                peerUsername: callState.primaryPeerUsername,
                callType: callState.callType,
                direction: 'outgoing',
                durationSec: 0
              });
            }
            cleanupCallUI();
          }
          break;

        case 'call-cancel':
          if (pendingOffer) {
            addCallHistoryEntry({
              peerId: pendingOffer.fromUserId,
              peerUsername: pendingOffer.fromUsername,
              callType: pendingOffer.callType,
              direction: 'missed',
              isConference: pendingOffer.isConference,
              participantCount: pendingOffer.participantCount || 2,
              durationSec: 0
            });
          }
          showToast(t('cancelledMsg'));
          cleanupCallUI();
          break;

        case 'call-end':
          showToast(msg.reason === 'disconnected' ? t('peerDroppedMsg') : t('endedMsg'));
          finalizeCallHistoryAndCleanup();
          break;

        case 'chat-text':
          await handleIncomingChatText(msg);
          break;

        case 'chat-relay-status':
          if (msg.delivered && msg.msgId) {
            await markChatMsgStatus(msg.toUserId, msg.msgId, 'sent');
          }
          break;

        case 'chat-ack':
          if (msg.msgId) await markChatMsgStatus(msg.fromUserId, msg.msgId, 'delivered');
          break;

        case 'chat-typing':
          if (activeChatPeer && activeChatPeer.id === msg.fromUserId) {
            els.chatTypingIndicator.classList.toggle('hidden', !msg.typing);
            clearTimeout(activeTypingClearTimer);
            if (msg.typing) {
              activeTypingClearTimer = setTimeout(() => els.chatTypingIndicator.classList.add('hidden'), 3200);
            }
          }
          break;

        case 'chat-rtc-offer':
          await handleChatRtcOffer(msg);
          break;

        case 'chat-rtc-answer':
          await handleChatRtcAnswer(msg);
          break;

        case 'chat-rtc-ice':
          await handleChatRtcIce(msg);
          break;

        case 'media-relay-start':
          if (callState) {
            if (!relayActive) startMediaRelayFallback();
            clearTimeout(outgoingRingTimer);
            setCallUiStatus(t('connected'));
            startCallTimer();
          }
          break;

        case 'media-relay-audio':
          if (callState && msg.pcm8) {
            playRelayAudioPacket(msg.pcm8, msg.rate || 8000);
          }
          break;

        case 'media-relay-frame':
          if (callState && msg.jpg) {
            renderRelayVideoFrame(msg.fromUserId, msg.jpg);
          }
          break;

        default:
          break;
      }
    });

    ws.addEventListener('close', (ev) => {
      clearInterval(wsHeartbeatTimer);
      clearTimeout(wsPongTimeout);
      if (ev.code === 4001) {
        clearSession();
        return;
      }
      setWsStatus('offline');
      clearTimeout(wsReconnectTimer);
      wsReconnectTimer = setTimeout(connectWebSocket, 1200);
    });
  }

  async function checkPendingCallViaHttp() {
    if (!token || callState || pendingOffer || isAcceptingCall) return;
    try {
      const { pending } = await api('/api/pending-call');
      if (pending && !callState && !pendingOffer && !isAcceptingCall) {
        handleIncomingCall(pending);
        if (Array.isArray(pending.iceCandidates)) {
          for (const c of pending.iceCandidates) {
            await handleRemoteIceCandidate({ candidate: c }, pending.fromUserId);
          }
        }
      }
    } catch {}
  }

  function ensureSocketAliveOnWake() {
    if (!token) return;
    try {
      const nativeAcceptId = window.KBKSAndroid?.consumePendingAcceptCallerId?.();
      if (nativeAcceptId && nativeAcceptId > 0) {
        autoAcceptFromUserId = Number(nativeAcceptId);
        autoAcceptKeepInGame = Boolean(window.KBKSAndroid?.consumePendingKeepInGame?.());
        clearTimeout(autoAcceptExpireTimer);
        autoAcceptExpireTimer = setTimeout(() => {
          autoAcceptFromUserId = null;
          autoAcceptKeepInGame = false;
        }, 12000);
      }
    } catch {}
    if (!ws || ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) {
      connectWebSocket();
    } else if (ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify({ type: 'sync-pending-call' }));
      } catch {
        connectWebSocket();
      }
    }
    checkPendingCallViaHttp();
  }

  window.__kbksOnAppResume = () => {
    refreshAndroidPermissionUI();
    ensureSocketAliveOnWake();
  };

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

  // --- WebRTC & Multi-Peer Mesh Engine ---
  async function getIceServers() {
    if (sharedIceServers) return sharedIceServers;
    const { iceServers } = await api('/api/ice-config');
    sharedIceServers = iceServers;
    setTimeout(() => {
      sharedIceServers = null;
    }, 8 * 60 * 1000);
    return iceServers;
  }

  async function getMediaStream(callType, cameraFacing = 'user') {
    const audioConstraints = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
    const constraints =
      callType === 'video'
        ? {
            audio: audioConstraints,
            video: {
              facingMode: cameraFacing,
              width: { ideal: 960, max: 1280 },
              height: { ideal: 540, max: 720 },
              frameRate: { ideal: 24, max: 30 }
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

  function createPeerEntry(peerId, peerUsername) {
    if (!callState) return null;
    if (callState.peers.has(peerId)) {
      const existing = callState.peers.get(peerId);
      if (peerUsername) existing.username = peerUsername;
      return existing;
    }

    const display = getDisplayName(peerId, peerUsername);
    const stream = new MediaStream();
    let tileEl = null;
    let videoEl = null;
    let canvasEl = null;
    let audioEl = null;

    if (callState.callType === 'video') {
      tileEl = document.createElement('div');
      tileEl.className = 'remote-tile';
      tileEl.dataset.peerTile = String(peerId);

      videoEl = document.createElement('video');
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      videoEl.srcObject = stream;

      canvasEl = document.createElement('canvas');
      canvasEl.className = 'remote-freeze-canvas hidden';

      const labelEl = document.createElement('span');
      labelEl.className = 'remote-tile-label';
      labelEl.textContent = display;

      tileEl.appendChild(videoEl);
      tileEl.appendChild(canvasEl);
      tileEl.appendChild(labelEl);
      els.remoteVideoGrid.appendChild(tileEl);
    } else {
      audioEl = document.createElement('audio');
      audioEl.autoplay = true;
      audioEl.srcObject = stream;
      els.audioStreamPool.appendChild(audioEl);
    }

    const bufferedEarly = earlyIceByPeer.get(Number(peerId)) || [];
    earlyIceByPeer.delete(Number(peerId));

    const entry = {
      id: peerId,
      username: peerUsername,
      pc: null,
      stream,
      tileEl,
      videoEl,
      canvasEl,
      audioEl,
      relayImgEl: null,
      pendingIce: [...bufferedEarly],
      held: false
    };
    callState.peers.set(peerId, entry);
    updateConferenceLayout();
    return entry;
  }

  function removePeerEntry(peerId) {
    if (!callState) return;
    const entry = callState.peers.get(peerId);
    if (!entry) return;
    if (entry.pc) {
      entry.pc.onicecandidate = null;
      entry.pc.ontrack = null;
      entry.pc.oniceconnectionstatechange = null;
      entry.pc.close();
    }
    if (entry.tileEl) entry.tileEl.remove();
    if (entry.audioEl) {
      entry.audioEl.srcObject = null;
      entry.audioEl.remove();
    }
    callState.peers.delete(peerId);
    updateConferenceLayout();
  }

  function updateConferenceLayout() {
    if (!callState) return;
    const remoteCount = callState.peers.size;
    const totalCount = remoteCount + 1;
    const isConf = totalCount > 2 || callState.isConference;
    callState.isConference = isConf;

    if (callState.callType === 'video') {
      els.remoteVideoGrid.dataset.count = String(Math.max(1, Math.min(8, remoteCount)));
      els.localVideoWrap.classList.toggle('conf-mini', remoteCount > 1);
    } else {
      els.audioParticipantsGrid.classList.toggle('hidden', !isConf);
      if (isConf) {
        const chips = [
          `<div class="audio-member-chip">
             <div class="audio-member-avatar">${escapeHtml(getAvatarInitial(currentUser.username))}</div>
             <span class="audio-member-name">You</span>
             ${isOnHold ? '<span class="audio-member-hold">HOLD</span>' : ''}
           </div>`,
          ...[...callState.peers.values()].map((p) => {
            const d = getDisplayName(p.id, p.username);
            return `
              <div class="audio-member-chip">
                <div class="audio-member-avatar">${escapeHtml(getAvatarInitial(d))}</div>
                <span class="audio-member-name">${escapeHtml(d)}</span>
                ${p.held ? '<span class="audio-member-hold">HOLD</span>' : ''}
              </div>`;
          })
        ];
        els.audioParticipantsGrid.innerHTML = chips.join('');
      }
    }

    els.confCountBadge.classList.toggle('hidden', totalCount <= 2);
    els.confCountBadge.textContent = `👥 ${totalCount}`;

    if (totalCount > 2) {
      const maxU = callState.callType === 'audio' ? 10 : 9;
      els.hudPeerName.textContent = `${t('histGroup')} (${totalCount}/${maxU})`;
      els.activePeerName.textContent = `${t('histGroup')} (${totalCount}/${maxU})`;
    } else {
      const first = [...callState.peers.values()][0];
      const disp = first
        ? getDisplayName(first.id, first.username)
        : getDisplayName(callState.primaryPeerId, callState.primaryPeerUsername);
      els.hudPeerName.textContent = disp;
      els.activePeerName.textContent = disp;
    }
  }

  async function attachPeerConnection(entry, isConferenceMode = false) {
    if (entry.pc) return entry.pc;
    const iceServers = await getIceServers();
    const connection = new RTCPeerConnection({ iceServers, iceCandidatePoolSize: 4 });
    entry.pc = connection;

    if (localStream) {
      localStream.getTracks().forEach((tr) => connection.addTrack(tr, localStream));
    }

    connection.ontrack = (event) => {
      const addTrack = (tr) => {
        if (!entry.stream.getTracks().some((t) => t.id === tr.id)) {
          entry.stream.addTrack(tr);
          tr.onunmute = () => {
            if (callState && !callTimerInterval) {
              clearTimeout(outgoingRingTimer);
              setCallUiStatus(t('connected'));
              startCallTimer();
            }
          };
        }
      };
      event.streams[0]?.getTracks().forEach(addTrack);
      if (!event.streams[0] && event.track) addTrack(event.track);
    };

    connection.onicecandidate = (event) => {
      if (event.candidate && callState) {
        wsSend({
          type: isConferenceMode || callState.isConference ? 'conf-ice' : 'ice-candidate',
          toUserId: entry.id,
          roomId: callState.roomId,
          candidate: event.candidate
        });
      }
    };

    const handleConnectedState = () => {
      clearTimeout(outgoingRingTimer);
      clearTimeout(entry.iceWatchTimer);
      clearTimeout(relayFallbackTimer);
      stopMediaRelayFallback();
      setCallUiStatus(t('connected'));
      startCallTimer();
    };

    connection.onconnectionstatechange = () => {
      if (!callState || !entry.pc) return;
      if (entry.pc.connectionState === 'connected') handleConnectedState();
    };

    connection.oniceconnectionstatechange = async () => {
      if (!callState || !entry.pc) return;
      const st = entry.pc.iceConnectionState;
      if (st === 'connected' || st === 'completed') {
        handleConnectedState();
      } else if (st === 'checking') {
        clearTimeout(entry.iceWatchTimer);
        entry.iceWatchTimer = setTimeout(async () => {
          if (!callState || !entry.pc || callTimerInterval) return;
          if (entry.pc.iceConnectionState === 'checking' && currentUser.id < entry.id) {
            try {
              const offer = await entry.pc.createOffer({ iceRestart: true });
              await entry.pc.setLocalDescription(offer);
              wsSend({
                type: isConferenceMode || callState.isConference ? 'conf-offer' : 'call-renegotiate',
                toUserId: entry.id,
                roomId: callState.roomId,
                sdp: entry.pc.localDescription
              });
            } catch {}
          }
        }, 3500);
      } else if (st === 'disconnected') {
        setCallUiStatus(t('reconnecting'));
      } else if (st === 'failed' && currentUser.id < entry.id) {
        try {
          const offer = await entry.pc.createOffer({ iceRestart: true });
          await entry.pc.setLocalDescription(offer);
          wsSend({
            type: isConferenceMode || callState.isConference ? 'conf-offer' : 'call-renegotiate',
            toUserId: entry.id,
            roomId: callState.roomId,
            sdp: entry.pc.localDescription
          });
        } catch {}
      }
    };

    return connection;
  }

  async function flushPendingIceForEntry(entry) {
    if (!entry?.pc || !entry.pc.remoteDescription) return;
    while (entry.pendingIce.length > 0) {
      const cand = entry.pendingIce.shift();
      try {
        await entry.pc.addIceCandidate(new RTCIceCandidate(cand));
      } catch {}
    }
  }

  function setCallUiStatus(text) {
    els.activeCallState.textContent = text;
    els.hudStatus.textContent = text;
    if (keepInGameActive) {
      try {
        window.KBKSAndroid?.updateMiniCallStatus?.(text);
      } catch {}
    }
  }

  function formatDuration(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startCallTimer() {
    stopOutgoingRingback();
    if (callTimerInterval) return;
    callStartedAt = Date.now();
    callTimerInterval = setInterval(() => {
      const formatted = formatDuration(Math.floor((Date.now() - callStartedAt) / 1000));
      els.callTimer.textContent = formatted;
      els.hudTimer.textContent = formatted;
      if (keepInGameActive) {
        try {
          window.KBKSAndroid?.updateMiniCallStatus?.(formatted);
        } catch {}
      }
    }, 1000);
  }

  // --- Built-In Live WebSocket Telephony Relay Fallback (Fixes Jio 5G Symmetric NAT) ---
  function encodeMuLawSample(sample) {
    const BIAS = 0x84;
    const CLIP = 32635;
    let sign = (sample >> 8) & 0x80;
    if (sign !== 0) sample = -sample;
    if (sample > CLIP) sample = CLIP;
    sample += BIAS;
    let exponent = 7;
    for (let expMask = 0x4000; (sample & expMask) === 0 && exponent > 0; exponent--, expMask >>= 1) {}
    const mantissa = (sample >> (exponent + 3)) & 0x0f;
    return ~(sign | (exponent << 4) | mantissa) & 0xff;
  }

  function decodeMuLawByte(uVal) {
    uVal = ~uVal & 0xff;
    const sign = uVal & 0x80;
    const exponent = (uVal >> 4) & 0x07;
    const mantissa = uVal & 0x0f;
    let sample = ((mantissa << 3) + 0x84) << exponent;
    sample -= 0x84;
    return sign !== 0 ? -sample : sample;
  }

  function scheduleMediaRelayFallback() {
    clearTimeout(relayFallbackTimer);
    relayFallbackTimer = setTimeout(() => {
      if (!callState || callTimerInterval || relayActive) return;
      const anyP2PConnected = [...callState.peers.values()].some(
        (p) => p.pc && (p.pc.iceConnectionState === 'connected' || p.pc.iceConnectionState === 'completed' || p.pc.connectionState === 'connected')
      );
      if (!anyP2PConnected) {
        startMediaRelayFallback();
      }
    }, 2500);
  }

  function startMediaRelayFallback() {
    if (!callState || relayActive || !localStream) return;
    relayActive = true;

    // Mute raw WebRTC remote tracks while relay is driving playback so there is zero double audio
    for (const p of callState.peers.values()) {
      if (p.audioEl) p.audioEl.muted = true;
      if (p.videoEl) p.videoEl.muted = true;
      wsSend({ type: 'media-relay-start', toUserId: p.id });
    }

    clearTimeout(outgoingRingTimer);
    setCallUiStatus(t('connected'));
    startCallTimer();

    let ctx = null;
    let src = null;
    let proc = null;
    let clonedAudioTrack = null;
    let videoTimer = null;

    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const audioTrack = localStream.getAudioTracks()[0];
      if (Ctx && audioTrack) {
        clonedAudioTrack = audioTrack.clone();
        const relayStream = new MediaStream([clonedAudioTrack]);
        ctx = new Ctx();
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        src = ctx.createMediaStreamSource(relayStream);
        proc = ctx.createScriptProcessor(1024, 1, 1);
        const targetRate = 8000;
        const step = Math.max(1, ctx.sampleRate / targetRate);

        proc.onaudioprocess = (ev) => {
          if (!relayActive || !callState || !micEnabled || isOnHold) return;
          const input = ev.inputBuffer.getChannelData(0);
          const outLen = Math.floor(input.length / step);
          if (outLen <= 0) return;
          const u8 = new Uint8Array(outLen);
          for (let i = 0; i < outLen; i++) {
            const f = Math.max(-1, Math.min(1, input[Math.floor(i * step)]));
            const pcm16 = f < 0 ? Math.round(f * 32768) : Math.round(f * 32767);
            u8[i] = encodeMuLawSample(pcm16);
          }
          let bin = '';
          for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
          const b64 = btoa(bin);
          for (const p of callState.peers.values()) {
            wsSend({ type: 'media-relay-audio', toUserId: p.id, rate: targetRate, pcm8: b64 });
          }
        };

        const zeroGain = ctx.createGain();
        zeroGain.gain.value = 0;
        src.connect(proc);
        proc.connect(zeroGain);
        zeroGain.connect(ctx.destination);
      }
    } catch {}

    if (callState.callType === 'video' && !keepInGameActive) {
      const capCanvas = document.createElement('canvas');
      capCanvas.width = 200;
      capCanvas.height = 150;
      const capCtx = capCanvas.getContext('2d');
      videoTimer = setInterval(() => {
        if (!relayActive || !callState || !camEnabled || isOnHold || !els.localVideo.videoWidth) return;
        try {
          capCtx.drawImage(els.localVideo, 0, 0, 200, 150);
          const jpg = capCanvas.toDataURL('image/jpeg', 0.42);
          for (const p of callState.peers.values()) {
            wsSend({ type: 'media-relay-frame', toUserId: p.id, jpg });
          }
        } catch {}
      }, 220);
    }

    relayStopFn = () => {
      if (videoTimer) clearInterval(videoTimer);
      try { proc?.disconnect(); } catch {}
      try { src?.disconnect(); } catch {}
      try { clonedAudioTrack?.stop(); } catch {}
      try { ctx?.close(); } catch {}
    };
  }

  function stopMediaRelayFallback() {
    clearTimeout(relayFallbackTimer);
    if (!relayActive) return;
    relayActive = false;
    if (relayStopFn) {
      try { relayStopFn(); } catch {}
      relayStopFn = null;
    }
    if (callState) {
      for (const p of callState.peers.values()) {
        if (p.audioEl) p.audioEl.muted = isOnHold;
        if (p.videoEl) p.videoEl.muted = isOnHold;
        if (p.relayImgEl) {
          p.relayImgEl.remove();
          p.relayImgEl = null;
        }
      }
    }
    if (relayPlayCtx) {
      try { relayPlayCtx.close(); } catch {}
      relayPlayCtx = null;
    }
    relayPlayNextTime = 0;
  }

  function playRelayAudioPacket(b64, rate) {
    if (!callState || isOnHold) return;
    if (!relayActive) {
      // Peer activated relay — mirror playback cleanly
      startMediaRelayFallback();
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!relayPlayCtx) relayPlayCtx = new Ctx();
      if (relayPlayCtx.state === 'suspended') relayPlayCtx.resume().catch(() => {});

      const bin = atob(b64);
      const buf = relayPlayCtx.createBuffer(1, bin.length, rate || 8000);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < bin.length; i++) {
        ch[i] = decodeMuLawByte(bin.charCodeAt(i)) / 32768;
      }
      const src = relayPlayCtx.createBufferSource();
      src.buffer = buf;
      src.connect(relayPlayCtx.destination);
      const now = relayPlayCtx.currentTime;
      if (relayPlayNextTime < now + 0.02 || relayPlayNextTime > now + 0.4) {
        relayPlayNextTime = now + 0.05;
      }
      src.start(relayPlayNextTime);
      relayPlayNextTime += buf.duration;
    } catch {}
  }

  function renderRelayVideoFrame(fromUserId, jpg) {
    if (!callState || callState.callType !== 'video') return;
    const entry = callState.peers.get(Number(fromUserId)) || [...callState.peers.values()][0];
    if (!entry?.tileEl || entry.held) return;
    if (!entry.relayImgEl) {
      const img = document.createElement('img');
      img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;';
      entry.tileEl.appendChild(img);
      entry.relayImgEl = img;
    }
    entry.relayImgEl.src = jpg;
  }

  async function acquireWakeLock() {
    try {
      if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    } catch {}
  }

  function releaseWakeLock() {
    if (wakeLock) {
      wakeLock.release().catch(() => {});
      wakeLock = null;
    }
  }

  function openActiveCallScreen({ peerId, peerUsername, callType, statusLabel }) {
    const isVideo = callType === 'video';
    const display = getDisplayName(peerId, peerUsername);
    els.activePeerAvatar.textContent = getAvatarInitial(display);
    els.activePeerName.textContent = display;
    els.hudPeerName.textContent = display;
    els.callTimer.textContent = '00:00';
    els.hudTimer.textContent = '00:00';
    setCallUiStatus(statusLabel);

    els.remoteVideoGrid.innerHTML = '';
    els.audioStreamPool.innerHTML = '';
    els.remoteVideoGrid.classList.toggle('hidden', !isVideo);
    els.voiceStage.classList.toggle('hidden', isVideo);
    els.localVideoWrap.classList.toggle('hidden', !isVideo);
    els.localVideoWrap.classList.remove('conf-mini');
    els.toggleCamBtn.classList.toggle('hidden', !isVideo);
    els.flipCamBtn.classList.toggle('hidden', !isVideo);
    els.callDock.classList.toggle('video-dock', isVideo);
    els.callDock.classList.toggle('audio-dock', !isVideo);

    els.recordCtrlIcon.src = isVideo
      ? '/assets/icons/video-call-record.png'
      : '/assets/icons/audio-call-record.png';

    micEnabled = true;
    camEnabled = isVideo;
    speakerEnabled = isVideo;
    isOnHold = false;
    els.peerHoldBanner.classList.add('hidden');
    els.localFreezeCanvas.classList.add('hidden');
    try {
      window.KBKSAndroid?.setSpeakerphone?.(speakerEnabled);
    } catch {}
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

    els.toggleSpeakerBtn.classList.toggle('active-speaker', speakerEnabled);
    els.speakerCtrlIcon.src = speakerEnabled
      ? '/assets/icons/speaker-on.png'
      : '/assets/icons/speaker-off.png';
    els.lblSpeakerCtrl.textContent = speakerEnabled ? t('speakerOn') : t('speakerOff');

    els.toggleHoldBtn.classList.toggle('holding', isOnHold);
    els.lblHoldCtrl.textContent = isOnHold ? t('onHold') : t('hold');

    els.recordCallBtn.classList.toggle('recording', isRecording);
    els.lblRecordCtrl.textContent = isRecording ? t('recording') : t('record');
  }

  function captureFrozenVideoFrame(videoEl, canvasEl, mirror = false) {
    try {
      const w = videoEl.videoWidth || 360;
      const h = videoEl.videoHeight || 640;
      canvasEl.width = w;
      canvasEl.height = h;
      const ctx = canvasEl.getContext('2d');
      ctx.save();
      if (mirror) {
        ctx.translate(w, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(videoEl, 0, 0, w, h);
      ctx.restore();
      canvasEl.classList.remove('hidden');
    } catch {}
  }

  function handleRemoteCallHold(msg) {
    if (!callState) return;
    const entry = callState.peers.get(msg.fromUserId);
    if (!entry) return;
    entry.held = Boolean(msg.held);

    if (entry.held && callState.callType === 'video' && entry.videoEl && entry.canvasEl) {
      captureFrozenVideoFrame(entry.videoEl, entry.canvasEl, false);
    } else if (!entry.held && entry.canvasEl) {
      entry.canvasEl.classList.add('hidden');
    }

    const anyPeerHeld = [...callState.peers.values()].some((p) => p.held);
    if (anyPeerHeld) {
      els.peerHoldText.textContent = t('peerHoldMsg');
      els.peerHoldBanner.classList.remove('hidden');
      setCallUiStatus(t('onHold'));
    } else {
      els.peerHoldBanner.classList.add('hidden');
      setCallUiStatus(isOnHold ? t('onHold') : t('connected'));
    }
    updateConferenceLayout();
  }

  // --- Add Friends to Conference Picker (Saved Friends + Live Username Search) ---
  async function renderAddToCallModal() {
    if (!callState) return;
    const maxUsers = callState.callType === 'audio' ? 10 : 9;
    const currentCount = callState.peers.size + 1;
    els.addToCallLimit.textContent = t('addToCallLimitText', currentCount, maxUsers);

    const q = els.addToCallSearchInput.value.trim();
    const ql = q.toLowerCase();
    els.addToCallSearchClear.classList.toggle('hidden', !q);

    const savedCandidates = friendsState.friends
      .filter((f) => !callState.peers.has(f.id))
      .filter((f) => {
        if (!ql) return true;
        const nick = (nicknamesMap[String(f.id)] || '').toLowerCase();
        return f.username.toLowerCase().includes(ql) || nick.includes(ql);
      })
      .sort((a, b) => Number(b.online && !b.busy) - Number(a.online && !a.busy));

    let html = '';
    if (savedCandidates.length > 0) {
      html += `<div class="ring-item" style="padding:7px 14px;"><small class="panel-sub">${escapeHtml(t('savedFriendsHeader'))}</small></div>`;
      html += savedCandidates
        .map((f) => {
          const disp = getDisplayName(f.id, f.username);
          const sc = f.busy ? 'busy' : f.online ? 'online' : '';
          const sl = f.busy ? t('onCall') : f.online ? t('online') : t('offline');
          const right =
            f.online && !f.busy
              ? `<button class="btn-sm add pressable" data-invite-id="${f.id}" data-invite-name="${escapeHtml(f.username)}">${escapeHtml(t('inviteBtn'))}</button>`
              : `<span class="btn-sm muted">${escapeHtml(sl)}</span>`;
          return `
            <div class="user-row">
              <div class="user-left">
                <div class="avatar">${escapeHtml(getAvatarInitial(disp))}<span class="avatar-dot ${sc}"></span></div>
                <div class="user-meta">
                  <div class="user-title">${escapeHtml(disp)}</div>
                  <div class="user-sub-handle">@${escapeHtml(f.username)} • <span class="user-state ${sc}">${escapeHtml(sl)}</span></div>
                </div>
              </div>
              ${right}
            </div>`;
        })
        .join('');
    }

    if (q) {
      try {
        const { users } = await api(`/api/users/search?q=${encodeURIComponent(q)}`);
        const others = users.filter((u) => !callState.peers.has(u.id) && u.relation !== 'friends');
        if (others.length > 0) {
          html += `<div class="ring-item" style="padding:7px 14px;"><small class="panel-sub">${escapeHtml(t('otherUsersHeader'))}</small></div>`;
          html += others
            .map((u) => {
              const disp = getDisplayName(u.id, u.username);
              let action = `<button class="btn-sm add pressable" data-add-in-call-id="${u.id}" data-add-in-call-name="${escapeHtml(u.username)}">${escapeHtml(t('addFriend'))}</button>`;
              if (u.relation === 'outgoing') action = `<span class="btn-sm muted">${escapeHtml(t('sent'))}</span>`;
              else if (u.relation === 'incoming') action = `<button class="btn-sm accept pressable" data-add-in-call-id="${u.id}" data-add-in-call-name="${escapeHtml(u.username)}">${escapeHtml(t('accept'))}</button>`;
              return `
                <div class="user-row">
                  <div class="user-left">
                    <div class="avatar">${escapeHtml(getAvatarInitial(disp))}</div>
                    <div class="user-meta">
                      <div class="user-title">${escapeHtml(disp)}</div>
                      <div class="user-sub-handle">@${escapeHtml(u.username)} • <span class="user-state ${u.online ? 'online' : ''}">${escapeHtml(u.online ? t('online') : t('offline'))}</span></div>
                    </div>
                  </div>
                  ${action}
                </div>`;
            })
            .join('');
        }
      } catch {}
    }

    els.addToCallList.innerHTML = html || `<div class="empty-state">${escapeHtml(q ? t('noUserMatch', q) : t('noFriends'))}</div>`;
  }

  els.addToCallBtn.addEventListener('click', () => {
    if (!callState) return;
    els.addToCallSearchInput.value = '';
    renderAddToCallModal();
    els.addToCallModal.classList.remove('hidden');
  });

  els.addToCallSearchInput.addEventListener('input', () => {
    clearTimeout(addToCallDebounce);
    addToCallDebounce = setTimeout(renderAddToCallModal, 220);
  });
  els.addToCallSearchClear.addEventListener('click', () => {
    els.addToCallSearchInput.value = '';
    renderAddToCallModal();
  });

  els.closeAddToCallBtn.addEventListener('click', () => els.addToCallModal.classList.add('hidden'));
  els.addToCallModal.addEventListener('click', (e) => {
    if (e.target === els.addToCallModal) els.addToCallModal.classList.add('hidden');
  });

  // --- Outgoing 1-on-1 Call ---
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

      callState = {
        callType,
        direction: 'outgoing',
        roomId: null,
        isConference: false,
        primaryPeerId: peerId,
        primaryPeerUsername: peerUsername,
        peers: new Map()
      };
      openActiveCallScreen({ peerId, peerUsername, callType, statusLabel: t('ringing') });
      acquireWakeLock();

      const entry = createPeerEntry(peerId, peerUsername);
      const connection = await attachPeerConnection(entry, false);
      const offer = await connection.createOffer();
      await connection.setLocalDescription(offer);

      wsSend({ type: 'call-offer', toUserId: peerId, callType, sdp: connection.localDescription });
      startOutgoingRingback(RINGBACK_URL, false);

      clearTimeout(outgoingRingTimer);
      outgoingRingTimer = setTimeout(() => {
        if (callState && callState.direction === 'outgoing' && !callTimerInterval) {
          wsSend({ type: 'call-cancel', toUserId: peerId });
          const display = getDisplayName(peerId, peerUsername).replace(/^@/, '');
          const busyText = t('mightBeBusy', display);
          showCallNotice(busyText);
          showToast(busyText, 4500);
          addCallHistoryEntry({
            peerId,
            peerUsername,
            callType,
            direction: 'outgoing',
            durationSec: 0
          });
          cleanupCallUI();
        }
      }, RING_DURATION_MS + 1500);
    } catch {
      showToast(t('permDenied'));
      cleanupCallUI();
    }
  }

  function handleIncomingCall(msg) {
    if (isAcceptingCall || callState) {
      if (recentlyAcceptedFromIds.has(Number(msg.fromUserId))) return;
      wsSend({ type: 'call-reject', toUserId: msg.fromUserId });
      return;
    }
    if (recentlyAcceptedFromIds.has(Number(msg.fromUserId))) return;
    if (pendingOffer && pendingOffer.fromUserId === msg.fromUserId) return;

    pendingOffer = msg;
    if (myTuneMeta?.relayBase64 && !msg.isConference) {
      wsSend({
        type: 'mytune-audio',
        toUserId: msg.fromUserId,
        mimeType: myTuneMeta.mimeType,
        dataBase64: myTuneMeta.relayBase64
      });
    }
    if (autoAcceptFromUserId && Number(autoAcceptFromUserId) === Number(msg.fromUserId)) {
      const keepGame = autoAcceptKeepInGame;
      autoAcceptFromUserId = null;
      autoAcceptKeepInGame = false;
      clearTimeout(autoAcceptExpireTimer);
      acceptPendingOfferNow(keepGame);
      return;
    }

    const display = getDisplayName(msg.fromUserId, msg.fromUsername);
    const hasNick = Boolean(nicknamesMap[String(msg.fromUserId)]?.trim());

    els.incomingAvatar.textContent = getAvatarInitial(display);
    els.incomingCallerName.textContent = display;
    els.incomingCallerSub.textContent = hasNick ? `@${msg.fromUsername}` : '';
    els.incomingCallLabel.textContent = msg.isConference
      ? msg.callType === 'video'
        ? t('incomingGroupVideo')
        : t('incomingGroupVoice')
      : msg.callType === 'video'
      ? t('incomingVideo')
      : t('incomingVoice');
    els.incomingCallOverlay.classList.remove('hidden');

    const handledNatively = Boolean(window.KBKSAndroid?.onIncomingCall);
    if (handledNatively) {
      try {
        window.KBKSAndroid.onIncomingCall(
          display,
          msg.fromUsername,
          msg.callType,
          Math.max(1000, msg.remainingMs || RING_DURATION_MS),
          Number(msg.fromUserId) || 0
        );
      } catch {
        startRingtone();
      }
      if (document.visibilityState === 'visible') startRingtone();
    } else {
      startRingtone();
    }

    clearInterval(incomingRingCountdownTimer);
    let remainSec = Math.max(1, Math.round((msg.remainingMs || RING_DURATION_MS) / 1000));
    els.incomingCountdown.textContent = formatDuration(remainSec);
    incomingRingCountdownTimer = setInterval(() => {
      remainSec -= 1;
      if (remainSec <= 0) {
        clearInterval(incomingRingCountdownTimer);
        if (pendingOffer) {
          addCallHistoryEntry({
            peerId: pendingOffer.fromUserId,
            peerUsername: pendingOffer.fromUsername,
            callType: pendingOffer.callType,
            direction: 'missed',
            isConference: pendingOffer.isConference,
            participantCount: pendingOffer.participantCount || 2,
            durationSec: 0
          });
          wsSend({ type: 'call-reject', toUserId: pendingOffer.fromUserId });
          cleanupCallUI();
        }
      } else {
        els.incomingCountdown.textContent = formatDuration(remainSec);
      }
    }, 1000);
  }

  async function acceptPendingOfferNow(keepInGame = false) {
    if (!pendingOffer || isAcceptingCall) return;
    isAcceptingCall = true;
    keepInGameActive = Boolean(keepInGame);
    const offerMsg = pendingOffer;
    pendingOffer = null;
    recentlyAcceptedFromIds.set(Number(offerMsg.fromUserId), Date.now());
    setTimeout(() => recentlyAcceptedFromIds.delete(Number(offerMsg.fromUserId)), 15000);

    clearInterval(incomingRingCountdownTimer);
    stopRingtone();
    els.incomingCallOverlay.classList.add('hidden');
    try {
      window.KBKSAndroid?.onAcceptingCall?.(keepInGameActive);
    } catch {}

    // During gaming pickup, keep call in voice mode so camera/UI never interrupts the game
    const effectiveCallType = keepInGameActive ? 'audio' : offerMsg.callType;

    // Show active call controls in 0ms immediately while camera/mic acquires in background!
    callState = {
      callType: effectiveCallType,
      direction: 'incoming',
      roomId: offerMsg.roomId || null,
      isConference: Boolean(offerMsg.isConference),
      primaryPeerId: offerMsg.fromUserId,
      primaryPeerUsername: offerMsg.fromUsername,
      peers: new Map()
    };
    openActiveCallScreen({
      peerId: offerMsg.fromUserId,
      peerUsername: offerMsg.fromUsername,
      callType: effectiveCallType,
      statusLabel: t('connecting')
    });
    if (keepInGameActive) {
      els.activeCallOverlay.classList.add('hidden');
      try {
        window.KBKSAndroid?.setSpeakerphone?.(false);
        window.KBKSAndroid?.updateMiniCallStatus?.(t('connecting'));
      } catch {}
    }
    acquireWakeLock();
    scheduleMediaRelayFallback();

    try {
      facingMode = 'user';
      localStream = await getMediaStream(effectiveCallType, facingMode);
      if (!callState) return;
      els.localVideo.srcObject = localStream;
      els.localVideo.classList.add('mirrored');

      if (offerMsg.isConference && offerMsg.roomId) {
        wsSend({ type: 'conf-join', roomId: offerMsg.roomId });
      } else {
        const entry = createPeerEntry(offerMsg.fromUserId, offerMsg.fromUsername);
        const connection = await attachPeerConnection(entry, false);
        await connection.setRemoteDescription(new RTCSessionDescription(offerMsg.sdp));
        await flushPendingIceForEntry(entry);
        const answer = await connection.createAnswer();
        await connection.setLocalDescription(answer);
        wsSend({ type: 'call-answer', toUserId: offerMsg.fromUserId, sdp: connection.localDescription });
        scheduleMediaRelayFallback();
      }
    } catch {
      showToast(t('permDenied'));
      wsSend({ type: 'call-reject', toUserId: offerMsg.fromUserId });
      cleanupCallUI();
    } finally {
      isAcceptingCall = false;
    }
  }

  els.acceptCallBtn.addEventListener('click', () => acceptPendingOfferNow(false));
  els.declineCallBtn.addEventListener('click', () => {
    if (!pendingOffer) return;
    addCallHistoryEntry({
      peerId: pendingOffer.fromUserId,
      peerUsername: pendingOffer.fromUsername,
      callType: pendingOffer.callType,
      direction: 'missed',
      isConference: pendingOffer.isConference,
      participantCount: pendingOffer.participantCount || 2,
      durationSec: 0
    });
    wsSend({ type: 'call-reject', toUserId: pendingOffer.fromUserId });
    cleanupCallUI();
  });

  window.__kbksAcceptCall = (fromUserId, keepInGame = false) => {
    if (pendingOffer) {
      acceptPendingOfferNow(Boolean(keepInGame));
      return;
    }
    if (fromUserId) {
      autoAcceptFromUserId = Number(fromUserId);
      autoAcceptKeepInGame = Boolean(keepInGame);
      clearTimeout(autoAcceptExpireTimer);
      autoAcceptExpireTimer = setTimeout(() => {
        autoAcceptFromUserId = null;
        autoAcceptKeepInGame = false;
      }, 12000);
      ensureSocketAliveOnWake();
    }
  };
  window.__kbksDeclineCall = () => els.declineCallBtn.click();
  window.__kbksSetSpeakerFromNative = (enabled) => {
    speakerEnabled = Boolean(enabled);
    updateControlButtons();
  };
  window.__kbksEndCallFromNative = () => {
    els.hangupBtn.click();
  };

  async function handleCallAnswer(msg) {
    if (!callState) return;
    stopOutgoingRingback();
    const entry = callState.peers.get(msg.fromUserId);
    if (!entry?.pc || entry.pc.signalingState === 'stable') return;
    clearTimeout(outgoingRingTimer);
    setCallUiStatus(t('connecting'));
    scheduleMediaRelayFallback();
    await entry.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    await flushPendingIceForEntry(entry);
  }

  async function handleRenegotiate(msg) {
    if (!callState) return;
    const entry = callState.peers.get(msg.fromUserId);
    if (!entry?.pc) return;
    await entry.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    await flushPendingIceForEntry(entry);
    const answer = await entry.pc.createAnswer();
    await entry.pc.setLocalDescription(answer);
    wsSend({ type: 'call-answer', toUserId: msg.fromUserId, sdp: entry.pc.localDescription });
  }

  async function handleRemoteIceCandidate(msg, fromUserId) {
    if (!msg.candidate) return;
    const pid = Number(fromUserId);
    if (!callState) {
      const list = earlyIceByPeer.get(pid) || [];
      if (list.length < 80) list.push(msg.candidate);
      earlyIceByPeer.set(pid, list);
      return;
    }
    const entry = callState.peers.get(pid) || [...callState.peers.values()][0];
    if (!entry) {
      const list = earlyIceByPeer.get(pid) || [];
      if (list.length < 80) list.push(msg.candidate);
      earlyIceByPeer.set(pid, list);
      return;
    }
    if (entry.pc && entry.pc.remoteDescription) {
      try {
        await entry.pc.addIceCandidate(new RTCIceCandidate(msg.candidate));
      } catch {}
    } else {
      entry.pendingIce.push(msg.candidate);
    }
  }

  // --- Conference Mesh Handlers ---
  async function handleConfState(msg) {
    if (!callState) return;
    callState.roomId = msg.roomId;
    if (msg.members && msg.members.length > 2) callState.isConference = true;

    for (const m of msg.members || []) {
      if (m.id === currentUser.id) continue;
      const entry = createPeerEntry(m.id, m.username);
      if (!entry.pc) {
        const connection = await attachPeerConnection(entry, true);
        if (currentUser.id < m.id) {
          const offer = await connection.createOffer();
          await connection.setLocalDescription(offer);
          wsSend({
            type: 'conf-offer',
            toUserId: m.id,
            roomId: msg.roomId,
            sdp: connection.localDescription
          });
        }
      }
    }
    updateConferenceLayout();
  }

  async function handleConfOffer(msg) {
    if (!callState) return;
    callState.roomId = msg.roomId || callState.roomId;
    const entry = createPeerEntry(msg.fromUserId, msg.fromUsername);
    const connection = await attachPeerConnection(entry, true);
    await connection.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    await flushPendingIceForEntry(entry);
    const answer = await connection.createAnswer();
    await connection.setLocalDescription(answer);
    wsSend({
      type: 'conf-answer',
      toUserId: msg.fromUserId,
      roomId: callState.roomId,
      sdp: connection.localDescription
    });
  }

  async function handleConfAnswer(msg) {
    if (!callState) return;
    const entry = callState.peers.get(msg.fromUserId);
    if (!entry?.pc) return;
    await entry.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    await flushPendingIceForEntry(entry);
  }

  function handleConfPeerLeft(msg) {
    if (!callState) return;
    removePeerEntry(msg.userId);
    if (callState.peers.size === 0) {
      finalizeCallHistoryAndCleanup();
    }
  }

  // --- In-Call Controls ---
  els.toggleMicBtn.addEventListener('click', () => {
    if (!localStream || isOnHold) return;
    micEnabled = !micEnabled;
    localStream.getAudioTracks().forEach((tr) => {
      tr.enabled = micEnabled;
    });
    updateControlButtons();
  });

  els.toggleCamBtn.addEventListener('click', () => {
    if (!localStream || isOnHold) return;
    camEnabled = !camEnabled;
    localStream.getVideoTracks().forEach((tr) => {
      tr.enabled = camEnabled;
    });
    updateControlButtons();
  });

  els.toggleSpeakerBtn.addEventListener('click', () => {
    if (!callState) return;
    speakerEnabled = !speakerEnabled;
    try {
      window.KBKSAndroid?.setSpeakerphone?.(speakerEnabled);
    } catch {}
    updateControlButtons();
  });

  els.toggleHoldBtn.addEventListener('click', () => {
    if (!callState || !localStream) return;
    isOnHold = !isOnHold;
    const setAllAudioMuted = (muted) => {
      for (const p of callState.peers.values()) {
        if (p.videoEl) p.videoEl.muted = muted;
        if (p.audioEl) p.audioEl.muted = muted;
      }
    };

    if (isOnHold) {
      micEnabled = false;
      localStream.getAudioTracks().forEach((tr) => {
        tr.enabled = false;
      });
      setAllAudioMuted(true);
      if (callState.callType === 'video') {
        captureFrozenVideoFrame(els.localVideo, els.localFreezeCanvas, facingMode === 'user');
        camEnabled = false;
        localStream.getVideoTracks().forEach((tr) => {
          tr.enabled = false;
        });
      }
      setCallUiStatus(t('onHold'));
    } else {
      micEnabled = true;
      localStream.getAudioTracks().forEach((tr) => {
        tr.enabled = true;
      });
      setAllAudioMuted(false);
      if (callState.callType === 'video') {
        els.localFreezeCanvas.classList.add('hidden');
        camEnabled = true;
        localStream.getVideoTracks().forEach((tr) => {
          tr.enabled = true;
        });
      }
      const anyHeld = [...callState.peers.values()].some((p) => p.held);
      setCallUiStatus(anyHeld ? t('onHold') : t('connected'));
    }

    if (callState.roomId) {
      wsSend({ type: 'call-hold', toUserId: callState.primaryPeerId, held: isOnHold });
    } else {
      wsSend({ type: 'call-hold', toUserId: callState.primaryPeerId, held: isOnHold });
    }
    updateConferenceLayout();
    updateControlButtons();
  });

  els.flipCamBtn.addEventListener('click', async () => {
    if (!localStream || !callState || callState.callType !== 'video') return;
    const prevFacing = facingMode;
    const nextFacing = facingMode === 'user' ? 'environment' : 'user';
    const oldVideoTracks = localStream.getVideoTracks();
    const currentDeviceId = oldVideoTracks[0]?.getSettings?.()?.deviceId;

    oldVideoTracks.forEach((tr) => tr.stop());

    let newStream = null;
    try {
      newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: nextFacing, width: { ideal: 960, max: 1280 }, height: { ideal: 540, max: 720 } }
      });
    } catch {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cams = devices.filter((d) => d.kind === 'videoinput');
        const altCam = cams.find((d) => d.deviceId !== currentDeviceId);
        if (altCam) newStream = await navigator.mediaDevices.getUserMedia({ video: { deviceId: { exact: altCam.deviceId } } });
      } catch {}
    }

    if (!newStream) {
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
      for (const p of callState.peers.values()) {
        if (!p.pc) continue;
        const sender =
          p.pc.getSenders().find((s) => s.track && s.track.kind === 'video') ||
          p.pc.getSenders().find((s) => s.track === null);
        if (sender) await sender.replaceTrack(newVideoTrack);
      }
      localStream = new MediaStream([...localStream.getAudioTracks(), newVideoTrack]);
      els.localVideo.srcObject = localStream;
      els.localVideo.classList.toggle('mirrored', facingMode === 'user');
    }
  });

  // Local Device Recording (mixes ALL conference audio tracks!)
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
      ctx.createMediaStreamSource(new MediaStream(localStream.getAudioTracks())).connect(dest);
    }
    if (callState) {
      for (const p of callState.peers.values()) {
        if (p.stream && p.stream.getAudioTracks().length > 0) {
          ctx.createMediaStreamSource(new MediaStream(p.stream.getAudioTracks())).connect(dest);
        }
      }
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

    const firstPeer = callState ? [...callState.peers.values()][0] : null;
    const videoTrack = firstPeer?.stream?.getVideoTracks()?.[0] || localStream?.getVideoTracks()?.[0];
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
    const recorder = chosen
      ? new MediaRecorder(combinedStream, { mimeType: chosen.mime })
      : new MediaRecorder(combinedStream);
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
    const peerName = (callState.primaryPeerUsername || 'group').replace(/[^a-zA-Z0-9_-]/g, '');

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
      } catch {}
    }
  }

  els.recordCallBtn.addEventListener('click', () => {
    if (isRecording) stopCallRecording();
    else startCallRecording();
  });

  function finalizeCallHistoryAndCleanup() {
    if (callState) {
      const dur = callStartedAt > 0 ? Math.max(0, Math.floor((Date.now() - callStartedAt) / 1000)) : 0;
      addCallHistoryEntry({
        peerId: callState.primaryPeerId,
        peerUsername: callState.primaryPeerUsername,
        callType: callState.callType,
        direction: callState.direction,
        isConference: callState.isConference,
        participantCount: callState.peers.size + 1,
        durationSec: dur
      });
    }
    cleanupCallUI();
  }

  els.hangupBtn.addEventListener('click', () => {
    if (callState) {
      if (callState.roomId) {
        wsSend({ type: 'conf-leave', roomId: callState.roomId });
      } else {
        const msgType = els.hudStatus.textContent === t('ringing') ? 'call-cancel' : 'call-end';
        wsSend({ type: msgType, toUserId: callState.primaryPeerId });
      }
      finalizeCallHistoryAndCleanup();
    } else {
      cleanupCallUI();
    }
  });

  function cleanupCallUI() {
    stopCallRecording();
    stopRingtone();
    stopOutgoingRingback();
    stopMediaRelayFallback();
    earlyIceByPeer.clear();
    releaseWakeLock();
    clearTimeout(outgoingRingTimer);
    clearInterval(incomingRingCountdownTimer);
    if (callTimerInterval) {
      clearInterval(callTimerInterval);
      callTimerInterval = null;
    }
    callStartedAt = 0;
    if (callState) {
      for (const peerId of [...callState.peers.keys()]) removePeerEntry(peerId);
    }
    if (localStream) {
      localStream.getTracks().forEach((tr) => tr.stop());
      localStream = null;
    }
    els.localVideo.srcObject = null;
    els.remoteVideoGrid.innerHTML = '';
    els.audioStreamPool.innerHTML = '';
    els.audioParticipantsGrid.innerHTML = '';
    els.localFreezeCanvas.classList.add('hidden');
    els.peerHoldBanner.classList.add('hidden');
    els.confCountBadge.classList.add('hidden');
    els.addToCallModal.classList.add('hidden');
    isOnHold = false;
    isAcceptingCall = false;
    keepInGameActive = false;
    speakerEnabled = false;
    try {
      window.KBKSAndroid?.setSpeakerphone?.(false);
    } catch {}
    callState = null;
    pendingOffer = null;
    els.incomingCallOverlay.classList.add('hidden');
    els.activeCallOverlay.classList.add('hidden');
    try {
      window.KBKSAndroid?.onCallEnded?.();
    } catch {}
  }

  // =========================================================================
  // P2P CHAT & UNLIMITED DEVICE-TO-DEVICE FILE SHARING (Zero Server Storage)
  // =========================================================================
  function openChatDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open('kbks_pk_chats', 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('threads')) db.createObjectStore('threads');
        if (!db.objectStoreNames.contains('files')) db.createObjectStore('files');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function threadStorageKey(peerId) {
    return `t_${currentUser?.id || 0}_${Number(peerId)}`;
  }

  async function loadChatThreadLocal(peerId) {
    try {
      const db = await openChatDb();
      const list = await new Promise((resolve, reject) => {
        const tx = db.transaction('threads', 'readonly');
        const req = tx.objectStore('threads').get(threadStorageKey(peerId));
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => reject(req.error);
      });
      db.close();
      return list;
    } catch {
      return [];
    }
  }

  async function saveChatThreadLocal(peerId, list) {
    const db = await openChatDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('threads', 'readwrite');
      tx.objectStore('threads').put(list.slice(-300), threadStorageKey(peerId));
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }

  async function saveChatFileLocal(fileId, fileRecord) {
    const db = await openChatDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('files', 'readwrite');
      tx.objectStore('files').put(fileRecord, fileId);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }

  async function loadChatFileLocal(fileId) {
    try {
      const db = await openChatDb();
      const rec = await new Promise((resolve, reject) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').get(fileId);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      db.close();
      return rec;
    } catch {
      return null;
    }
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return `${bytes || 0} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }

  async function appendChatMessage(peerId, msgObj) {
    const list = await loadChatThreadLocal(peerId);
    const idx = list.findIndex((m) => m.id === msgObj.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...msgObj };
    else list.push(msgObj);
    await saveChatThreadLocal(peerId, list);
    if (activeChatPeer && activeChatPeer.id === Number(peerId)) {
      await renderChatMessages();
    }
  }

  async function markChatMsgStatus(peerId, msgId, status) {
    const list = await loadChatThreadLocal(peerId);
    const item = list.find((m) => m.id === msgId);
    if (!item || item.status === 'delivered') return;
    item.status = status;
    await saveChatThreadLocal(peerId, list);
    if (activeChatPeer && activeChatPeer.id === Number(peerId)) {
      await renderChatMessages();
    }
  }

  async function flushQueuedChatForPeer(peerId) {
    const friend = friendsState.friends.find((f) => f.id === Number(peerId));
    if (!friend || !friend.online) return;
    const list = await loadChatThreadLocal(peerId);
    for (const m of list) {
      if (m.mine && m.kind === 'text' && m.status === 'queued') {
        if (wsSend({ type: 'chat-text', toUserId: Number(peerId), msgId: m.id, text: m.text, ts: m.ts })) {
          m.status = 'sent';
        }
      }
    }
    await saveChatThreadLocal(peerId, list);
    if (activeChatPeer && activeChatPeer.id === Number(peerId)) renderChatMessages();
  }

  async function flushAllQueuedChatMessages() {
    for (const f of friendsState.friends) {
      if (f.online) await flushQueuedChatForPeer(f.id);
    }
  }

  function updateChatHeaderStatus() {
    if (!activeChatPeer) return;
    const f = friendsState.friends.find((x) => x.id === activeChatPeer.id);
    const pState = chatPeersMap.get(activeChatPeer.id);
    const isDcReady = Boolean(pState?.dc && pState.dc.readyState === 'open');
    const onlineTxt = f?.online ? t('online') : t('offline');
    const linkTxt = isDcReady ? t('chatP2PReady') : t('chatP2PWait');
    els.chatPeerStatus.textContent = `${onlineTxt} • ${linkTxt}`;
  }

  const chatBlobUrlCache = new Map();
  async function renderChatMessages() {
    if (!activeChatPeer) return;
    const list = await loadChatThreadLocal(activeChatPeer.id);
    if (list.length === 0) {
      els.chatMessagesList.innerHTML = `<div class="chat-empty">${escapeHtml(t('chatEmpty'))}</div>`;
      return;
    }

    const htmlParts = [];
    for (const m of list) {
      const cls = m.mine ? 'me' : 'peer';
      const timeTxt = formatHistoryTime(m.ts);
      const statusTxt = m.mine
        ? m.status === 'delivered'
          ? t('chatDelivered')
          : m.status === 'sent'
          ? t('chatSent')
          : t('chatQueued')
        : '';

      if (m.kind === 'file') {
        let imgHtml = '';
        if (m.mimeType?.startsWith('image/') && m.fileId && (m.progress === undefined || m.progress >= 100)) {
          if (!chatBlobUrlCache.has(m.fileId)) {
            const rec = await loadChatFileLocal(m.fileId);
            if (rec?.blob) chatBlobUrlCache.set(m.fileId, URL.createObjectURL(rec.blob));
          }
          const src = chatBlobUrlCache.get(m.fileId);
          if (src) imgHtml = `<img class="chat-img-preview" src="${src}" alt="${escapeHtml(m.fileName)}" />`;
        }
        const pct = typeof m.progress === 'number' && m.progress < 100 ? Math.round(m.progress) : 100;
        const barHtml =
          pct < 100
            ? `<div class="chat-progress-bar"><div class="chat-progress-fill" style="width:${pct}%"></div></div>`
            : `<button class="chat-save-btn pressable" type="button" data-save-chat-file="${escapeHtml(m.fileId)}">${escapeHtml(t('chatSaveBtn'))}</button>`;
        htmlParts.push(`
          <div class="chat-bubble-row ${cls}">
            <div class="chat-bubble">
              <div class="chat-file-card">
                ${imgHtml}
                <div class="chat-file-row">
                  <span>📄</span>
                  <div class="chat-file-meta">
                    <div class="chat-file-name">${escapeHtml(m.fileName)}</div>
                    <div class="chat-file-sub">${escapeHtml(formatBytes(m.fileSize))}${pct < 100 ? ` • ${pct}%` : ''}</div>
                  </div>
                </div>
                ${barHtml}
              </div>
            </div>
            <div class="chat-bubble-meta">${escapeHtml(timeTxt)}${statusTxt ? ` • ${escapeHtml(statusTxt)}` : ''}</div>
          </div>`);
      } else {
        htmlParts.push(`
          <div class="chat-bubble-row ${cls}">
            <div class="chat-bubble">${escapeHtml(m.text)}</div>
            <div class="chat-bubble-meta">${escapeHtml(timeTxt)}${statusTxt ? ` • ${escapeHtml(statusTxt)}` : ''}</div>
          </div>`);
      }
    }

    els.chatMessagesList.innerHTML = htmlParts.join('');
    els.chatMessagesList.scrollTop = els.chatMessagesList.scrollHeight;
  }

  async function openChatWithPeer(peerId, peerUsername) {
    activeChatPeer = { id: Number(peerId), username: peerUsername };
    unreadChatCounts.delete(Number(peerId));
    renderFriendsState();

    const disp = getDisplayName(peerId, peerUsername);
    els.chatPeerAvatar.textContent = getAvatarInitial(disp);
    els.chatPeerName.textContent = disp;
    updateChatHeaderStatus();
    els.chatTypingIndicator.classList.add('hidden');
    els.chatOverlay.classList.remove('hidden');
    await renderChatMessages();
    await flushQueuedChatForPeer(peerId);

    const f = friendsState.friends.find((x) => x.id === Number(peerId));
    if (f?.online && currentUser.id < Number(peerId)) {
      ensureChatDataChannel(Number(peerId), true).catch(() => {});
    }
  }

  els.chatBackBtn.addEventListener('click', () => {
    activeChatPeer = null;
    els.chatOverlay.classList.add('hidden');
  });

  els.chatCallAudioBtn.addEventListener('click', () => {
    if (!activeChatPeer) return;
    const p = { ...activeChatPeer };
    els.chatOverlay.classList.add('hidden');
    activeChatPeer = null;
    startOutgoingCall({ peerId: p.id, peerUsername: p.username, callType: 'audio' });
  });

  els.chatCallVideoBtn.addEventListener('click', () => {
    if (!activeChatPeer) return;
    const p = { ...activeChatPeer };
    els.chatOverlay.classList.add('hidden');
    activeChatPeer = null;
    startOutgoingCall({ peerId: p.id, peerUsername: p.username, callType: 'video' });
  });

  let typingSignalTimer = null;
  els.chatTextInput.addEventListener('input', () => {
    if (!activeChatPeer) return;
    wsSend({ type: 'chat-typing', toUserId: activeChatPeer.id, typing: true });
    clearTimeout(typingSignalTimer);
    typingSignalTimer = setTimeout(() => {
      if (activeChatPeer) wsSend({ type: 'chat-typing', toUserId: activeChatPeer.id, typing: false });
    }, 1500);
  });

  els.chatComposerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!activeChatPeer) return;
    const text = els.chatTextInput.value.trim();
    if (!text) return;
    els.chatTextInput.value = '';

    const peerId = activeChatPeer.id;
    const msgId = `txt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const ts = Date.now();
    const sent = wsSend({ type: 'chat-text', toUserId: peerId, msgId, text, ts });
    await appendChatMessage(peerId, {
      id: msgId,
      mine: true,
      kind: 'text',
      text,
      ts,
      status: sent ? 'sent' : 'queued'
    });
    wsSend({ type: 'chat-typing', toUserId: peerId, typing: false });
  });

  async function handleIncomingChatText(msg) {
    const peerId = Number(msg.fromUserId);
    await appendChatMessage(peerId, {
      id: msg.msgId || `in_${Date.now()}`,
      mine: false,
      kind: 'text',
      text: msg.text,
      ts: msg.ts || Date.now(),
      status: 'received'
    });
    wsSend({ type: 'chat-ack', toUserId: peerId, msgId: msg.msgId });
    if (!activeChatPeer || activeChatPeer.id !== peerId) {
      unreadChatCounts.set(peerId, (unreadChatCounts.get(peerId) || 0) + 1);
      renderFriendsState();
      showToast(`💬 ${getDisplayName(peerId, msg.fromUsername)}: ${msg.text.slice(0, 40)}`);
    }
  }

  // --- Unlimited Size WebRTC DataChannel File Transfer (Zero Server Bandwidth) ---
  const incomingFileTransfers = new Map(); // transferId -> { peerId, fileId, fileName, fileSize, mimeType, receivedBytes, chunks: [] }

  function setupDataChannelEvents(peerId, dc) {
    const pState = chatPeersMap.get(peerId);
    if (!pState) return;
    dc.binaryType = 'arraybuffer';
    dc.bufferedAmountLowThreshold = 262144;
    pState.dc = dc;

    dc.onopen = () => {
      pState.ready = true;
      updateChatHeaderStatus();
    };
    dc.onclose = () => {
      pState.ready = false;
      updateChatHeaderStatus();
    };

    dc.onmessage = async (ev) => {
      if (typeof ev.data === 'string') {
        let meta;
        try { meta = JSON.parse(ev.data); } catch { return; }
        if (meta.kind === 'file-meta') {
          incomingFileTransfers.set(meta.fileId, {
            peerId,
            fileId: meta.fileId,
            fileName: meta.fileName,
            fileSize: meta.fileSize,
            mimeType: meta.mimeType || 'application/octet-stream',
            receivedBytes: 0,
            chunks: []
          });
          await appendChatMessage(peerId, {
            id: meta.msgId,
            mine: false,
            kind: 'file',
            fileId: meta.fileId,
            fileName: meta.fileName,
            fileSize: meta.fileSize,
            mimeType: meta.mimeType || 'application/octet-stream',
            progress: 0,
            ts: Date.now(),
            status: 'received'
          });
        } else if (meta.kind === 'file-end') {
          const tx = incomingFileTransfers.get(meta.fileId);
          if (!tx) return;
          incomingFileTransfers.delete(meta.fileId);
          const fullBlob = new Blob(tx.chunks, { type: tx.mimeType });
          await saveChatFileLocal(tx.fileId, {
            fileId: tx.fileId,
            fileName: tx.fileName,
            mimeType: tx.mimeType,
            size: fullBlob.size,
            blob: fullBlob
          });
          await appendChatMessage(peerId, {
            id: meta.msgId,
            mine: false,
            kind: 'file',
            fileId: tx.fileId,
            fileName: tx.fileName,
            fileSize: tx.fileSize,
            mimeType: tx.mimeType,
            progress: 100,
            ts: Date.now(),
            status: 'received'
          });
          if (!activeChatPeer || activeChatPeer.id !== peerId) {
            unreadChatCounts.set(peerId, (unreadChatCounts.get(peerId) || 0) + 1);
            renderFriendsState();
            showToast(`📎 ${tx.fileName}`);
          }
        }
        return;
      }

      // Binary chunk payload: [4 bytes fileIdLen][fileId UTF-8][raw chunk bytes]
      const buf = new Uint8Array(ev.data);
      const idLen = buf[0] || 0;
      if (buf.length < 1 + idLen) return;
      const fileId = new TextDecoder().decode(buf.subarray(1, 1 + idLen));
      const chunkBytes = buf.subarray(1 + idLen);
      const tx = incomingFileTransfers.get(fileId);
      if (!tx) return;
      tx.chunks.push(chunkBytes);
      tx.receivedBytes += chunkBytes.byteLength;

      if (tx.fileSize > 0) {
        const pct = Math.min(99, Math.round((tx.receivedBytes / tx.fileSize) * 100));
        if (pct % 15 === 0) {
          const list = await loadChatThreadLocal(peerId);
          const item = list.find((m) => m.fileId === fileId);
          if (item && item.progress !== pct) {
            item.progress = pct;
            await saveChatThreadLocal(peerId, list);
            if (activeChatPeer?.id === peerId) renderChatMessages();
          }
        }
      }
    };
  }

  async function ensureChatDataChannel(peerId, createOfferNow) {
    let pState = chatPeersMap.get(peerId);
    if (pState?.dc && pState.dc.readyState === 'open') return pState.dc;

    if (!pState) {
      const iceServers = await getIceServers();
      const pc = new RTCPeerConnection({ iceServers });
      pState = { pc, dc: null, ready: false, pendingIce: [] };
      chatPeersMap.set(peerId, pState);

      pc.onicecandidate = (ev) => {
        if (ev.candidate) {
          wsSend({ type: 'chat-rtc-ice', toUserId: peerId, candidate: ev.candidate });
        }
      };
      pc.ondatachannel = (ev) => setupDataChannelEvents(peerId, ev.channel);
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
          chatPeersMap.delete(peerId);
          updateChatHeaderStatus();
        }
      };

      if (createOfferNow) {
        const dc = pc.createDataChannel('kbks-file', { ordered: true });
        setupDataChannelEvents(peerId, dc);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        wsSend({ type: 'chat-rtc-offer', toUserId: peerId, sdp: pc.localDescription });
      }
    }

    return new Promise((resolve, reject) => {
      if (pState.dc && pState.dc.readyState === 'open') return resolve(pState.dc);
      const timer = setTimeout(() => reject(new Error('P2P chat channel timeout')), 12000);
      const check = setInterval(() => {
        if (pState.dc && pState.dc.readyState === 'open') {
          clearInterval(check);
          clearTimeout(timer);
          resolve(pState.dc);
        }
      }, 150);
    });
  }

  async function handleChatRtcOffer(msg) {
    const peerId = Number(msg.fromUserId);
    if (chatPeersMap.has(peerId)) {
      try { chatPeersMap.get(peerId).pc.close(); } catch {}
      chatPeersMap.delete(peerId);
    }
    const iceServers = await getIceServers();
    const pc = new RTCPeerConnection({ iceServers });
    const pState = { pc, dc: null, ready: false, pendingIce: [] };
    chatPeersMap.set(peerId, pState);

    pc.onicecandidate = (ev) => {
      if (ev.candidate) wsSend({ type: 'chat-rtc-ice', toUserId: peerId, candidate: ev.candidate });
    };
    pc.ondatachannel = (ev) => setupDataChannelEvents(peerId, ev.channel);

    await pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    while (pState.pendingIce.length > 0) {
      await pc.addIceCandidate(new RTCIceCandidate(pState.pendingIce.shift())).catch(() => {});
    }
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    wsSend({ type: 'chat-rtc-answer', toUserId: peerId, sdp: pc.localDescription });
  }

  async function handleChatRtcAnswer(msg) {
    const pState = chatPeersMap.get(Number(msg.fromUserId));
    if (!pState?.pc) return;
    await pState.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
    while (pState.pendingIce.length > 0) {
      await pState.pc.addIceCandidate(new RTCIceCandidate(pState.pendingIce.shift())).catch(() => {});
    }
  }

  async function handleChatRtcIce(msg) {
    const pState = chatPeersMap.get(Number(msg.fromUserId));
    if (!pState || !msg.candidate) return;
    if (pState.pc.remoteDescription) {
      await pState.pc.addIceCandidate(new RTCIceCandidate(msg.candidate)).catch(() => {});
    } else {
      pState.pendingIce.push(msg.candidate);
    }
  }

  els.chatFileInput.addEventListener('change', async (e) => {
    if (!activeChatPeer) return;
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (files.length === 0) return;

    const peerId = activeChatPeer.id;
    let dc;
    try {
      dc = await ensureChatDataChannel(peerId, true);
    } catch {
      showToast(t('offline'));
      return;
    }

    const CHUNK_SIZE = 48 * 1024;
    for (const file of files) {
      const fileId = `f${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      const msgId = `fm_${fileId}`;
      await saveChatFileLocal(fileId, {
        fileId,
        fileName: file.name,
        mimeType: file.type || 'application/octet-stream',
        size: file.size,
        blob: file
      });
      await appendChatMessage(peerId, {
        id: msgId,
        mine: true,
        kind: 'file',
        fileId,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type || 'application/octet-stream',
        progress: 0,
        ts: Date.now(),
        status: 'sent'
      });

      dc.send(JSON.stringify({
        kind: 'file-meta',
        msgId,
        fileId,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type || 'application/octet-stream'
      }));

      const idBytes = new TextEncoder().encode(fileId);
      let offset = 0;
      let lastUiPct = 0;
      while (offset < file.size) {
        if (dc.bufferedAmount > 512 * 1024) {
          await new Promise((r) => {
            dc.onbufferedamountlow = () => {
              dc.onbufferedamountlow = null;
              r();
            };
            setTimeout(r, 120);
          });
        }
        const slice = await file.slice(offset, offset + CHUNK_SIZE).arrayBuffer();
        const packet = new Uint8Array(1 + idBytes.length + slice.byteLength);
        packet[0] = idBytes.length;
        packet.set(idBytes, 1);
        packet.set(new Uint8Array(slice), 1 + idBytes.length);
        dc.send(packet.buffer);
        offset += slice.byteLength;

        const pct = Math.min(99, Math.round((offset / Math.max(1, file.size)) * 100));
        if (pct - lastUiPct >= 10) {
          lastUiPct = pct;
          await appendChatMessage(peerId, {
            id: msgId,
            mine: true,
            kind: 'file',
            fileId,
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type || 'application/octet-stream',
            progress: pct,
            ts: Date.now(),
            status: 'sent'
          });
        }
      }

      dc.send(JSON.stringify({ kind: 'file-end', msgId, fileId }));
      await appendChatMessage(peerId, {
        id: msgId,
        mine: true,
        kind: 'file',
        fileId,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type || 'application/octet-stream',
        progress: 100,
        ts: Date.now(),
        status: 'delivered'
      });
    }
  });

  async function exportChatFileToDevice(fileId) {
    const rec = await loadChatFileLocal(fileId);
    if (!rec?.blob) return;
    const filename = rec.fileName || `kbks-file-${Date.now()}`;
    const mime = rec.mimeType || 'application/octet-stream';

    if (window.KBKSAndroid?.beginNativeFile) {
      try {
        const handle = window.KBKSAndroid.beginNativeFile(filename, mime);
        if (handle) {
          const CHUNK = 256 * 1024;
          for (let off = 0; off < rec.blob.size; off += CHUNK) {
            const slice = rec.blob.slice(off, off + CHUNK);
            const b64 = await blobToBase64(slice);
            window.KBKSAndroid.appendNativeFileChunk(handle, b64);
          }
          window.KBKSAndroid.finishNativeFile(handle, filename);
          return;
        }
      } catch {}
    }

    const url = URL.createObjectURL(rec.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  // --- Boot ---
  async function boot() {
    applyTheme(themePreference);
    applyLanguage(currentLang);
    await loadCustomRingtoneFromDevice();
    await loadMyTuneFromDevice();
    renderRingtoneList();
    renderMyTuneCard();
    loadApkDownloadCard();
    switchBottomTab('history');

    // Auto-start APK download when launched from "Download Update" in default browser
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autodownload') === '1' && !window.KBKSAndroid) {
        const a = document.createElement('a');
        a.href = '/download/apk';
        a.download = 'KBKS-PK.apk';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } catch {}

    // Consume any pending call acceptance passed from Android overlay before checking pending-call
    try {
      const nativeAcceptId = window.KBKSAndroid?.consumePendingAcceptCallerId?.();
      if (nativeAcceptId && nativeAcceptId > 0) {
        autoAcceptFromUserId = Number(nativeAcceptId);
        autoAcceptKeepInGame = Boolean(window.KBKSAndroid?.consumePendingKeepInGame?.());
        clearTimeout(autoAcceptExpireTimer);
        autoAcceptExpireTimer = setTimeout(() => {
          autoAcceptFromUserId = null;
          autoAcceptKeepInGame = false;
        }, 12000);
      }
    } catch {}

    if (!token) {
      showAuthScreen();
      return;
    }

    showAppScreen();
    renderFriendsState();
    renderCallHistory();
    connectWebSocket();
    checkPendingCallViaHttp();

    try {
      const { user } = await api('/api/auth/me');
      currentUser = user;
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      showAppScreen();
      await loadFriends();
    } catch (err) {
      if (err.status === 401) clearSession();
    }
  }

  boot();
})();
