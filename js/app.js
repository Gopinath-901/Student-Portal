(() => {
  'use strict';

  const ICON_PATHS = {
    home: 'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',
    user: 'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8m-8 4h8',
    wallet: 'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1m1 4h-5a2 2 0 0 0 0 4h5',
    calendar: 'M8 2v4m8-4v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
    book: 'M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2Zm0 0v15',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-3-11a4 4 0 0 1 0 8m-3-4a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    help: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-4 12a2 2 0 0 1-4 0',
    search: 'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    diag: 'M6 18 18 6M8 6h10v10',
    chevron: 'm9 18 6-6-6-6',
    cap: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v6',
    menu: 'M3 6h18M3 12h18M3 18h18',
    x: 'm6 6 12 12M6 18 18 6',
    clock: 'M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
    plus: 'M12 5v14M5 12h14',
    message: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-4a8.5 8.5 0 1 1 15.2-4.5Z',
    check: 'm5 12 4 4L19 6',
    refresh: 'M21 12a9 9 0 1 1-2.64-6.36L21 8m0-5v5h-5',
  };

  const NAV_ITEMS = [
    ['Dashboard', 'home'],
    ['My Profile', 'user'],
    ['Document Centre', 'file'],
    ['Payment Details', 'wallet'],
    ['Timetable & Exams', 'calendar'],
    ['Study Materials', 'book'],
    ['Faculty Directory', 'users'],
    ['Help & Support', 'help'],
  ];

  const VIEW_DESCRIPTIONS = {
    'My Profile': 'Your personal details and academic record.',
    'Document Centre': 'Find your records, request a copy, and track its progress.',
    'Payment Details': 'Review fees, payments, and receipts.',
    'Timetable & Exams': 'Plan your classes and check where to sit for exams.',
    'Study Materials': 'Find lecture notes and references by subject.',
    'Faculty Directory': 'Find your teachers and check when they’re available.',
    'Help & Support': 'Find answers or send a request to the college office.',
    'Notifications': 'Stay up to date with notices from your college.',
    'Messages': 'Read and reply to private conversations.',
    'Verification': 'Verify your registered phone number and college email ID to reset your password.',
  };

  const QUICK_ACCESS = [
    { view: 'Document Centre', title: 'Get documents', sub: 'Marksheets & certificates', icon: 'file', tone: 'blue' },
    { view: 'Timetable & Exams', title: 'Exam timetable', sub: 'Classes & exam schedule', icon: 'calendar', tone: 'orange' },
    { view: 'Study Materials', title: 'Study materials', sub: 'Notes, PDFs & references', icon: 'book', tone: 'green' },
    { view: 'Faculty Directory', title: 'Find faculty', sub: 'Staff & office hours', icon: 'users', tone: 'violet' },
  ];

  const FAQS = [
    ['Where can I find my exam seat?', 'Open Timetable & Exams, then choose Exam schedule. Your exam allotment will be updated 30 minutes before the exam starts.'],
    ['How do I replace a lost document?', 'Open Document Centre, choose New request, then select Replacement. Track progress in the Requests tab.'],
    ['Who can see my faculty messages?', 'Signed-in messages are visible only to the sender and recipient. Demo messages are not sent.'],
  ];

  const offsetISO = (days) => new Date(Date.now() + days * 86400000).toISOString();

  const DEMO_PROFILE = {
    id: 'demo',
    name: 'Arun Kumar',
    course: 'B.Sc. Computer Science',
    department: 'Computer Science',
    semester: '4',
    year: '2',
    registerNumber: '24BCS042',
    phone: '+91 98765 43210',
    email: 'arun.kumar@example.edu',
    fatherName: 'Ajay',
    fatherPhone: '+91 98450 22114',
    motherName: 'Kumari',
    motherPhone: '+91 98450 33118',
    bloodGroup: 'O+',
    address: 'No. 42, Anna Salai, Guindy, Chennai, Tamil Nadu – 600032',
  };

  const CAMPUS_DATA = [
    { id: 'e1', kind: 'Exam', title: 'Database Management Systems', subject: 'CS401', body: 'Internal Assessment II · Bring your college ID and hall ticket.', date: offsetISO(5), time: '10:00 AM – 12:00 PM', location: 'Block B · Room 204' },
    { id: 'e2', kind: 'Exam', title: 'Operating Systems', subject: 'CS402', body: 'Internal Assessment II · Arrive 20 minutes before the exam.', date: offsetISO(7), time: '10:00 AM – 12:00 PM', location: 'Block B · Room 206' },
    { id: 'e3', kind: 'Exam', title: 'Computer Networks', subject: 'CS403', body: 'Internal Assessment II.', date: offsetISO(9), time: '2:00 PM – 4:00 PM', location: 'Block C · Room 108' },
    { id: 'n1', kind: 'Notice', title: 'Hall allotment is now available', category: 'Examination Cell', body: 'Find your building, room and seat number in Timetable & Exams.', date: offsetISO(0) },
    { id: 'n2', kind: 'Notice', title: 'Semester fee reminder', category: 'Accounts Office', body: 'Review the fee breakdown and due date in Payment Details.', date: offsetISO(-1) },
    { id: 'n3', kind: 'Notice', title: 'New DBMS notes uploaded', category: 'Computer Science', body: 'Unit 4 revision notes are available under Study Materials.', date: offsetISO(-2) },
    { id: 'r1', kind: 'Resource', title: 'DBMS Unit 4 — Revision Notes', subject: 'Database Management Systems', department: 'Computer Science', semester: '4', type: 'Notes', category: 'Lecture notes', body: 'Normalization reduces duplicate data and update anomalies. Revise the difference between 1NF, 2NF and 3NF, then practise identifying candidate keys.' },
    { id: 'r2', kind: 'Resource', title: 'Operating Systems — Process Scheduling', subject: 'Operating Systems', department: 'Computer Science', semester: '4', type: 'PDF', category: 'PDF material', body: 'Review first-come first-served, shortest job first, and round-robin scheduling. Compare their average waiting times with a worked example.' },
    { id: 'r3', kind: 'Resource', title: 'Computer Networks — Reading Guide', subject: 'Computer Networks', department: 'Computer Science', semester: '4', type: 'Book', category: 'Reference book', body: 'Start with the OSI and TCP/IP models. Review how switches, routers and DNS servers work before moving on to subnetting.' },
    { id: 'f1', kind: 'Faculty', title: 'Dr. Priya Raman', subject: 'Database Management Systems', department: 'Computer Science', body: 'Associate Professor', officeHours: 'Mon, Wed · 11:00 AM–12:30 PM', outsideHours: 'Messages reviewed on weekdays', facultyAccount: 'f1' },
    { id: 'f2', kind: 'Faculty', title: 'Prof. Suresh Menon', subject: 'Operating Systems', department: 'Computer Science', body: 'Assistant Professor', officeHours: 'Tue, Thu · 2:00–3:00 PM', outsideHours: 'By appointment', facultyAccount: 'f2' },
    { id: 'c1', kind: 'Class', title: 'Database Management Systems', category: 'Monday', time: '9:00 AM – 10:00 AM', location: 'Block B · Room 204', body: 'Theory · Dr. Priya Raman' },
    { id: 'c2', kind: 'Class', title: 'Operating Systems', category: 'Monday', time: '10:00 AM – 11:00 AM', location: 'Block B · Room 206', body: 'Theory · Prof. Suresh Menon' },
    { id: 'c3', kind: 'Class', title: 'Computer Networks Lab', category: 'Tuesday', time: '11:00 AM – 1:00 PM', location: 'Block C · Lab 1', body: 'Practical session' },
  ];

  const SEMESTER_FEE_BREAKDOWN = [
    { name: 'Tuition Fee', category: 'Academic', amount: 10000 },
    { name: 'Laboratory Fee', category: 'Academic', amount: 1500 },
    { name: 'Library Fee', category: 'Academic', amount: 1000 },
    { name: 'Book & Study Material Fee', category: 'Academic', amount: 1200 },
    { name: 'Examination Fee', category: 'Examination', amount: 1500 },
    { name: 'Development & Infrastructure Fee', category: 'Campus', amount: 2000 },
    { name: 'Computer & Internet Fee', category: 'Campus', amount: 1000 },
    { name: 'Record Notebook & Stationery Fee', category: 'Academic', amount: 500 },
    { name: 'Sports & Cultural Fee', category: 'Student Life', amount: 600 },
    { name: 'Student Welfare & Association Fee', category: 'Student Life', amount: 400 },
    { name: 'University Registration / Affiliation Fee', category: 'University', amount: 500 },
    { name: 'Medical & Insurance Fee', category: 'Health & Safety', amount: 500 },
    { name: 'Placement & Training Fee', category: 'Career Support', amount: 800 },
  ];

  const sumBreakdown = (items = []) => items.reduce((acc, item) => acc + (item.amount || 0), 0);

  const formatBreakdownText = (items = []) =>
    items.map((item) => `${item.name}: ₹${item.amount.toLocaleString('en-IN')}`).join('\n');

  const SEMESTER_FEE_TOTAL = sumBreakdown(SEMESTER_FEE_BREAKDOWN);

  const ALL_SEMESTER_FEES = [
    { semester: 'Semester 1', status: 'Paid', amount: SEMESTER_FEE_TOTAL },
    { semester: 'Semester 2', status: 'Paid', amount: SEMESTER_FEE_TOTAL },
    { semester: 'Semester 3 (Current)', status: 'Pending', amount: SEMESTER_FEE_TOTAL },
    { semester: 'Semester 4', status: 'Upcoming', amount: SEMESTER_FEE_TOTAL },
    { semester: 'Semester 5', status: 'Upcoming', amount: SEMESTER_FEE_TOTAL },
    { semester: 'Semester 6', status: 'Upcoming', amount: SEMESTER_FEE_TOTAL },
  ];

  const RECORDS_DATA = [
    { id: 'd1', kind: 'Document', title: 'Semester 3 Marksheet', category: 'Marksheet', body: 'Sample academic record for Arun Kumar. Semester 3 result: Pass.' },
    { id: 'd2', kind: 'Document', title: 'Bonafide Certificate', category: 'Certificate', body: 'Sample certificate of enrolment for Arun Kumar.' },
    {
      id: 'p3',
      kind: 'Payment',
      title: 'Semester 3 Fees (Current Semester)',
      semester: '3',
      amount: SEMESTER_FEE_TOTAL,
      status: 'Pending',
      breakdown: SEMESTER_FEE_BREAKDOWN,
      body: `${formatBreakdownText(SEMESTER_FEE_BREAKDOWN)}\nTotal: ₹${SEMESTER_FEE_TOTAL.toLocaleString('en-IN')}`,
      date: offsetISO(14),
    },
    {
      id: 'p2',
      kind: 'Payment',
      title: 'Semester 2 Fees',
      semester: '2',
      amount: SEMESTER_FEE_TOTAL,
      status: 'Paid',
      breakdown: SEMESTER_FEE_BREAKDOWN,
      body: `${formatBreakdownText(SEMESTER_FEE_BREAKDOWN)}\nTotal: ₹${SEMESTER_FEE_TOTAL.toLocaleString('en-IN')}`,
      date: offsetISO(-182),
      transaction: 'DEMO-240028',
    },
    {
      id: 'p1',
      kind: 'Payment',
      title: 'Semester 1 Fees',
      semester: '1',
      amount: SEMESTER_FEE_TOTAL,
      status: 'Paid',
      breakdown: SEMESTER_FEE_BREAKDOWN,
      body: `${formatBreakdownText(SEMESTER_FEE_BREAKDOWN)}\nTotal: ₹${SEMESTER_FEE_TOTAL.toLocaleString('en-IN')}`,
      date: offsetISO(-365),
      transaction: 'DEMO-240011',
    },
    { id: 'a1', kind: 'Allotment', title: 'Database Management Systems', body: 'Use the east entrance. Carry your hall ticket and college ID.', location: 'Block B · Room 204', seat: 'B–24' },
    { id: 'g1', kind: 'Academic', title: 'Semester 3', body: 'Result: Pass · SGPA: 8.4\nStudent: Arun Kumar (24BCS042)\nCourse: B.Sc. Computer Science\nDepartment: Computer Science' },
    { id: 'g2', kind: 'Academic', title: 'Semester 2', body: 'Result: Pass · SGPA: 8.1\nStudent: Arun Kumar (24BCS042)\nCourse: B.Sc. Computer Science\nDepartment: Computer Science' },
    { id: 'g3', kind: 'Academic', title: 'Semester 1', body: 'Result: Pass · SGPA: 7.9\nStudent: Arun Kumar (24BCS042)\nCourse: B.Sc. Computer Science\nDepartment: Computer Science' },
  ];

  const DEFAULT_REQUESTS = [
    { id: 'REQ-1042', kind: 'Replacement', title: 'Bonafide Certificate', body: 'Replacement copy requested.', status: 'In review', createdAt: offsetISO(-3) },
  ];

  const STORAGE_KEY = 'campuslink_student_portal_v1';

  const loadPersisted = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };

  const persisted = loadPersisted();

  const state = {
    view: 'Dashboard',
    tab: '',
    query: '',
    department: '',
    semester: '',
    subject: '',
    materialType: '',
    mobileOpen: false,
    modal: null,
    error: '',
    notice: '',
    session: persisted?.session ?? null,
    requests: Array.isArray(persisted?.requests) ? persisted.requests : [...DEFAULT_REQUESTS],
    messages: Array.isArray(persisted?.messages) ? persisted.messages : [],
    seen: Array.isArray(persisted?.seen) ? persisted.seen : [],
    examNotifPref: persisted?.examNotifPref ?? null,
    allotmentReminderSet: Boolean(persisted?.allotmentReminderSet),
    allotmentUpdated: Boolean(persisted?.allotmentUpdated),
    examPopupShown: false,
    navHistory: [{ view: 'Dashboard', tab: '' }],
    navHistoryIndex: 0,
    verifyPhone: '',
    verifyEmail: '',
    verifyOtpSent: false,
    verifyOtpCode: '',
    verifyOtpInput: '',
    verifyDemoHint: '',
  };

  let gestureToastTimer = null;

  let allotmentTimerId = null;

  const savePersisted = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          session: state.session,
          requests: state.requests,
          messages: state.messages,
          seen: state.seen,
          examNotifPref: state.examNotifPref,
          allotmentReminderSet: state.allotmentReminderSet,
          allotmentUpdated: state.allotmentUpdated,
        })
      );
    } catch {
      // Ignore storage quota or private mode failures
    }
  };

  const getAllotmentForExam = (exam) =>
    RECORDS_DATA.find((r) => r.kind === 'Allotment' && r.title === exam.title);

  const getExamRoomDisplay = (exam) => {
    if (!state.allotmentUpdated) return '-';
    const allotment = getAllotmentForExam(exam);
    if (allotment && allotment.location) {
      return allotment.seat ? `${allotment.location} · Seat ${allotment.seat}` : allotment.location;
    }
    return exam.location || '-';
  };

  const playNotificationRing = (doubleRing = true) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = doubleRing
        ? [
            { freq: 659.25, start: 0, dur: 0.16 },
            { freq: 880, start: 0.14, dur: 0.2 },
            { freq: 659.25, start: 0.42, dur: 0.16 },
            { freq: 880, start: 0.56, dur: 0.28 },
          ]
        : [
            { freq: 587.33, start: 0, dur: 0.14 },
            { freq: 880, start: 0.12, dur: 0.24 },
          ];
      notes.forEach(({ freq, start, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + start);
        osc.stop(ctx.currentTime + start + dur + 0.02);
      });
      setTimeout(() => ctx.close().catch(() => {}), 1100);
    } catch {
      // Audio playback blocked or unavailable
    }
  };

  const sendBrowserNotification = (title, body) => {
    try {
      if (typeof Notification === 'undefined') return;
      if (Notification.permission === 'granted') {
        new Notification(title, { body });
      }
    } catch {
      // Browser notifications unavailable
    }
  };

  const clearAllotmentWatcher = () => {
    if (allotmentTimerId !== null) {
      clearTimeout(allotmentTimerId);
      allotmentTimerId = null;
    }
  };

  const scheduleAllotmentWatcher = () => {
    clearAllotmentWatcher();
    if (!state.allotmentReminderSet) return;
    const nextExam = getExams()[0];
    if (!nextExam || !nextExam.date) return;
    const examStartMs = new Date(nextExam.date).getTime();
    const updateMs = examStartMs - 30 * 60 * 1000;
    const delay = updateMs - Date.now();
    // Only schedule within safe setTimeout bounds (~24.8 days)
    if (delay > 0 && delay < 2147483000) {
      allotmentTimerId = setTimeout(() => {
        state.allotmentUpdated = true;
        savePersisted();
        render();
        playNotificationRing(true);
        sendBrowserNotification(
          'Exam Allotment Updated',
          `Your exam allotment for ${nextExam.title} is now updated.`
        );
        setNotice(`Allotment updated for ${nextExam.title}! Your room numbers are now shown in Exam schedule.`);
        allotmentTimerId = null;
      }, delay);
    }
  };

  // DOM References
  const els = {
    sidebar: document.getElementById('portal-nav'),
    overlay: document.getElementById('nav-overlay'),
    menuBtn: document.getElementById('menu-btn'),
    navBackBtn: document.getElementById('nav-back-btn'),
    gestureToast: document.getElementById('gesture-toast'),
    workspaceNavList: document.getElementById('workspace-nav-list'),
    supportNavList: document.getElementById('support-nav-list'),
    sidebarAvatar: document.getElementById('sidebar-avatar'),
    sidebarName: document.getElementById('sidebar-name'),
    sidebarRole: document.getElementById('sidebar-role'),
    headerTitle: document.getElementById('header-title'),
    headerAvatar: document.getElementById('header-avatar'),
    searchTrigger: document.getElementById('search-trigger'),
    notifBtn: document.getElementById('notif-btn'),
    notifDot: document.getElementById('notif-dot'),
    statusBanner: document.getElementById('status-banner'),
    statusText: document.getElementById('status-text'),
    statusDismiss: document.getElementById('status-dismiss'),
    viewRoot: document.getElementById('view-root'),
    footerCaption: document.getElementById('footer-caption'),
    footerSignInBtn: document.getElementById('footer-signin-btn'),
    dialog: document.getElementById('portal-dialog'),
    dialogContent: document.getElementById('dialog-content'),
  };

  // Helpers
  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const icon = (name, size = 20, cls = '') =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="icon ${cls}"><path d="${ICON_PATHS[name] || ''}"/></svg>`;

  const tileIcon = (name, tone = 'blue') =>
    `<span class="tile-icon tone-${tone}">${icon(name, 20)}</span>`;

  const formatDate = (value, options = { day: 'numeric', month: 'short' }) => {
    if (!value) return 'Date to be announced';
    try {
      return new Intl.DateTimeFormat('en-IN', { ...options, timeZone: 'Asia/Kolkata' }).format(new Date(value));
    } catch {
      return 'Date to be announced';
    }
  };

  const formatMoney = (n = 0) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  const normalizePhone = (value) => {
    const digits = String(value || '').replace(/\D/g, '');
    return digits.length >= 10 ? digits.slice(-10) : digits;
  };

  const isRegisteredContactMatch = (phone, email) => {
    const profile = getProfile();
    const regPhone = normalizePhone(profile.phone);
    const regEmail = String(profile.email || '').trim().toLowerCase();
    const inputPhone = normalizePhone(phone);
    const inputEmail = String(email || '').trim().toLowerCase();
    return inputPhone.length === 10 && inputPhone === regPhone && inputEmail === regEmail;
  };

  const eyeClosedSvg = () => `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="eye-svg eye-svg-closed">
      <path d="M3 10.5c2.4 4.2 5.4 6 9 6s6.6-1.8 9-6"/>
      <path d="m6.5 14.5-1.5 2.5"/>
      <path d="M12 16.5v3"/>
      <path d="m17.5 14.5 1.5 2.5"/>
    </svg>
  `;

  const eyeOpenSvg = () => `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="eye-svg eye-svg-open">
      <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/>
      <circle cx="12" cy="12" r="3.2" class="eye-iris"/>
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" class="eye-pupil"/>
    </svg>
  `;

  const passwordToggleButtonHtml = (inputId, label) => `
    <button
      type="button"
      class="password-eye-btn"
      data-toggle-password="${esc(inputId)}"
      aria-label="Show ${esc(label)}"
      aria-pressed="false"
      title="Show ${esc(label)}"
    >
      ${eyeClosedSvg()}
      ${eyeOpenSvg()}
    </button>
  `;

  const getInitials = (name) =>
    String(name || 'AK')
      .replace(/^(Dr\.|Prof\.)\s+/, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] || '')
      .join('')
      .toUpperCase();

  const getProfile = () => (state.session ? { ...DEMO_PROFILE, ...state.session } : DEMO_PROFILE);
  const isDemo = () => !state.session;

  const getNotices = () => CAMPUS_DATA.filter((x) => x.kind === 'Notice');
  const getExams = () =>
    CAMPUS_DATA.filter((x) => x.kind === 'Exam').sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const getResources = () => CAMPUS_DATA.filter((x) => x.kind === 'Resource');
  const getFaculty = () => CAMPUS_DATA.filter((x) => x.kind === 'Faculty');

  const matchesQuery = (entry, q = state.query) => {
    const needle = String(q || '').trim().toLowerCase();
    if (!needle) return true;
    return `${entry.title} ${entry.body} ${entry.subject || ''} ${entry.department || ''} ${entry.category || ''}`
      .toLowerCase()
      .includes(needle);
  };

  const findEntryByKey = (kind, id) => {
    const all = [...CAMPUS_DATA, ...RECORDS_DATA, ...state.requests, ...state.messages];
    return all.find((x) => String(x.id) === String(id) && (!kind || x.kind === kind));
  };

  const downloadEntry = (entry) => {
    if (!entry) return;
    const text = [
      isDemo() ? 'SAMPLE — Not an official college document\n' : '',
      entry.title,
      '',
      entry.body,
      entry.transaction ? `\nTransaction: ${entry.transaction}` : '',
    ]
      .filter((line, idx) => line !== '' || idx === 2)
      .join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entry.title.replace(/[^\w -]/g, '').trim() || 'document'}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice(`Downloaded "${entry.title}".`);
  };

  const heroArtSvg = () => `
    <svg aria-hidden="true" viewBox="0 0 380 235" fill="none" class="hero-art">
      <defs>
        <linearGradient id="cover" x1="105" y1="126" x2="310" y2="198" gradientUnits="userSpaceOnUse">
          <stop stop-color="#9cc6ff"/>
          <stop offset="1" stop-color="#73a3fc"/>
        </linearGradient>
      </defs>
      <circle cx="236" cy="120" r="97" fill="#5679eb" fill-opacity=".46"/>
      <circle cx="236" cy="120" r="115" stroke="#a1b7ff" stroke-opacity=".4"/>
      <circle cx="236" cy="120" r="134" stroke="#a1b7ff" stroke-opacity=".2"/>
      <path d="m86 163 107-54 140 60-109 57z" fill="#193ba7" opacity=".45"/>
      <path d="m106 154 107-54 120 54v12l-110 53-117-50z" fill="#628cf8"/>
      <path d="m106 154 107-54 120 54-110 54z" fill="url(#cover)"/>
      <path d="m113 158 110 49 106-51v8l-106 51-110-49z" fill="#d8e6ff"/>
      <path d="m124 135 98-50 102 42v13l-101 50-99-42z" fill="#94b6ff"/>
      <path d="m124 135 98-50 102 42-101 50z" fill="#fbc37e"/>
      <path d="m132 140 91 37 96-47v8l-96 46-91-37z" fill="#fff0dc"/>
      <path d="m163 89 64-26 65 27-64 30z" fill="#142b75"/>
      <path d="M184 100v24c25 20 62 20 87-1v-23l-43 20z" fill="#253e99"/>
      <path d="m152 82 75-33 78 34-77 36z" fill="#adc7ff"/>
      <path d="m152 82 76 37 77-36v6l-77 37-76-37z" fill="#7197fa"/>
      <path d="m227 83 58 25v29" stroke="#ffcf84" stroke-width="3"/>
      <path d="M285 132c-4 1-5 8-6 13h12c-1-6-2-12-6-13Z" fill="#ffcf84"/>
      <circle cx="227" cy="83" r="4" fill="#fbd592"/>
      <path d="M117 72v20m-10-10h20m206 18v14m-7-7h14M315 43v24m-12-12h24M84 128v14m-7-7h14" stroke="#c2d4ff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="148" cy="45" r="3" fill="#ffcf84"/>
      <circle cx="346" cy="142" r="4" fill="#ffcf84"/>
    </svg>
  `;

  // Component Builders
  const navButtonHtml = (label, iconName) => {
    const active = state.view === label;
    return `<button type="button" class="nav-item${active ? ' is-active' : ''}" data-nav="${esc(label)}"${active ? ' aria-current="page"' : ''}>${icon(iconName, 19)}${esc(label)}</button>`;
  };

  const linkBtn = (label, to, tab = '') =>
    `<button type="button" class="btn-simple" data-nav="${esc(to)}" data-tab="${esc(tab)}">${esc(label)}${icon('arrow', 16)}</button>`;

  const detailBtn = (entry) =>
    `<button type="button" class="btn-simple" aria-label="View ${esc(entry.title)}" data-detail-id="${esc(entry.id)}" data-detail-kind="${esc(entry.kind)}">${icon('chevron', 17)}</button>`;

  const downloadBtn = (entry) =>
    `<button type="button" class="btn-simple" aria-label="Download ${esc(entry.title)}" data-download-id="${esc(entry.id)}" data-download-kind="${esc(entry.kind)}">${icon('download', 19)}</button>`;

  const badgeHtml = (label, paid = false) =>
    `<span class="badge${paid ? ' badge-paid' : ''}">${esc(label)}</span>`;

  const panelHtml = ({ title, iconName, actionHtml = '', bodyHtml }) => `
    <section class="card panel">
      <div class="panel-header">
        <h2 class="panel-title"><span class="panel-title-icon">${icon(iconName, 20)}</span>${esc(title)}</h2>
        ${actionHtml}
      </div>
      ${bodyHtml}
    </section>
  `;

  const rowHtml = ({ title, sub = '', iconName, tone = 'blue', actionHtml = '' }) => `
    <div class="list-row">
      ${tileIcon(iconName, tone)}
      <div class="row-body">
        <p class="row-title">${esc(title)}</p>
        ${sub ? `<div class="row-sub">${sub}</div>` : ''}
      </div>
      ${actionHtml ? `<div class="row-actions">${actionHtml}</div>` : ''}
    </div>
  `;

  const emptyHtml = (text) => `<p class="empty-state">${esc(text)}</p>`;

  const examListHtml = (entries) => {
    if (!entries.length) return emptyHtml('No exams scheduled here yet.');
    return entries
      .map(
        (x) => `
      <div class="exam-row">
        <div class="exam-date-tile">
          <span class="exam-date-month">${esc(x.date ? formatDate(x.date, { month: 'short' }) : 'TBA')}</span>
          ${x.date ? `<span class="exam-date-day">${esc(formatDate(x.date, { day: '2-digit' }))}</span>` : ''}
        </div>
        <div class="row-body">
          <p class="row-title">${esc(x.title)}</p>
          <p class="row-sub">${esc([x.subject, x.time].filter(Boolean).join(' · '))}</p>
        </div>
        ${detailBtn(x)}
      </div>`
      )
      .join('');
  };

  const examTableHtml = (entries) => {
    if (!entries.length) return emptyHtml('No exams scheduled here yet.');
    return `
      <div class="table-wrap">
        <table class="exam-table">
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Code</th>
              <th scope="col">Subject</th>
              <th scope="col">Time</th>
              <th scope="col">Room / Venue</th>
              <th scope="col" class="col-action">Details</th>
            </tr>
          </thead>
          <tbody>
            ${entries
              .map(
                (x) => `
              <tr>
                <td>
                  <div class="table-date">
                    <span class="table-date-main">${esc(x.date ? formatDate(x.date, { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBA')}</span>
                    ${x.date ? `<span class="table-date-day">${esc(formatDate(x.date, { weekday: 'short' }))}</span>` : ''}
                  </div>
                </td>
                <td><span class="exam-code-pill">${esc(x.subject || '—')}</span></td>
                <td>
                  <span class="table-subject">${esc(x.title)}</span>
                </td>
                <td class="table-muted">${esc(x.time || 'TBA')}</td>
                <td class="table-muted${!state.allotmentUpdated ? ' table-dash' : ''}"${!state.allotmentUpdated ? ' aria-label="Room not allotted yet"' : ''}>${esc(getExamRoomDisplay(x))}</td>
                <td class="col-action">${detailBtn(x)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  };

  const tabsHtml = (options) => {
    const activeTab = state.tab || options[0];
    return `<div class="view-tabs" role="tablist">${options
      .map((label, idx) => {
        const isSelected = activeTab === label;
        return `<button type="button" class="tab-btn${isSelected ? ' is-active' : ''}" aria-pressed="${isSelected}" data-set-tab="${idx === 0 ? '' : esc(label)}">${esc(label)}</button>`;
      })
      .join('')}</div>`;
  };

  const selectHtml = (label, filterKey, selectedValue, rawOptions) => {
    const unique = [...new Set(rawOptions.filter(Boolean))];
    return `
      <label class="field-label">${esc(label)}
        <select class="field" data-filter="${esc(filterKey)}">
          <option value="">All ${esc(label.toLowerCase())}s</option>
          ${unique
            .map(
              (opt) =>
                `<option value="${esc(opt)}"${selectedValue === opt ? ' selected' : ''}>${esc(opt)}</option>`
            )
            .join('')}
        </select>
      </label>
    `;
  };

  // Views
  const renderDashboard = () => {
    const profile = getProfile();
    const exams = getExams();
    const nowISO = new Date().toISOString();
    const todayKey = formatDate(nowISO, { year: 'numeric', month: '2-digit', day: '2-digit' });
    const upcoming = exams.filter(
      (x) => !x.date || formatDate(x.date, { year: 'numeric', month: '2-digit', day: '2-digit' }) === todayKey || x.date >= nowISO
    );
    const notices = getNotices();
    const docRequests = state.requests.filter((x) => x.kind !== 'Support' && x.kind !== 'Profile change');
    const faculty = getFaculty();

    const noticeIcons = ['calendar', 'wallet', 'book'];
    const noticeTones = ['orange', 'violet', 'green'];

    return `
      <section class="hero">
        ${heroArtSvg()}
        <div class="hero-content">
          <p class="hero-pill">${icon('cap', 15)}${esc(profile.semester ? `Semester ${profile.semester}` : 'Student workspace')}${profile.year ? ` · Year ${esc(profile.year)}` : ''}</p>
          <h1 id="page-heading" tabindex="-1" class="hero-title">Welcome back, ${esc(profile.name.split(' ')[0])}!</h1>
          <p class="hero-sub">Your classes, documents, and campus updates — all in one place.</p>
          <button type="button" class="hero-cta" data-nav="Timetable & Exams">View exam schedule ${icon('arrow', 16)}</button>
        </div>
      </section>

      <div class="section-head">
        <div>
          <h2 class="section-title">Quick access</h2>
          <p class="section-sub">Get straight to what you need.</p>
        </div>
        <span class="today-label">${icon('calendar', 16)}${esc(formatDate(nowISO, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }))}</span>
      </div>

      <div class="quick-grid">
        ${QUICK_ACCESS.map(
          (item) => `
          <button type="button" class="card quick-card" data-nav="${esc(item.view)}">
            <div class="quick-card-top">
              ${tileIcon(item.icon, item.tone)}
              <span class="quick-diag">${icon('diag', 17)}</span>
            </div>
            <p class="quick-title">${esc(item.title)}</p>
            <p class="quick-sub">${esc(item.sub)}</p>
          </button>`
        ).join('')}
      </div>

      <div class="dashboard-grid">
        ${panelHtml({
          title: 'Upcoming exams',
          iconName: 'calendar',
          actionHtml: linkBtn('Full schedule', 'Timetable & Exams'),
          bodyHtml: examListHtml(upcoming.slice(0, 3)),
        })}

        ${panelHtml({
          title: 'Latest updates',
          iconName: 'bell',
          actionHtml: linkBtn('View all', 'Notifications'),
          bodyHtml: notices.length
            ? notices
                .slice(0, 3)
                .map((x, i) =>
                  rowHtml({
                    title: x.title,
                    iconName: noticeIcons[i % 3],
                    tone: noticeTones[i % 3],
                    sub: esc(`${x.category || x.department || 'Campus'} · ${formatDate(x.date)}`),
                    actionHtml: detailBtn(x),
                  })
                )
                .join('')
            : emptyHtml('No campus notices yet.'),
        })}

        ${panelHtml({
          title: 'Recent document requests',
          iconName: 'file',
          actionHtml: linkBtn('Track requests', 'Document Centre', 'Requests'),
          bodyHtml: docRequests.length
            ? docRequests
                .slice(0, 2)
                .map((x) =>
                  rowHtml({
                    title: x.title,
                    sub: esc(x.kind),
                    iconName: 'file',
                    actionHtml: badgeHtml(x.status),
                  })
                )
                .join('')
            : emptyHtml('No document requests yet.'),
        })}

        ${panelHtml({
          title: 'Faculty office hours',
          iconName: 'users',
          actionHtml: linkBtn('Directory', 'Faculty Directory'),
          bodyHtml: faculty.length
            ? faculty
                .slice(0, 2)
                .map((x) =>
                  rowHtml({
                    title: x.title,
                    sub: esc(x.officeHours || ''),
                    iconName: 'clock',
                    tone: 'violet',
                    actionHtml: detailBtn(x),
                  })
                )
                .join('')
            : emptyHtml('No faculty listings yet.'),
        })}
      </div>
    `;
  };

  const renderPageHeader = (view) => `
    <div class="page-head">
      <button type="button" class="btn-simple back-btn" data-nav="Dashboard">Dashboard ${icon('chevron', 15)}</button>
      <h1 id="page-heading" tabindex="-1" class="page-title">${esc(view)}</h1>
      <p class="page-desc">${esc(VIEW_DESCRIPTIONS[view] || '')}</p>
    </div>
  `;

  const renderMyProfile = () => {
    const profile = getProfile();
    const academics = RECORDS_DATA.filter((x) => x.kind === 'Academic');
    const profileChanges = state.requests.filter((x) => x.kind === 'Profile change');
    const actionHtml = isDemo()
      ? `<button type="button" class="btn-primary" data-open-modal="login">College sign-in</button>`
      : `<button type="button" class="btn-simple" data-action="logout">Sign out</button>`;

    const fields = [
      ['Student name', profile.name],
      ['Register number', profile.registerNumber],
      ['Phone number', profile.phone],
      ['College email', profile.email],
      ['Department', profile.department],
      ['Course', profile.course],
      ['Academic year', profile.year],
      ['Semester', profile.semester],
    ];

    const additionalFields = [
      ['Father name', profile.fatherName],
      ['Father phone number', profile.fatherPhone],
      ['Mother name', profile.motherName],
      ['Mother phone number', profile.motherPhone],
      ['Blood group', profile.bloodGroup],
      ['Address', profile.address],
    ];

    return `
      ${panelHtml({
        title: 'Student Detail',
        iconName: 'user',
        actionHtml,
        bodyHtml: `<dl class="profile-grid profile-grid-student">${fields
          .map(
            ([label, value]) =>
              `<div class="profile-item"><dt>${esc(label)}</dt><dd>${esc(value || 'Not provided')}</dd></div>`
          )
          .join('')}</dl>`,
      })}
      <div class="stack-top">
        ${panelHtml({
          title: 'Academic records',
          iconName: 'cap',
          bodyHtml: academics.length
            ? academics
                .map((x) =>
                  rowHtml({
                    title: x.title,
                    sub: esc(x.body.split('\n')[0]),
                    iconName: 'cap',
                    actionHtml: downloadBtn(x),
                  })
                )
                .join('')
            : emptyHtml('No academic records posted yet.'),
        })}
      </div>
      <div class="stack-top">
        ${panelHtml({
          title: 'Additional Details',
          iconName: 'users',
          actionHtml: `<button type="button" class="btn-primary" data-open-modal="detail-change">${icon('plus', 16)}Request for change</button>`,
          bodyHtml: `
            <dl class="profile-grid">${additionalFields
              .map(
                ([label, value]) =>
                  `<div class="profile-item"><dt>${esc(label)}</dt><dd>${esc(value || 'Not provided')}</dd></div>`
              )
              .join('')}</dl>
            ${
              profileChanges.length
                ? `<div class="profile-requests">
                    <h3 class="profile-subhead">Change requests</h3>
                    ${profileChanges
                      .map((x) =>
                        rowHtml({
                          title: x.title,
                          sub: esc(`${formatDate(x.createdAt)} · #${x.id}`),
                          iconName: 'file',
                          tone: 'violet',
                          actionHtml: `${badgeHtml(x.status)}${detailBtn(x)}`,
                        })
                      )
                      .join('')}
                  </div>`
                : ''
            }
          `,
        })}
      </div>
    `;
  };

  const renderDocumentCentre = () => {
    const isRequests = state.tab === 'Requests';
    const items = isRequests
      ? state.requests.filter((x) => x.kind !== 'Support' && x.kind !== 'Profile change')
      : RECORDS_DATA.filter((x) => x.kind === 'Document');

    return `
      ${tabsHtml(['Documents', 'Requests'])}
      ${panelHtml({
        title: isRequests ? 'Request history' : 'My documents',
        iconName: 'file',
        actionHtml: `<button type="button" class="btn-primary" data-open-modal="request" data-request-kind="Missing document">${icon('plus', 16)}New request</button>`,
        bodyHtml: items.length
          ? items
              .map((x) =>
                rowHtml({
                  title: x.title,
                  sub: esc(isRequests ? `${x.kind} · #${x.id}` : x.category || ''),
                  iconName: 'file',
                  actionHtml: isRequests ? `${badgeHtml(x.status)}${detailBtn(x)}` : downloadBtn(x),
                })
              )
              .join('')
          : emptyHtml(isRequests ? 'No requests yet.' : 'No documents have been issued yet.'),
      })}
    `;
  };

  const feeBreakdownTableHtml = (items = [], total = 0, compact = false) => `
    <div class="fee-table-wrap${compact ? ' is-compact' : ''}">
      <table class="fee-table">
        <thead>
          <tr>
            <th scope="col">Fee Component</th>
            <th scope="col">Category</th>
            <th scope="col" class="col-amount">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${items
            .map(
              (item) => `
            <tr>
              <td class="fee-name">${esc(item.name)}</td>
              <td><span class="fee-cat-pill">${esc(item.category || 'General')}</span></td>
              <td class="col-amount fee-amt">${esc(formatMoney(item.amount || 0))}</td>
            </tr>`
            )
            .join('')}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colspan="2">Total</th>
            <td class="col-amount fee-total">${esc(formatMoney(total))}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  `;

  const overallSemestersTableHtml = () => {
    const overallTotal = ALL_SEMESTER_FEES.reduce((acc, s) => acc + s.amount, 0);
    const paidTotal = ALL_SEMESTER_FEES.filter((s) => s.status === 'Paid').reduce((acc, s) => acc + s.amount, 0);
    const pendingTotal = ALL_SEMESTER_FEES.filter((s) => s.status === 'Pending').reduce((acc, s) => acc + s.amount, 0);
    const upcomingTotal = ALL_SEMESTER_FEES.filter((s) => s.status === 'Upcoming').reduce((acc, s) => acc + s.amount, 0);

    return `
      <div class="fee-table-wrap fee-overall-wrap">
        <table class="fee-table">
          <thead>
            <tr>
              <th scope="col">Semester</th>
              <th scope="col">Status</th>
              <th scope="col" class="col-amount">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${ALL_SEMESTER_FEES.map((s) => {
              const isPaid = s.status === 'Paid';
              const isUpcoming = s.status === 'Upcoming';
              return `
                <tr>
                  <td class="fee-name">${esc(s.semester)}</td>
                  <td><span class="badge${isPaid ? ' badge-paid' : isUpcoming ? ' badge-neutral' : ''}">${esc(s.status)}</span></td>
                  <td class="col-amount fee-amt">${esc(formatMoney(s.amount))}</td>
                </tr>`;
            }).join('')}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colspan="2">Overall Fee (All 6 Semesters)</th>
              <td class="col-amount fee-total">${esc(formatMoney(overallTotal))}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div class="fee-overall-summary">
        <span><strong>Paid (Sem 1–2):</strong> ${esc(formatMoney(paidTotal))}</span>
        <span><strong>Pending Current Sem (Sem 3):</strong> ${esc(formatMoney(pendingTotal))}</span>
        <span><strong>Upcoming (Sem 4–6):</strong> ${esc(formatMoney(upcomingTotal))}</span>
      </div>
    `;
  };

  const renderPaymentDetails = () => {
    const payments = RECORDS_DATA.filter((x) => x.kind === 'Payment');
    const sumByStatus = (status) =>
      payments.filter((x) => x.status === status).reduce((acc, x) => acc + (x.amount || 0), 0);
    const overallTotal = ALL_SEMESTER_FEES.reduce((acc, s) => acc + s.amount, 0);

    return `
      <div class="kpi-grid kpi-grid-3">
        <div class="card kpi-card">
          <p class="kpi-label">Pending current sem (3rd semester) fee</p>
          <p class="kpi-value">${esc(formatMoney(sumByStatus('Pending')))}</p>
        </div>
        <div class="card kpi-card">
          <p class="kpi-label">Total paid (previous semesters)</p>
          <p class="kpi-value">${esc(formatMoney(sumByStatus('Paid')))}</p>
        </div>
        <div class="card kpi-card">
          <p class="kpi-label">Overall fee (all 6 semesters)</p>
          <p class="kpi-value">${esc(formatMoney(overallTotal))}</p>
        </div>
      </div>
      ${panelHtml({
        title: 'Fee breakdown & history',
        iconName: 'wallet',
        bodyHtml: payments.length
          ? `<div class="fee-history-list">${payments
              .map((x) => {
                const isPaid = x.status === 'Paid';
                const isCurrent = x.status === 'Pending';
                const dateLabel = x.date
                  ? `${isPaid ? 'Paid on' : 'Due by'} ${formatDate(x.date, { day: 'numeric', month: 'short', year: 'numeric' })}`
                  : '';
                const items = Array.isArray(x.breakdown) ? x.breakdown : [];
                return `
                  <div class="fee-history-card">
                    <div class="fee-history-head">
                      <div class="fee-history-title-group">
                        ${tileIcon('wallet', isPaid ? 'green' : 'orange')}
                        <div class="row-body">
                          <p class="row-title">${esc(x.title)}</p>
                          <p class="row-sub">${esc([dateLabel, x.transaction ? `Txn: ${x.transaction}` : ''].filter(Boolean).join(' · '))}</p>
                        </div>
                      </div>
                      <div class="fee-history-meta">
                        <span class="fee-history-total">${esc(formatMoney(x.amount || 0))}</span>
                        ${badgeHtml(x.status || 'Status not set', isPaid)}
                        <div class="row-actions">
                          ${detailBtn(x)}
                          ${isPaid ? downloadBtn(x) : ''}
                        </div>
                      </div>
                    </div>
                    ${
                      items.length
                        ? `<details class="fee-breakdown-details"${isCurrent ? ' open' : ''}>
                            <summary class="fee-breakdown-summary">
                              <span>Included fees (${items.length} items)</span>
                              <span class="fee-summary-hint">Show / hide breakdown</span>
                            </summary>
                            ${feeBreakdownTableHtml(items, x.amount || 0)}
                          </details>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}</div>`
          : emptyHtml('No payment entries yet.'),
      })}
      <div class="stack-top">
        ${panelHtml({
          title: 'Overall fee summary (all 6 semesters)',
          iconName: 'cap',
          bodyHtml: overallSemestersTableHtml(),
        })}
      </div>
    `;
  };

  const renderTimetableExams = () => {
    const tabs = tabsHtml(['Semester timetable', 'Exam schedule']);

    if (state.tab === 'Exam schedule') {
      return `
        ${tabs}
        ${panelHtml({
          title: 'Examination schedule',
          iconName: 'calendar',
          bodyHtml: examTableHtml(getExams()),
        })}
        <div class="allotment-notice${state.allotmentUpdated ? ' is-updated' : ''}" role="note" aria-live="polite">
          <p class="allotment-notice-text">
            ${icon(state.allotmentUpdated ? 'check' : 'bell', 18, 'allotment-notice-icon')}
            <span>${
              state.allotmentUpdated
                ? 'Your exam allotment has been updated. Your room numbers are now shown above.'
                : 'Your exam allotment will be updated 30 minutes before the exam starts.'
            }</span>
          </p>
          ${
            state.allotmentUpdated
              ? ''
              : `<button
                  type="button"
                  class="btn-reminder${state.allotmentReminderSet ? ' is-active' : ''}"
                  data-action="toggle-allotment-reminder"
                  aria-pressed="${state.allotmentReminderSet ? 'true' : 'false'}"
                >
                  ${icon(state.allotmentReminderSet ? 'check' : 'bell', 16)}
                  <span>${state.allotmentReminderSet ? 'Reminder Set' : 'Set Reminder'}</span>
                </button>`
          }
        </div>
      `;
    }

    const classes = CAMPUS_DATA.filter((x) => x.kind === 'Class');
    return `${tabs}${panelHtml({
      title: 'Weekly classes',
      iconName: 'calendar',
      bodyHtml: classes.length
        ? classes
            .map((x) =>
              rowHtml({
                title: x.title,
                sub: esc([x.category, x.time, x.location].filter(Boolean).join(' · ')),
                iconName: 'clock',
                actionHtml: detailBtn(x),
              })
            )
            .join('')
        : emptyHtml('No classes published yet.'),
    })}`;
  };

  const renderStudyMaterialsResults = () => {
    const filtered = getResources().filter(
      (x) =>
        matchesQuery(x) &&
        (!state.department || x.department === state.department) &&
        (!state.semester || x.semester === state.semester) &&
        (!state.subject || x.subject === state.subject) &&
        (!state.materialType || x.type === state.materialType)
    );
    return panelHtml({
      title: 'Resource library',
      iconName: 'book',
      bodyHtml: filtered.length
        ? filtered
            .map((x) =>
              rowHtml({
                title: x.title,
                iconName: 'book',
                tone: 'green',
                sub: esc([x.subject || 'General', x.type, x.category || 'Resource'].filter(Boolean).join(' · ')),
                actionHtml: `${detailBtn(x)}${downloadBtn(x)}`,
              })
            )
            .join('')
        : emptyHtml('No materials match these filters.'),
    });
  };

  const renderStudyMaterials = () => {
    const resources = getResources();
    return `
      <div class="filter-reset-row">
        <button
          type="button"
          class="btn-refresh"
          data-action="reset-materials-filters"
          aria-label="Refresh and reset all filters"
          title="Refresh and reset all filters"
        >
          ${icon('refresh', 18, 'refresh-icon')}
        </button>
      </div>
      <div class="card filter-bar filter-bar-materials">
        <label class="field-label">Search
          <input type="search" class="field" data-filter="query" value="${esc(state.query)}" placeholder="Search materials">
        </label>
        ${selectHtml('Department', 'department', state.department, resources.map((x) => x.department))}
        ${selectHtml('Semester', 'semester', state.semester, resources.map((x) => x.semester))}
        ${selectHtml('Subject', 'subject', state.subject, resources.map((x) => x.subject))}
        ${selectHtml('Type', 'materialType', state.materialType, ['Book', 'PDF', 'Notes'])}
      </div>
      <div id="filter-results">${renderStudyMaterialsResults()}</div>
    `;
  };

  const renderFacultyResults = () => {
    const filtered = getFaculty().filter(
      (x) => matchesQuery(x) && (!state.department || x.department === state.department)
    );
    return `
      <div class="faculty-toolbar">${linkBtn('Open messages', 'Messages')}</div>
      ${
        filtered.length
          ? `<div class="faculty-grid">${filtered
              .map(
                (x) => `
            <article class="card faculty-card">
              <div class="faculty-head">
                <span class="faculty-avatar">${esc(getInitials(x.title))}</span>
                <div>
                  <h2 class="faculty-name">${esc(x.title)}</h2>
                  <p class="faculty-role">${esc(x.body)}</p>
                </div>
              </div>
              <p class="faculty-subject">${esc(x.subject || x.department || '')}</p>
              <p class="faculty-hours">${icon('clock', 17)}${esc(x.officeHours || 'Office hours not listed')}</p>
              <p class="faculty-outside">${esc(x.outsideHours || 'Outside hours not listed')}</p>
              ${
                x.facultyAccount
                  ? `<button type="button" class="btn-primary faculty-action" data-open-modal="message" data-recipient="${esc(x.facultyAccount)}" data-recipient-name="${esc(x.title)}">${icon('message', 17)}Send message</button>`
                  : ''
              }
            </article>`
              )
              .join('')}</div>`
          : emptyHtml('No faculty match your search.')
      }
    `;
  };

  const renderFacultyDirectory = () => {
    const faculty = getFaculty();
    return `
      <div class="card filter-bar">
        <label class="field-label">Search
          <input type="search" class="field" data-filter="query" value="${esc(state.query)}" placeholder="Search name or subject">
        </label>
        ${selectHtml('Department', 'department', state.department, faculty.map((x) => x.department))}
      </div>
      <div id="filter-results">${renderFacultyResults()}</div>
    `;
  };

  const renderNotifications = () => {
    const notices = getNotices();
    return panelHtml({
      title: 'Campus notices',
      iconName: 'bell',
      bodyHtml: notices.length
        ? notices
            .map((x) =>
              rowHtml({
                title: x.title,
                sub: esc(`${x.category || x.department || 'Campus'} · ${formatDate(x.date)}`),
                iconName: 'bell',
                tone: 'orange',
                actionHtml: detailBtn(x),
              })
            )
            .join('')
        : emptyHtml('No notices yet.'),
    });
  };

  const renderMessages = () => {
    const profile = getProfile();
    return panelHtml({
      title: 'Message history',
      iconName: 'message',
      actionHtml: linkBtn('Find faculty', 'Faculty Directory'),
      bodyHtml: state.messages.length
        ? state.messages
            .map((x) =>
              rowHtml({
                title: x.title,
                sub: esc(`${x.owner === profile.id ? 'Sent' : 'Received'} · ${formatDate(x.createdAt)}`),
                iconName: 'message',
                actionHtml: `${detailBtn(x)}${
                  x.owner !== profile.id && x.owner
                    ? `<button type="button" class="btn-simple" data-open-modal="message" data-recipient="${esc(x.owner)}" data-reply-title="${esc(x.title)}">Reply</button>`
                    : ''
                }`,
              })
            )
            .join('')
        : emptyHtml('No messages yet.'),
    });
  };

  const renderHelpSupport = () => {
    const supportRequests = state.requests.filter((x) => x.kind === 'Support');
    return `
      ${panelHtml({
        title: 'Frequently asked questions',
        iconName: 'help',
        bodyHtml: FAQS.map(
          ([q, a]) => `
          <details class="faq-item">
            <summary class="faq-summary">${esc(q)}</summary>
            <p class="faq-answer">${esc(a)}</p>
          </details>`
        ).join(''),
      })}
      <div class="stack-top">
        ${panelHtml({
          title: 'Contact administration',
          iconName: 'message',
          actionHtml: `<button type="button" class="btn-primary" data-open-modal="request" data-request-kind="Support">Report an issue</button>`,
          bodyHtml: `
            <p class="support-intro">Send technical or administrative questions to the college office using this form.</p>
            ${supportRequests
              .map((x) =>
                rowHtml({
                  title: x.title,
                  sub: esc(x.kind),
                  iconName: 'help',
                  actionHtml: badgeHtml(x.status),
                })
              )
              .join('')}
          `,
        })}
      </div>
    `;
  };

  const renderVerification = () => {
    const profile = getProfile();
    const contactMatched = isRegisteredContactMatch(state.verifyPhone, state.verifyEmail);
    const otpMatched =
      state.verifyOtpSent &&
      state.verifyOtpCode &&
      String(state.verifyOtpInput || '').trim() === state.verifyOtpCode;

    const showContactError =
      !contactMatched &&
      normalizePhone(state.verifyPhone).length >= 10 &&
      String(state.verifyEmail || '').includes('@');

    const showOtpError =
      state.verifyOtpSent &&
      String(state.verifyOtpInput || '').trim().length === 6 &&
      !otpMatched;

    return `
      <div class="verify-wrap">
        ${panelHtml({
          title: 'Account Verification',
          iconName: 'user',
          bodyHtml: `
            <div class="verify-body">
              <p class="verify-hint">
                Registered demo contact: <strong>${esc(profile.phone)}</strong> · <strong>${esc(profile.email)}</strong>
              </p>

              <label class="field-label">Phone number
                <input
                  id="verify-phone-input"
                  type="tel"
                  class="field"
                  autocomplete="tel"
                  placeholder="Enter registered phone number"
                  value="${esc(state.verifyPhone)}"
                >
              </label>

              <label class="field-label">College email ID
                <input
                  id="verify-email-input"
                  type="email"
                  class="field"
                  autocomplete="email"
                  placeholder="Enter registered college email ID"
                  value="${esc(state.verifyEmail)}"
                >
              </label>

              <p id="verify-contact-error" class="verify-error" role="alert"${showContactError ? '' : ' hidden'}>
                Phone number and college email ID do not match our registered record.
              </p>

              <button
                id="get-otp-btn"
                type="button"
                class="btn-verify-sky${contactMatched ? ' is-ready' : ''}"
                data-action="send-verify-otp"
                ${contactMatched ? '' : 'disabled'}
              >
                ${icon('message', 17)}
                <span>${state.verifyOtpSent ? 'Resend OTP' : 'Get OTP'}</span>
              </button>

              <div id="verify-otp-section" class="verify-otp-section"${state.verifyOtpSent ? '' : ' hidden'}>
                <div class="verify-otp-sent-banner" role="status">
                  ${icon('check', 16)}
                  <span>OTP sent to <strong id="verify-otp-phone">${esc(state.verifyPhone || profile.phone)}</strong>${state.verifyDemoHint ? ` · Demo OTP: <strong id="verify-demo-code">${esc(state.verifyDemoHint)}</strong>` : ''}</span>
                </div>

                <label class="field-label">Enter OTP
                  <input
                    id="verify-otp-input"
                    type="text"
                    inputmode="numeric"
                    maxlength="6"
                    class="field verify-otp-input"
                    placeholder="Enter 6-digit OTP"
                    value="${esc(state.verifyOtpInput)}"
                  >
                </label>

                <p id="verify-otp-error" class="verify-error" role="alert"${showOtpError ? '' : ' hidden'}>
                  Incorrect OTP. Please enter the 6-digit code sent to your phone.
                </p>

                <button
                  id="verify-otp-enter-btn"
                  type="button"
                  class="btn-verify-sky${otpMatched ? ' is-ready' : ''}"
                  data-action="confirm-verify-otp"
                  ${otpMatched ? '' : 'disabled'}
                >
                  ${icon('check', 17)}
                  <span>Enter</span>
                </button>
              </div>
            </div>
          `,
        })}
      </div>
    `;
  };

  const renderCurrentView = () => {
    if (state.view === 'Dashboard') return renderDashboard();
    let body = '';
    switch (state.view) {
      case 'My Profile': body = renderMyProfile(); break;
      case 'Document Centre': body = renderDocumentCentre(); break;
      case 'Payment Details': body = renderPaymentDetails(); break;
      case 'Timetable & Exams': body = renderTimetableExams(); break;
      case 'Study Materials': body = renderStudyMaterials(); break;
      case 'Faculty Directory': body = renderFacultyDirectory(); break;
      case 'Notifications': body = renderNotifications(); break;
      case 'Messages': body = renderMessages(); break;
      case 'Help & Support': body = renderHelpSupport(); break;
      case 'Verification': body = renderVerification(); break;
      default: body = '';
    }
    return `${renderPageHeader(state.view)}${body}`;
  };

  // Shell Rendering
  const renderShell = () => {
    const profile = getProfile();
    const init = getInitials(profile.name);
    const unseen = getNotices().filter((x) => !state.seen.includes(String(x.id))).length;

    els.workspaceNavList.innerHTML = NAV_ITEMS.slice(0, 7).map(([l, i]) => navButtonHtml(l, i)).join('');
    els.supportNavList.innerHTML = navButtonHtml('Help & Support', 'help');

    els.sidebarAvatar.textContent = init;
    els.sidebarName.textContent = profile.name;
    els.sidebarRole.textContent = isDemo() ? 'Demo student' : profile.role || 'Student';
    els.headerTitle.textContent = state.view;
    els.headerAvatar.textContent = init;
    if (els.navBackBtn) {
      const showBack = state.view !== 'Dashboard' && state.navHistoryIndex > 0;
      els.navBackBtn.hidden = !showBack;
      els.navBackBtn.disabled = !showBack;
    }

    els.notifBtn.setAttribute('aria-label', `Notifications, ${unseen} unread`);
    els.notifDot.hidden = unseen === 0;

    els.sidebar.classList.toggle('is-open', state.mobileOpen);
    els.overlay.hidden = !state.mobileOpen;
    els.menuBtn.setAttribute('aria-expanded', String(state.mobileOpen));

    if (state.notice) {
      els.statusText.textContent = state.notice;
      els.statusBanner.hidden = false;
    } else {
      els.statusBanner.hidden = true;
    }

    els.footerCaption.textContent = isDemo()
      ? 'Demo workspace · Uses sample data. Changes are stored in this browser.'
      : 'CampusLink · Student workspace (local demo session)';
    els.footerSignInBtn.hidden = !isDemo();
  };

  const render = () => {
    renderShell();
    els.viewRoot.innerHTML = renderCurrentView();
  };

  // Dialog Modal Rendering
  const renderSearchResults = (q) => {
    const needle = String(q || '').trim().toLowerCase();
    const navMatches = NAV_ITEMS.filter(([label]) => label.toLowerCase().includes(needle));
    const entryMatches = needle
      ? [...CAMPUS_DATA, ...RECORDS_DATA]
          .filter((x) => (state.allotmentUpdated || x.kind !== 'Allotment') && matchesQuery(x, needle))
          .slice(0, 8)
      : [];

    if (!navMatches.length && !entryMatches.length) {
      return emptyHtml('No results found.');
    }

    return [
      ...navMatches.map(([label, ic]) =>
        rowHtml({
          title: label,
          iconName: ic,
          actionHtml: linkBtn('Open', label),
        })
      ),
      ...entryMatches.map((x) =>
        rowHtml({
          title: x.title,
          sub: esc(x.kind),
          iconName: 'search',
          actionHtml: detailBtn(x),
        })
      ),
    ].join('');
  };

  const renderDialog = () => {
    const modal = state.modal;
    if (!modal) {
      if (els.dialog.open) els.dialog.close();
      return;
    }

    let bodyHtml = '';

    if (modal.type === 'search') {
      bodyHtml = `
        <input id="modal-search-input" type="search" class="field" aria-label="Search anything" placeholder="Try timetable, marksheet, or DBMS" value="${esc(state.query)}">
        <div id="modal-search-results" class="dialog-search-results">${renderSearchResults(state.query)}</div>
      `;
    } else if (modal.type === 'detail' && modal.entry) {
      const e = modal.entry;
      const meta = [
        e.subject,
        e.date ? formatDate(e.date) : null,
        e.time,
        e.kind === 'Exam'
          ? `Room / Venue: ${getExamRoomDisplay(e)}`
          : e.kind === 'Allotment' && !state.allotmentUpdated
            ? 'Room / Venue: -'
            : e.location,
        e.seat && (e.kind !== 'Allotment' || state.allotmentUpdated) ? `Seat ${e.seat}` : null,
        e.officeHours,
        e.outsideHours,
        e.transaction ? `Transaction: ${e.transaction}` : null,
      ].filter(Boolean);

      const attachments = Array.isArray(e.attachments) ? e.attachments.filter((a) => a && a.file) : [];
      bodyHtml = `
        <div class="dialog-detail">
          ${
            e.kind === 'Payment' && Array.isArray(e.breakdown) && e.breakdown.length
              ? feeBreakdownTableHtml(e.breakdown, e.amount || sumBreakdown(e.breakdown), true)
              : `<p class="dialog-detail-body">${esc(e.body)}</p>`
          }
          ${e.status ? `<div>${badgeHtml(e.status, e.status === 'Paid')}</div>` : ''}
          ${meta.map((m) => `<p>${esc(m)}</p>`).join('')}
          ${
            attachments.length
              ? `<div class="detail-attachments">
                  <p class="detail-attach-title">Attachments</p>
                  <ul class="detail-attach-list">
                    ${attachments.map((a) => `<li><strong>${esc(a.label)}:</strong> ${esc(a.file)}</li>`).join('')}
                  </ul>
                </div>`
              : ''
          }
          ${e.kind === 'Notice' && e.id === 'n1' ? `<div>${linkBtn('View exam schedule', 'Timetable & Exams', 'Exam schedule')}</div>` : ''}
          ${e.kind === 'Document' || e.kind === 'Academic' || (e.kind === 'Payment' && e.status === 'Paid') || e.kind === 'Resource'
            ? `<div><button type="button" class="btn-primary" data-download-id="${esc(e.id)}" data-download-kind="${esc(e.kind)}">${icon('download', 17)}Download copy</button></div>`
            : ''}
        </div>
      `;
    } else if (modal.type === 'login') {
      bodyHtml = `
        <form id="dialog-form" class="dialog-form">
          <p class="dialog-copy">Sign in with any college email to preview the authenticated student session locally.</p>
          <label class="field-label">College email
            <input name="email" type="email" required autocomplete="username" value="${esc(DEMO_PROFILE.email)}" class="field">
          </label>
          <label class="field-label">Password
            <input name="password" type="password" required autocomplete="current-password" placeholder="Enter any password for demo" class="field">
          </label>
          ${state.error ? `<p role="alert" class="dialog-error">${esc(state.error)}</p>` : ''}
          <div class="login-modal-actions">
            <button type="submit" class="btn-primary dialog-submit">Sign in</button>
            <button type="button" class="btn-forgot-link" data-action="open-verification">Forgot password?</button>
          </div>
        </form>
      `;
    } else if (modal.type === 'reset-password') {
      bodyHtml = `
        <form id="dialog-form" class="dialog-form">
          <p class="dialog-hint">Identity verified! Create a new password below (demo session only).</p>
          <label class="field-label">New password
            <div class="password-field-wrap">
              <input id="new-password-input" name="newPassword" type="password" required minlength="6" autocomplete="new-password" placeholder="Enter new password" class="field password-input">
              ${passwordToggleButtonHtml('new-password-input', 'new password')}
            </div>
          </label>
          <label class="field-label">Confirm password
            <div class="password-field-wrap">
              <input id="confirm-password-input" name="confirmPassword" type="password" required minlength="6" autocomplete="new-password" placeholder="Re-enter new password" class="field password-input">
              ${passwordToggleButtonHtml('confirm-password-input', 'confirm password')}
            </div>
          </label>
          <p id="reset-password-error" class="dialog-error" role="alert"${state.error ? '' : ' hidden'}>${esc(state.error)}</p>
          <button type="submit" class="btn-primary dialog-submit btn-verify-sky is-ready">Update password</button>
        </form>
      `;
    } else if (modal.type === 'request') {
      const isSupport = modal.kind === 'Support';
      bodyHtml = `
        <form id="dialog-form" class="dialog-form">
          <p class="dialog-hint">Demo only. Saved locally in your browser — this won’t be sent to your college.</p>
          ${
            !isSupport
              ? `<label class="field-label">Request type
                  <select name="kind" class="field">
                    <option value="Missing document">Missing document</option>
                    <option value="Replacement">Replacement</option>
                  </select>
                </label>`
              : ''
          }
          <label class="field-label">${isSupport ? 'Subject' : 'Document name'}
            <input name="title" type="text" required maxlength="180" class="field" placeholder="${isSupport ? 'Describe your question briefly' : 'e.g. Semester 4 Bonafide Certificate'}">
          </label>
          <label class="field-label">Details
            <textarea name="body" rows="4" required maxlength="4000" class="field field-textarea" placeholder="Add any helpful context or reference numbers"></textarea>
          </label>
          ${state.error ? `<p role="alert" class="dialog-error">${esc(state.error)}</p>` : ''}
          <button type="submit" class="btn-primary dialog-submit">Submit request</button>
        </form>
      `;
    } else if (modal.type === 'detail-change') {
      bodyHtml = `
        <form id="dialog-form" class="dialog-form">
          <p class="dialog-hint">Demo only. Saved locally in your browser — attached files are stored by filename.</p>
          <input type="hidden" name="changeTarget" value="Address">
          <div class="field-label">What do you want to change?
            <div class="field field-readonly">Address</div>
          </div>
          <div id="address-proof-instruction" class="address-proof-hint">
            <p class="address-proof-hint-title">Upload any <strong>one</strong> of the following documents (photo image only):</p>
            <ul class="address-proof-hint-list">
              <li>Aadhaar Card</li>
              <li>Gas Bill</li>
            </ul>
          </div>
          <label class="field-label" id="new-details-label">New address details
            <textarea id="new-details-input" name="newDetails" rows="2" required maxlength="600" class="field field-textarea-sm" placeholder="Enter your updated residential address"></textarea>
          </label>
          <label class="field-label" id="photo-attachment-label"><span id="photo-attachment-title">Proof photo (Aadhaar Card or Gas Bill)</span> <span class="req-tag">(Required)</span>
            <input id="photo-attachment-input" name="photoAttachment" type="file" accept="image/*" required class="field file-field" data-file-label="photo-attachment-name">
            <span id="photo-attachment-name" class="file-meta">Upload one clear photo image (JPG or PNG only) of your Aadhaar Card or Gas Bill</span>
            <img id="photo-attachment-preview" class="photo-preview" alt="Selected photo preview" hidden>
          </label>
          <label class="field-label">Reason for the change
            <textarea id="reason-input" name="reason" rows="3" required maxlength="2000" class="field field-textarea" placeholder="Explain why your address needs to be updated"></textarea>
          </label>
          ${state.error ? `<p role="alert" class="dialog-error">${esc(state.error)}</p>` : ''}
          <button type="submit" class="btn-primary dialog-submit">Submit request</button>
        </form>
      `;
    } else if (modal.type === 'exam-popup') {
      bodyHtml = `
        <div class="exam-popup-body">
          <div class="exam-popup-icon" aria-hidden="true">${icon('bell', 28)}</div>
          <p class="exam-popup-message">Your exam starts on <strong>12/2/2027</strong>. Set notification, be prepared!</p>
          <p class="exam-popup-sub">Choose whether you would like to receive alerts and reminders before your exams begin.</p>
          <div class="exam-popup-actions">
            <button type="button" class="btn-exam-allow" data-action="exam-notif-allow">
              ${icon('bell', 17)}
              Allow Notification
            </button>
            <button type="button" class="btn-exam-deny" data-action="exam-notif-deny">
              ${icon('x', 17)}
              Not Allow
            </button>
          </div>
        </div>
      `;
    } else if (modal.type === 'message') {
      bodyHtml = `
        <form id="dialog-form" class="dialog-form">
          <p class="dialog-hint">Demo only. Saved locally in Messages — no email will be sent.</p>
          <label class="field-label">Subject
            <input name="title" type="text" required maxlength="180" value="${esc(modal.replyTitle ? `Re: ${modal.replyTitle}` : '')}" class="field" placeholder="e.g. Question about Unit 4 Normalization">
          </label>
          <label class="field-label">Message
            <textarea name="body" rows="4" required maxlength="4000" class="field field-textarea" placeholder="Write your message..."></textarea>
          </label>
          ${state.error ? `<p role="alert" class="dialog-error">${esc(state.error)}</p>` : ''}
          <button type="submit" class="btn-primary dialog-submit">Send message</button>
        </form>
      `;
    }

    els.dialogContent.innerHTML = `
      <div class="dialog-head">
        <h2 id="dialog-heading" class="dialog-title">${esc(modal.title)}</h2>
        <button type="button" class="btn-simple" aria-label="Close dialog" data-close-modal>${icon('x', 20)}</button>
      </div>
      ${bodyHtml}
    `;

    if (!els.dialog.open) {
      els.dialog.showModal();
    }

    if (modal.type === 'search') {
      const searchInput = document.getElementById('modal-search-input');
      searchInput?.focus();
    }
  };

  // Actions
  const setNotice = (text) => {
    state.notice = text;
    renderShell();
  };

  const showGestureToast = (label) => {
    if (!els.gestureToast) return;
    els.gestureToast.textContent = label;
    els.gestureToast.hidden = false;
    els.gestureToast.classList.add('is-visible');
    if (gestureToastTimer) clearTimeout(gestureToastTimer);
    gestureToastTimer = setTimeout(() => {
      els.gestureToast.classList.remove('is-visible');
      gestureToastTimer = setTimeout(() => {
        if (!els.gestureToast.classList.contains('is-visible')) {
          els.gestureToast.hidden = true;
        }
      }, 200);
    }, 650);
  };

  const pushHistory = (view, tab = '') => {
    const current = state.navHistory[state.navHistoryIndex];
    if (current && current.view === view && current.tab === tab) return;
    state.navHistory = state.navHistory.slice(0, state.navHistoryIndex + 1);
    state.navHistory.push({ view, tab });
    state.navHistoryIndex = state.navHistory.length - 1;
  };

  const goBack = (fromGesture = false) => {
    if (state.navHistoryIndex <= 0) return false;
    state.navHistoryIndex -= 1;
    const target = state.navHistory[state.navHistoryIndex];
    navigate(target.view, target.tab, true);
    if (fromGesture) showGestureToast('← Back');
    return true;
  };

  const goForward = (fromGesture = false) => {
    if (state.navHistoryIndex >= state.navHistory.length - 1) return false;
    state.navHistoryIndex += 1;
    const target = state.navHistory[state.navHistoryIndex];
    navigate(target.view, target.tab, true);
    if (fromGesture) showGestureToast('Forward →');
    return true;
  };

  const navigate = (nextView, initialTab = '', fromHistory = false) => {
    if (!fromHistory) {
      pushHistory(nextView, initialTab);
    }
    state.view = nextView;
    state.tab = initialTab;
    state.query = '';
    state.department = '';
    state.semester = '';
    state.subject = '';
    state.materialType = '';
    state.mobileOpen = false;
    state.modal = null;
    state.error = '';

    if (nextView === 'Notifications') {
      state.seen = getNotices().map((x) => String(x.id));
      savePersisted();
    }

    renderDialog();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (nextView === 'Timetable & Exams' && !state.examPopupShown) {
      state.examPopupShown = true;
      openModal({
        type: 'exam-popup',
        title: 'Exam Notice',
      });
    } else {
      requestAnimationFrame(() => {
        const heading = document.getElementById('page-heading');
        heading?.focus();
      });
    }
  };

  const openModal = (modal) => {
    state.error = '';
    if (modal.type === 'search') state.query = '';
    state.modal = modal;
    renderDialog();
  };

  const closeModal = () => {
    state.modal = null;
    state.error = '';
    renderDialog();
  };

  // Event Listeners
  document.addEventListener('click', (event) => {
    const navTarget = event.target.closest('[data-nav]');
    if (navTarget) {
      event.preventDefault();
      navigate(navTarget.dataset.nav, navTarget.dataset.tab || '');
      return;
    }

    const tabTarget = event.target.closest('[data-set-tab]');
    if (tabTarget) {
      const nextTab = tabTarget.dataset.setTab || '';
      state.tab = nextTab;
      pushHistory(state.view, nextTab);
      render();
      return;
    }

    const detailTarget = event.target.closest('[data-detail-id]');
    if (detailTarget) {
      const entry = findEntryByKey(detailTarget.dataset.detailKind, detailTarget.dataset.detailId);
      if (entry) openModal({ type: 'detail', title: entry.title, entry });
      return;
    }

    const downloadTarget = event.target.closest('[data-download-id]');
    if (downloadTarget) {
      const entry = findEntryByKey(downloadTarget.dataset.downloadKind, downloadTarget.dataset.downloadId);
      downloadEntry(entry);
      return;
    }

    const modalTrigger = event.target.closest('[data-open-modal]');
    if (modalTrigger) {
      const type = modalTrigger.dataset.openModal;
      if (type === 'login') {
        openModal({ type: 'login', title: 'Sign in to CampusLink' });
      } else if (type === 'request') {
        const kind = modalTrigger.dataset.requestKind || 'Missing document';
        openModal({
          type: 'request',
          title: kind === 'Support' ? 'Report an issue' : 'Request a document',
          kind,
        });
      } else if (type === 'detail-change') {
        openModal({
          type: 'detail-change',
          title: 'Request for change',
        });
      } else if (type === 'message') {
        const recipientName = modalTrigger.dataset.recipientName;
        openModal({
          type: 'message',
          title: recipientName ? `Message ${recipientName}` : 'Reply to message',
          recipient: modalTrigger.dataset.recipient,
          replyTitle: modalTrigger.dataset.replyTitle || '',
        });
      }
      return;
    }

    if (event.target.closest('[data-close-modal]')) {
      closeModal();
      return;
    }

    const eyeToggle = event.target.closest('[data-toggle-password]');
    if (eyeToggle) {
      const input = document.getElementById(eyeToggle.dataset.togglePassword);
      if (input) {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        eyeToggle.classList.toggle('is-visible', show);
        eyeToggle.setAttribute('aria-pressed', String(show));
        const label = input.id === 'confirm-password-input' ? 'confirm password' : 'new password';
        const nextText = show ? `Hide ${label}` : `Show ${label}`;
        eyeToggle.setAttribute('aria-label', nextText);
        eyeToggle.setAttribute('title', nextText);
        eyeToggle.classList.remove('is-blinking');
        void eyeToggle.offsetWidth;
        eyeToggle.classList.add('is-blinking');
        input.focus({ preventScroll: true });
      }
      return;
    }

    const actionTarget = event.target.closest('[data-action]');
    if (actionTarget) {
      const action = actionTarget.dataset.action;
      if (action === 'logout') {
        state.session = null;
        savePersisted();
        navigate('Dashboard');
        setNotice('Signed out. You are viewing the demo.');
      } else if (action === 'open-verification') {
        state.verifyPhone = '';
        state.verifyEmail = '';
        state.verifyOtpSent = false;
        state.verifyOtpCode = '';
        state.verifyOtpInput = '';
        state.verifyDemoHint = '';
        navigate('Verification');
      } else if (action === 'send-verify-otp') {
        if (!isRegisteredContactMatch(state.verifyPhone, state.verifyEmail)) return;
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        state.verifyOtpSent = true;
        state.verifyOtpCode = otp;
        state.verifyOtpInput = '';
        state.verifyDemoHint = otp;
        playNotificationRing(false);
        sendBrowserNotification(
          'CampusLink Verification OTP',
          `Your OTP is ${otp}. Enter it on the Verification page.`
        );
        render();
        setNotice(`OTP sent to ${state.verifyPhone || getProfile().phone} (Demo OTP: ${otp}).`);
        requestAnimationFrame(() => {
          document.getElementById('verify-otp-input')?.focus();
        });
      } else if (action === 'confirm-verify-otp') {
        if (
          state.verifyOtpSent &&
          state.verifyOtpCode &&
          String(state.verifyOtpInput || '').trim() === state.verifyOtpCode
        ) {
          openModal({
            type: 'reset-password',
            title: 'Reset Password',
          });
        }
      } else if (action === 'exam-notif-allow') {
        state.examNotifPref = 'allowed';
        savePersisted();
        playNotificationRing(false);
        const finalizeAllow = (permStatus) => {
          closeModal();
          if (permStatus === 'denied') {
            setNotice('Notifications enabled inside CampusLink (browser notifications are blocked in browser settings).');
          } else {
            sendBrowserNotification('CampusLink Exam Alert', 'Notifications are set! Your exam starts on 12/2/2027. Be prepared.');
            setNotice('Notification allowed! You will be alerted before your exam starts on 12/2/2027.');
          }
        };
        if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
          Promise.resolve(Notification.requestPermission())
            .then((perm) => finalizeAllow(perm))
            .catch(() => finalizeAllow('granted'));
        } else {
          finalizeAllow(typeof Notification !== 'undefined' ? Notification.permission : 'unsupported');
        }
      } else if (action === 'exam-notif-deny') {
        state.examNotifPref = 'denied';
        savePersisted();
        closeModal();
        setNotice('Notifications not allowed. You can still use Set Reminder in Exam schedule anytime.');
      } else if (action === 'toggle-allotment-reminder') {
        const nextState = !state.allotmentReminderSet;
        state.allotmentReminderSet = nextState;
        savePersisted();
        if (nextState) {
          playNotificationRing(true);
          scheduleAllotmentWatcher();
          render();
          const finalizeReminder = () => {
            sendBrowserNotification(
              'CampusLink — Allotment Reminder Set',
              'We will ring and notify you when your exam allotment is updated 30 minutes before the exam starts.'
            );
            setNotice('Reminder set! You will hear a ring and receive a notification when your exam allotment is updated (30 minutes before the exam starts).');
          };
          if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
            Promise.resolve(Notification.requestPermission())
              .then(finalizeReminder)
              .catch(finalizeReminder);
          } else {
            finalizeReminder();
          }
        } else {
          clearAllotmentWatcher();
          render();
          setNotice('Exam allotment reminder turned off.');
        }
      } else if (action === 'reset-materials-filters') {
        state.query = '';
        state.department = '';
        state.semester = '';
        state.subject = '';
        state.materialType = '';
        render();
        const refreshBtn = els.viewRoot.querySelector('.btn-refresh');
        if (refreshBtn) {
          refreshBtn.classList.add('is-spinning');
          refreshBtn.addEventListener('animationend', () => refreshBtn.classList.remove('is-spinning'), { once: true });
        }
      }
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;

    if (target.id === 'verify-phone-input' || target.id === 'verify-email-input') {
      if (target.id === 'verify-phone-input') state.verifyPhone = target.value;
      if (target.id === 'verify-email-input') state.verifyEmail = target.value;
      const matched = isRegisteredContactMatch(state.verifyPhone, state.verifyEmail);
      const getOtpBtn = document.getElementById('get-otp-btn');
      const contactErr = document.getElementById('verify-contact-error');
      if (getOtpBtn) {
        getOtpBtn.disabled = !matched;
        getOtpBtn.classList.toggle('is-ready', matched);
      }
      if (contactErr) {
        const showErr =
          !matched &&
          normalizePhone(state.verifyPhone).length >= 10 &&
          String(state.verifyEmail || '').includes('@');
        contactErr.hidden = !showErr;
      }
      return;
    }

    if (target.id === 'verify-otp-input') {
      const digitsOnly = target.value.replace(/\D/g, '').slice(0, 6);
      if (target.value !== digitsOnly) target.value = digitsOnly;
      state.verifyOtpInput = digitsOnly;
      const otpMatched =
        state.verifyOtpSent &&
        state.verifyOtpCode &&
        digitsOnly === state.verifyOtpCode;
      const enterBtn = document.getElementById('verify-otp-enter-btn');
      const otpErr = document.getElementById('verify-otp-error');
      if (enterBtn) {
        enterBtn.disabled = !otpMatched;
        enterBtn.classList.toggle('is-ready', otpMatched);
      }
      if (otpErr) {
        otpErr.hidden = !(digitsOnly.length === 6 && !otpMatched);
      }
      return;
    }

    if (target.id === 'modal-search-input') {
      state.query = target.value;
      const resultsEl = document.getElementById('modal-search-results');
      if (resultsEl) resultsEl.innerHTML = renderSearchResults(state.query);
      return;
    }

    const filterKey = target.dataset?.filter;
    if (filterKey === 'query') {
      state.query = target.value;
      const resultsEl = document.getElementById('filter-results');
      if (resultsEl) {
        resultsEl.innerHTML =
          state.view === 'Study Materials' ? renderStudyMaterialsResults() : renderFacultyResults();
      }
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;

    if (target.type === 'file' && target.dataset?.fileLabel) {
      const file = target.files && target.files[0];
      const metaEl = document.getElementById(target.dataset.fileLabel);
      if (metaEl) {
        metaEl.textContent = file
          ? `Selected: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`
          : 'No file selected';
        metaEl.classList.toggle('has-file', Boolean(file));
      }
      if (target.id === 'photo-attachment-input') {
        const previewEl = document.getElementById('photo-attachment-preview');
        if (previewEl) {
          if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = () => {
              previewEl.src = String(reader.result || '');
              previewEl.hidden = false;
            };
            reader.readAsDataURL(file);
          } else {
            previewEl.removeAttribute('src');
            previewEl.hidden = true;
          }
        }
      }
      return;
    }

    const filterKey = target.dataset?.filter;
    if (!filterKey || filterKey === 'query') return;

    state[filterKey] = target.value;
    const resultsEl = document.getElementById('filter-results');
    if (resultsEl) {
      resultsEl.innerHTML =
        state.view === 'Study Materials' ? renderStudyMaterialsResults() : renderFacultyResults();
    }
  });

  document.addEventListener('submit', (event) => {
    if (event.target.id !== 'dialog-form') return;
    event.preventDefault();
    const modal = state.modal;
    if (!modal) return;

    const formData = new FormData(event.target);
    const title = String(formData.get('title') || '').trim();
    const body = String(formData.get('body') || '').trim();

    if (modal.type === 'reset-password') {
      const newPassword = String(formData.get('newPassword') || '');
      const confirmPassword = String(formData.get('confirmPassword') || '');
      const errEl = document.getElementById('reset-password-error');
      if (newPassword.length < 6) {
        state.error = 'Password must be at least 6 characters long.';
        if (errEl) {
          errEl.textContent = state.error;
          errEl.hidden = false;
        }
        return;
      }
      if (newPassword !== confirmPassword) {
        state.error = 'New password and confirm password do not match.';
        if (errEl) {
          errEl.textContent = state.error;
          errEl.hidden = false;
        }
        return;
      }
      state.verifyPhone = '';
      state.verifyEmail = '';
      state.verifyOtpSent = false;
      state.verifyOtpCode = '';
      state.verifyOtpInput = '';
      state.verifyDemoHint = '';
      closeModal();
      navigate('Dashboard');
      setNotice('Password updated successfully (demo session). You can now sign in with your new password.');
      return;
    }

    if (modal.type === 'login') {
      const email = String(formData.get('email') || '').trim();
      const nameFromEmail = email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

      state.session = {
        ...DEMO_PROFILE,
        id: 'student-local',
        name: email === DEMO_PROFILE.email ? DEMO_PROFILE.name : nameFromEmail || DEMO_PROFILE.name,
        email: email || DEMO_PROFILE.email,
        role: 'Student',
      };
      savePersisted();
      navigate('Dashboard');
      setNotice('Signed in (demo session).');
      return;
    }

    if (modal.type === 'request') {
      const kind = String(formData.get('kind') || modal.kind || 'Missing document');
      state.requests.unshift({
        id: `DEMO-${Date.now().toString().slice(-4)}`,
        kind,
        title,
        body,
        status: 'Submitted',
        createdAt: new Date().toISOString(),
      });
      savePersisted();
      navigate(kind === 'Support' ? 'Help & Support' : 'Document Centre', kind === 'Support' ? '' : 'Requests');
      setNotice('Request added to this demo session.');
      return;
    }

    if (modal.type === 'detail-change') {
      const newDetails = String(formData.get('newDetails') || '').trim();
      const reason = String(formData.get('reason') || '').trim();
      const photoFile = formData.get('photoAttachment');
      const fileName = (f) => (f && typeof f === 'object' && f.name ? f.name : '');

      const attachments = [
        { label: 'Address proof photo (Aadhaar Card / Gas Bill)', file: fileName(photoFile) },
      ].filter((a) => a.file);

      state.requests.unshift({
        id: `CHG-${Date.now().toString().slice(-4)}`,
        kind: 'Profile change',
        title: 'Update Address',
        body: `Requested details:\n${newDetails}\n\nReason for change:\n${reason}`,
        attachments,
        status: 'Submitted',
        createdAt: new Date().toISOString(),
      });
      savePersisted();
      navigate('My Profile');
      setNotice('Profile change request added to this demo session.');
      return;
    }

    if (modal.type === 'message') {
      const profile = getProfile();
      state.messages.unshift({
        id: `MSG-${Date.now()}`,
        kind: 'Message',
        title,
        body,
        recipient: modal.recipient,
        owner: profile.id,
        createdAt: new Date().toISOString(),
      });
      savePersisted();
      navigate('Messages');
      setNotice('Message added to this demo session. No email was sent.');
    }
  });

  // Mobile Menu & Controls
  els.menuBtn.addEventListener('click', () => {
    state.mobileOpen = !state.mobileOpen;
    renderShell();
  });

  if (els.navBackBtn) {
    els.navBackBtn.addEventListener('click', () => {
      goBack(false);
    });
  }

  // Gesture navigation: swipe left->right = undo (back), right->left = redo (forward)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let touchEligible = false;

  document.addEventListener(
    'touchstart',
    (event) => {
      if (els.dialog.open || state.mobileOpen || event.touches.length !== 1) {
        touchEligible = false;
        return;
      }
      const target = event.target;
      if (
        target.closest &&
        target.closest('input, textarea, select, .table-wrap, .fee-table-wrap, .view-tabs')
      ) {
        touchEligible = false;
        return;
      }
      const touch = event.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchStartTime = Date.now();
      touchEligible = true;
    },
    { passive: true }
  );

  document.addEventListener(
    'touchend',
    (event) => {
      if (!touchEligible || event.changedTouches.length !== 1) return;
      touchEligible = false;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      const dt = Date.now() - touchStartTime;
      if (dt > 650 || Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

      if (dx > 0) {
        goBack(true);
      } else {
        goForward(true);
      }
    },
    { passive: true }
  );

  // Desktop trackpad two-finger horizontal swipe navigation (with cooldown)
  let wheelAccumX = 0;
  let wheelResetTimer = null;
  let wheelCooldownUntil = 0;

  document.addEventListener(
    'wheel',
    (event) => {
      if (els.dialog.open || state.mobileOpen) return;
      if (Date.now() < wheelCooldownUntil) return;
      const target = event.target;
      if (
        target.closest &&
        target.closest('input, textarea, select, .table-wrap, .fee-table-wrap, .view-tabs')
      ) {
        return;
      }
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.4 || Math.abs(event.deltaX) < 4) {
        return;
      }
      wheelAccumX += event.deltaX;
      if (wheelResetTimer) clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        wheelAccumX = 0;
      }, 260);

      if (Math.abs(wheelAccumX) >= 90) {
        const swipeDir = wheelAccumX;
        wheelAccumX = 0;
        wheelCooldownUntil = Date.now() + 550;
        if (swipeDir < 0) {
          goBack(true);
        } else {
          goForward(true);
        }
      }
    },
    { passive: true }
  );

  // Desktop mouse drag swipe on blank areas (avoids interfering with text selection or buttons)
  let mouseStartX = 0;
  let mouseStartY = 0;
  let mouseStartTime = 0;
  let mouseEligible = false;

  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) {
      mouseEligible = false;
      return;
    }
    if (els.dialog.open || state.mobileOpen) {
      mouseEligible = false;
      return;
    }
    const target = event.target;
    if (
      target.closest &&
      target.closest(
        'button, a, input, textarea, select, label, summary, p, h1, h2, h3, td, th, dt, dd, span, strong, li, .table-wrap, .fee-table-wrap, .view-tabs'
      )
    ) {
      mouseEligible = false;
      return;
    }
    mouseStartX = event.clientX;
    mouseStartY = event.clientY;
    mouseStartTime = Date.now();
    mouseEligible = true;
  });

  document.addEventListener('pointerup', (event) => {
    if (!mouseEligible || event.pointerType !== 'mouse') return;
    mouseEligible = false;
    const selection = window.getSelection ? window.getSelection().toString() : '';
    if (selection) return;
    const dx = event.clientX - mouseStartX;
    const dy = event.clientY - mouseStartY;
    const dt = Date.now() - mouseStartTime;
    if (dt > 700 || Math.abs(dx) < 100 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

    if (dx > 0) {
      goBack(true);
    } else {
      goForward(true);
    }
  });

  els.overlay.addEventListener('click', () => {
    state.mobileOpen = false;
    renderShell();
  });

  els.searchTrigger.addEventListener('click', () => {
    openModal({ type: 'search', title: 'Search CampusLink' });
  });

  els.statusDismiss.addEventListener('click', () => {
    state.notice = '';
    renderShell();
  });

  els.footerSignInBtn.addEventListener('click', () => {
    openModal({ type: 'login', title: 'Sign in to CampusLink' });
  });

  // Backdrop click close for native dialog
  els.dialog.addEventListener('click', (event) => {
    if (event.target === els.dialog) closeModal();
  });

  els.dialog.addEventListener('close', () => {
    state.modal = null;
    state.error = '';
  });

  // Keyboard shortcuts (Ctrl/Cmd + K and Escape for mobile drawer)
  window.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openModal({ type: 'search', title: 'Search CampusLink' });
    } else if (event.key === 'Escape' && state.mobileOpen) {
      state.mobileOpen = false;
      renderShell();
    }
  });

  // Initial Render
  if (state.allotmentReminderSet) {
    scheduleAllotmentWatcher();
  }
  render();
})();
