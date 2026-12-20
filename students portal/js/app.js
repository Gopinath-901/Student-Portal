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
  };

  const QUICK_ACCESS = [
    { view: 'Document Centre', title: 'Get documents', sub: 'Marksheets & certificates', icon: 'file', tone: 'blue' },
    { view: 'Timetable & Exams', title: 'Exam timetable', sub: 'Schedule & hall allotment', icon: 'calendar', tone: 'orange' },
    { view: 'Study Materials', title: 'Study materials', sub: 'Notes, PDFs & references', icon: 'book', tone: 'green' },
    { view: 'Faculty Directory', title: 'Find faculty', sub: 'Staff & office hours', icon: 'users', tone: 'violet' },
  ];

  const FAQS = [
    ['Where can I find my exam seat?', 'Open Timetable & Exams, then choose Hall allotment.'],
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
    { id: 'r1', kind: 'Resource', title: 'DBMS Unit 4 — Revision Notes', subject: 'Database Management Systems', department: 'Computer Science', semester: '4', category: 'Lecture notes', body: 'Normalization reduces duplicate data and update anomalies. Revise the difference between 1NF, 2NF and 3NF, then practise identifying candidate keys.' },
    { id: 'r2', kind: 'Resource', title: 'Operating Systems — Process Scheduling', subject: 'Operating Systems', department: 'Computer Science', semester: '4', category: 'PDF material', body: 'Review first-come first-served, shortest job first, and round-robin scheduling. Compare their average waiting times with a worked example.' },
    { id: 'r3', kind: 'Resource', title: 'Computer Networks — Reading Guide', subject: 'Computer Networks', department: 'Computer Science', semester: '4', category: 'Reference book', body: 'Start with the OSI and TCP/IP models. Review how switches, routers and DNS servers work before moving on to subnetting.' },
    { id: 'f1', kind: 'Faculty', title: 'Dr. Priya Raman', subject: 'Database Management Systems', department: 'Computer Science', body: 'Associate Professor', officeHours: 'Mon, Wed · 11:00 AM–12:30 PM', outsideHours: 'Messages reviewed on weekdays', facultyAccount: 'f1' },
    { id: 'f2', kind: 'Faculty', title: 'Prof. Suresh Menon', subject: 'Operating Systems', department: 'Computer Science', body: 'Assistant Professor', officeHours: 'Tue, Thu · 2:00–3:00 PM', outsideHours: 'By appointment', facultyAccount: 'f2' },
    { id: 'c1', kind: 'Class', title: 'Database Management Systems', category: 'Monday', time: '9:00 AM – 10:00 AM', location: 'Block B · Room 204', body: 'Theory · Dr. Priya Raman' },
    { id: 'c2', kind: 'Class', title: 'Operating Systems', category: 'Monday', time: '10:00 AM – 11:00 AM', location: 'Block B · Room 206', body: 'Theory · Prof. Suresh Menon' },
    { id: 'c3', kind: 'Class', title: 'Computer Networks Lab', category: 'Tuesday', time: '11:00 AM – 1:00 PM', location: 'Block C · Lab 1', body: 'Practical session' },
  ];

  const RECORDS_DATA = [
    { id: 'd1', kind: 'Document', title: 'Semester 3 Marksheet', category: 'Marksheet', body: 'Sample academic record for Arun Kumar. Semester 3 result: Pass.' },
    { id: 'd2', kind: 'Document', title: 'Bonafide Certificate', category: 'Certificate', body: 'Sample certificate of enrolment for Arun Kumar.' },
    { id: 'p1', kind: 'Payment', title: 'Semester 4 Fees', amount: 12500, status: 'Pending', body: 'Tuition ₹10,000 · Laboratory ₹1,500 · Library ₹1,000', date: offsetISO(14) },
    { id: 'p2', kind: 'Payment', title: 'Semester 3 Fees', amount: 12500, status: 'Paid', body: 'Tuition ₹10,000 · Laboratory ₹1,500 · Library ₹1,000', date: offsetISO(-92), transaction: 'DEMO-240042' },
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
    mobileOpen: false,
    modal: null,
    error: '',
    notice: '',
    session: persisted?.session ?? null,
    requests: Array.isArray(persisted?.requests) ? persisted.requests : [...DEFAULT_REQUESTS],
    messages: Array.isArray(persisted?.messages) ? persisted.messages : [],
    seen: Array.isArray(persisted?.seen) ? persisted.seen : [],
  };

  const savePersisted = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          session: state.session,
          requests: state.requests,
          messages: state.messages,
          seen: state.seen,
        })
      );
    } catch {
      // Ignore storage quota or private mode failures
    }
  };

  // DOM References
  const els = {
    sidebar: document.getElementById('portal-nav'),
    overlay: document.getElementById('nav-overlay'),
    menuBtn: document.getElementById('menu-btn'),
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

  const renderPaymentDetails = () => {
    const payments = RECORDS_DATA.filter((x) => x.kind === 'Payment');
    const sumByStatus = (status) =>
      payments.filter((x) => x.status === status).reduce((acc, x) => acc + (x.amount || 0), 0);

    return `
      <div class="kpi-grid">
        <div class="card kpi-card">
          <p class="kpi-label">Pending fees</p>
          <p class="kpi-value">${esc(formatMoney(sumByStatus('Pending')))}</p>
        </div>
        <div class="card kpi-card">
          <p class="kpi-label">Total paid</p>
          <p class="kpi-value">${esc(formatMoney(sumByStatus('Paid')))}</p>
        </div>
      </div>
      ${panelHtml({
        title: 'Fee breakdown & history',
        iconName: 'wallet',
        bodyHtml: payments.length
          ? payments
              .map((x) =>
                rowHtml({
                  title: x.title,
                  sub: esc(`${formatMoney(x.amount || 0)} · ${x.status || 'Status not set'}`),
                  iconName: 'wallet',
                  tone: 'green',
                  actionHtml: `${detailBtn(x)}${x.status === 'Paid' ? downloadBtn(x) : ''}`,
                })
              )
              .join('')
          : emptyHtml('No payment entries yet.'),
      })}
    `;
  };

  const renderTimetableExams = () => {
    const tabs = tabsHtml(['Exam schedule', 'Semester timetable', 'Hall allotment']);
    if (state.tab === 'Hall allotment') {
      const allotments = RECORDS_DATA.filter((x) => x.kind === 'Allotment');
      return `${tabs}${panelHtml({
        title: 'Your seats',
        iconName: 'pin',
        bodyHtml: allotments.length
          ? allotments
              .map((x) =>
                rowHtml({
                  title: x.title,
                  sub: esc(`${x.location || 'Room pending'} · Seat ${x.seat || 'pending'}`),
                  iconName: 'pin',
                  tone: 'orange',
                  actionHtml: detailBtn(x),
                })
              )
              .join('')
          : emptyHtml('No seats assigned to your account yet.'),
      })}`;
    }

    if (state.tab === 'Semester timetable') {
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
    }

    return `${tabs}${panelHtml({
      title: 'Examination schedule',
      iconName: 'calendar',
      actionHtml: linkBtn('Exam notices', 'Notifications'),
      bodyHtml: examListHtml(getExams()),
    })}`;
  };

  const renderStudyMaterialsResults = () => {
    const filtered = getResources().filter(
      (x) =>
        matchesQuery(x) &&
        (!state.department || x.department === state.department) &&
        (!state.semester || x.semester === state.semester) &&
        (!state.subject || x.subject === state.subject)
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
                sub: esc(`${x.subject || 'General'} · ${x.category || 'Resource'}`),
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
      <div class="card filter-bar filter-bar-materials">
        <label class="field-label">Search
          <input type="search" class="field" data-filter="query" value="${esc(state.query)}" placeholder="Search materials">
        </label>
        ${selectHtml('Department', 'department', state.department, resources.map((x) => x.department))}
        ${selectHtml('Semester', 'semester', state.semester, resources.map((x) => x.semester))}
        ${selectHtml('Subject', 'subject', state.subject, resources.map((x) => x.subject))}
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
      ? [...CAMPUS_DATA, ...RECORDS_DATA].filter((x) => matchesQuery(x, needle)).slice(0, 8)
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
        e.location,
        e.seat ? `Seat ${e.seat}` : null,
        e.officeHours,
        e.outsideHours,
        e.transaction ? `Transaction: ${e.transaction}` : null,
      ].filter(Boolean);

      const attachments = Array.isArray(e.attachments) ? e.attachments.filter((a) => a && a.file) : [];
      bodyHtml = `
        <div class="dialog-detail">
          <p class="dialog-detail-body">${esc(e.body)}</p>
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
          ${e.kind === 'Notice' && e.id === 'n1' ? `<div>${linkBtn('View hall allotment', 'Timetable & Exams', 'Hall allotment')}</div>` : ''}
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
          <button type="submit" class="btn-primary dialog-submit">Sign in</button>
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
          <label class="field-label">What do you want to change?
            <select id="change-target-select" name="changeTarget" class="field">
              <option value="Parent phone number & Address">Parent phone number &amp; Address</option>
              <option value="Parent phone number">Parent phone number</option>
              <option value="Address">Address</option>
            </select>
          </label>
          <label class="field-label">New phone number / address details
            <textarea name="newDetails" rows="2" required maxlength="600" class="field field-textarea-sm" placeholder="Enter the updated parent phone number and/or residential address"></textarea>
          </label>
          <label class="field-label" id="phone-proof-label">Proof of changing parent's phone number <span class="req-tag" id="phone-proof-req">(Required)</span>
            <input id="phone-proof-input" name="phoneProof" type="file" accept=".pdf,image/*" required class="field file-field" data-file-label="phone-proof-name">
            <span id="phone-proof-name" class="file-meta">PDF, JPG, or PNG accepted</span>
          </label>
          <label class="field-label" id="address-proof-label">Proof of address <span class="req-tag" id="address-proof-req">(Required)</span>
            <input id="address-proof-input" name="addressProof" type="file" accept=".pdf,image/*" required class="field file-field" data-file-label="address-proof-name">
            <span id="address-proof-name" class="file-meta">Utility bill, Aadhaar, or rental agreement (PDF/image)</span>
          </label>
          <label class="field-label">Photo attachment <span class="req-tag">(Required)</span>
            <input id="photo-attachment-input" name="photoAttachment" type="file" accept="image/*" required class="field file-field" data-file-label="photo-attachment-name">
            <span id="photo-attachment-name" class="file-meta">Upload a clear JPG or PNG photo</span>
            <img id="photo-attachment-preview" class="photo-preview" alt="Selected photo preview" hidden>
          </label>
          <label class="field-label">Reason for the change
            <textarea name="reason" rows="3" required maxlength="2000" class="field field-textarea" placeholder="Explain why the parent's phone number or address needs to be updated"></textarea>
          </label>
          ${state.error ? `<p role="alert" class="dialog-error">${esc(state.error)}</p>` : ''}
          <button type="submit" class="btn-primary dialog-submit">Submit request</button>
        </form>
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

  const navigate = (nextView, initialTab = '') => {
    state.view = nextView;
    state.tab = initialTab;
    state.query = '';
    state.department = '';
    state.semester = '';
    state.subject = '';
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
    requestAnimationFrame(() => {
      const heading = document.getElementById('page-heading');
      heading?.focus();
    });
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
      state.tab = tabTarget.dataset.setTab || '';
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

    const actionTarget = event.target.closest('[data-action]');
    if (actionTarget && actionTarget.dataset.action === 'logout') {
      state.session = null;
      savePersisted();
      navigate('Dashboard');
      setNotice('Signed out. You are viewing the demo.');
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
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

    if (target.id === 'change-target-select') {
      const value = target.value;
      const needPhone = value === 'Parent phone number & Address' || value === 'Parent phone number';
      const needAddress = value === 'Parent phone number & Address' || value === 'Address';

      const phoneInput = document.getElementById('phone-proof-input');
      const phoneReq = document.getElementById('phone-proof-req');
      const addressInput = document.getElementById('address-proof-input');
      const addressReq = document.getElementById('address-proof-req');

      if (phoneInput) phoneInput.required = needPhone;
      if (phoneReq) phoneReq.textContent = needPhone ? '(Required)' : '(Optional)';
      if (addressInput) addressInput.required = needAddress;
      if (addressReq) addressReq.textContent = needAddress ? '(Required)' : '(Optional)';
      return;
    }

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
      const changeTarget = String(formData.get('changeTarget') || 'Parent phone number & Address');
      const newDetails = String(formData.get('newDetails') || '').trim();
      const reason = String(formData.get('reason') || '').trim();

      const phoneFile = formData.get('phoneProof');
      const addressFile = formData.get('addressProof');
      const photoFile = formData.get('photoAttachment');

      const fileName = (f) => (f && typeof f === 'object' && f.name ? f.name : '');

      const attachments = [
        { label: "Parent phone change proof", file: fileName(phoneFile) },
        { label: 'Address proof', file: fileName(addressFile) },
        { label: 'Photo attachment', file: fileName(photoFile) },
      ].filter((a) => a.file);

      state.requests.unshift({
        id: `CHG-${Date.now().toString().slice(-4)}`,
        kind: 'Profile change',
        title: `Update ${changeTarget}`,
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
  render();
})();
