/* ════════════════════════════════════════════════════════════════════
   TCET-ISTE STUDENT CHAPTER 2026–27 — SINGLE SOURCE OF TRUTH
   Drop event photos into /public/events/ to automatically show them
   behind each event card!
   ════════════════════════════════════════════════════════════════════ */

export const palette = {
  canvas: '#F8FAFC',
  white: '#FFFFFF',
  ink: '#0B1538',
  body: '#475569',
  orange: '#EA580C',
  indigo: '#1D4ED8',
  yellow: '#F59E0B',
  mint: '#0D9488',
  pink: '#E11D48',
  cyan: '#0284C7',
  amber: '#D97706',
  lavender: '#EFF4FF',
  apricot: '#FFF7ED',
  sky: '#F0F9FF',
};

export const chapter = {
  name: 'TCET-ISTE Student Chapter',
  short: 'TCET-ISTE',
  society: 'Indian Society for Technical Education',
  college: 'Thakur College of Engineering & Technology (TCET)',
  location: 'Kandivali (East), Mumbai',
  address: 'Thakur College of Engineering & Technology, Thakur Village, Kandivali (East), Mumbai – 400101',
  term: '2026–27',
  email: 'iste@tcetmumbai.in',
  instagram: '@tcet_iste',
  instagramUrl: 'https://www.instagram.com/tcet_iste/',
  collegeUrl: 'https://www.tcetmumbai.in/',
  feeINR: 354,
  feeBaseINR: 300,
  feeGstINR: 54,
  quote: 'Where classroom curiosity turns into engineered reality—built by students, for students.',
  tagline: 'Bridging academic rigor with hands-on technical leadership at TCET.',
  builderCredit: 'Built by Shashwat Tripathi',
};

export const stats = {
  domains: 7,
  workingCommittee: 150,
  annualEvents: 15,
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Domains', to: '/domains' },
  { label: 'Team', to: '/team' },
  { label: 'Toolkit', to: '/toolkit' },
  { label: 'Portal', to: '/portal' },
];

export const marqueeTop = [
  'MULTICON-W · UP NEXT',
  'AC-STEM 9.0',
  'ISTE FIESTA',
  'THE BYTE',
  '7 SPECIALIZED DOMAINS',
  '150+ WC BUILDERS',
];

export const marqueeBottom = [
  'BUILD BOLD',
  'THINK LOUDER',
  'INDIAN SOCIETY FOR TECHNICAL EDUCATION',
  'RESEARCH & INNOVATION',
  'TCET × ISTE',
  'SESSION 2026–27',
];

export const membershipBenefits = [
  { id: 'validity', title: '4-Year Chapter Validity', detail: 'Active across your entire undergraduate engineering journey at TCET.', accent: '#1D4ED8' },
  { id: 'aicte', title: 'AICTE Activity Eligibility', detail: 'Verified participation records for chapter workshops, conferences, and expos.', accent: '#0D9488' },
  { id: 'id', title: 'Unique Digital Member ID', detail: 'Personal member portal, verifiable ID pass, and automated certificate archive.', accent: '#0B1538' },
  { id: 'hack', title: 'Priority Event & Conference Access', detail: 'Early access to MULTICON-W tracks, hackathons, and technical bootcamps.', accent: '#EA580C' },
];

/* Relative chapter momentum index (clean institutional metric without unapproved headcount) */
export const memberGrowth = [
  { id: 'y1', year: '2022–23', score: 34, events: 6, note: 'Post-campus reopening: core workshops and chapter revival.' },
  { id: 'y2', year: '2023–24', score: 52, events: 9, note: 'Expanded technical seminars and inter-collegiate outreach.' },
  { id: 'y3', year: '2024–25', score: 71, events: 11, note: 'MULTICON-W research volume and THE BYTE readership scaled up.' },
  { id: 'y4', year: '2025–26', score: 86, events: 13, note: 'Seven specialized student domains formalized across TCET.' },
  { id: 'y5', year: '2026–27', score: 98, events: 15, note: '150+ Working Committee builders, automated portals & flagship events.' },
];

/* ───────── 7 DOMAINS (Refined Editorial Accents) ───────── */
export const domains = [
  {
    id: 'inhouse',
    name: 'Inhouse Domain',
    short: 'Inhouse',
    marquee: 'INHOUSE DOMAIN',
    accent: '#D97706',
    tint: '#FEF3C7',
    onAccent: '#FFFFFF',
    weight: 18,
    profile: { code: 35, creative: 30, people: 75, ops: 98 },
    about:
      'Operational backbone of TCET-ISTE managing end-to-end logistics and on-ground execution of activities—from venue prep and resource handling to hospitality and guest assistance.',
    responsibilities: [
      'Setting up venues, seating, equipment, and materials',
      'Coordinating seamlessly across all seven domains',
      'Managing participant movement, queues, and guest hospitality',
      'Solving real-time on-ground operational challenges',
      'Post-event venue restoration and inventory audit',
    ],
    skills: [
      'Responsibility & punctuality',
      'Organization & time management',
      'Calm teamwork under pressure',
      'Guest etiquette',
      'Adaptability',
    ],
    contacts: [
      { name: 'Krishna Agrawal', role: 'Event Manager (Head)', phone: '8788490009' },
      { name: 'Dishant Jadav', role: 'Joint Event Manager', phone: '9930739707' },
    ],
  },
  {
    id: 'pr',
    name: 'PR Domain',
    short: 'PR',
    marquee: 'PR DOMAIN',
    accent: '#1D4ED8',
    tint: '#EFF4FF',
    onAccent: '#FFFFFF',
    weight: 14,
    profile: { code: 25, creative: 72, people: 96, ops: 60 },
    about:
      'Communication link between TCET-ISTE and its student audience—building reach, promoting events, and delivering clear, timely chapter updates.',
    responsibilities: [
      'Internal & external student networking',
      'Growing engaged audiences for flagship events',
      'Promoting seminars, workshops, and competitions',
      'Verifying event timelines across domains',
      'Live event-day engagement & post-event updates',
    ],
    skills: [
      'Strong communication & interpersonal skills',
      'Clear writing & public speaking',
      'Social media intuition',
      'Teamwork',
      'Sound public judgment',
    ],
    contacts: [
      { name: 'Anushka Verma', role: 'Sponsorship & PR Head', phone: '7276330807' },
      { name: 'Tanishq Dahiphale', role: 'Joint Sponsorship & PR', phone: '9657287684' },
    ],
  },
  {
    id: 'sponsorship',
    name: 'Sponsorship Domain',
    short: 'Sponsorship',
    marquee: 'SPONSORSHIP DOMAIN',
    accent: '#0D9488',
    tint: '#CCFBF1',
    onAccent: '#FFFFFF',
    weight: 12,
    profile: { code: 20, creative: 45, people: 95, ops: 82 },
    about:
      'Builds brand partnerships that power TCET-ISTE flagship events and initiatives while ensuring agreed brand deliverables are executed professionally.',
    responsibilities: [
      'Researching aligned brands and tech organizations',
      'Maintaining sponsor leads, outreach records, and follow-up trackers',
      'Pitching and assisting with sponsorship decks and proposals',
      'Managing stalls, branding, and event-day sponsor deliverables',
    ],
    skills: [
      'Persuasive pitching',
      'Research & record-keeping',
      'Persistence & resilience',
      'Integrity in negotiations',
    ],
    contacts: [
      { name: 'Anushka Verma', role: 'Sponsorship & PR Head', phone: '7276330807' },
      { name: 'Tanishq Dahiphale', role: 'Joint Sponsorship & PR', phone: '9657287684' },
    ],
  },
  {
    id: 'creative',
    name: 'Creative Domain',
    short: 'Creative',
    marquee: 'CREATIVE DOMAIN',
    accent: '#EA580C',
    tint: '#FFF7ED',
    onAccent: '#FFFFFF',
    weight: 18,
    profile: { code: 45, creative: 98, people: 62, ops: 48 },
    about:
      'Visual and narrative voice of TCET-ISTE—shaping digital identity, designing high-impact promotional campaigns, and driving vibrant social media presence.',
    responsibilities: [
      'Designing event posters, Instagram carousels, and banners',
      'Crafting social story and post assets',
      'Editing reel teasers and event recap videos',
      'Photography and videography coverage',
    ],
    skills: [
      'Photoshop, Illustrator, Figma & Canva',
      'Premiere Pro, After Effects, DaVinci Resolve',
      'Event photography & videography',
    ],
    contacts: [
      { name: 'Raed Tanwar', role: 'Webmaster & Creative Head', phone: '7219820305' },
      { name: 'Manya Kasat', role: 'Joint Webmaster & Creative', phone: '9870821220' },
    ],
  },
  {
    id: 'publication',
    name: 'Publication Domain',
    short: 'Publication',
    marquee: 'PUBLICATION DOMAIN',
    accent: '#BE185D',
    tint: '#FCE7F3',
    onAccent: '#FFFFFF',
    weight: 12,
    profile: { code: 38, creative: 68, people: 55, ops: 90 },
    about:
      'Proofreads, edits, and formats research papers for MULTICON-W and crafts THE BYTE Magazine and official chapter bulletins.',
    responsibilities: [
      'Proofreading & editorial refinement',
      'Plagiarism verification and quality assurance',
      'Formatting research papers to conference guidelines',
      'MULTICON-W editorial support',
      'Editing articles for THE BYTE Magazine & Bulletin',
    ],
    skills: [
      'Strong English grammar & editorial writing',
      'Sharp attention to detail',
      'MS Word & Google Docs mastery',
      'Research citation familiarity',
      'Deadline discipline',
    ],
    contacts: [
      { name: 'Shreya Dafal', role: 'Publication Head', phone: '9359778629' },
      { name: 'Nishant Kumar', role: 'Joint Publication', phone: '8237192347' },
    ],
  },
  {
    id: 'technical',
    name: 'Technical Domain',
    short: 'Technical',
    marquee: 'TECHNICAL DOMAIN',
    accent: '#0284C7',
    tint: '#E0F2FE',
    onAccent: '#FFFFFF',
    weight: 16,
    profile: { code: 98, creative: 58, people: 42, ops: 78 },
    about:
      'Technical backbone ensuring smooth digital and AV execution across every event—handling web platforms, automated certificates, registrations, member portals, and live AV troubleshooting.',
    responsibilities: [
      'Building web platforms, automated certificates & digital systems',
      'Managing event registrations and member data pipelines',
      'Operating projectors, microphones, and auditorium AV',
      'Troubleshooting network, computer, and presentation issues live',
    ],
    skills: [
      'Web development & digital automation',
      'Google Workspace & MS Office',
      'Networking & troubleshooting',
      'AV hardware handling',
      'Teamwork',
    ],
    contacts: [
      { name: 'Rachita Parab', role: 'Technical Head', phone: '7977217669' },
      { name: 'Pranjal Baing', role: 'Joint Technical', phone: '9702914333' },
    ],
  },
  {
    id: 'hospitality',
    name: 'Hospitality Domain',
    short: 'Hospitality',
    marquee: 'HOSPITALITY DOMAIN',
    accent: '#0F766E',
    tint: '#F0FDFA',
    onAccent: '#FFFFFF',
    weight: 10,
    profile: { code: 15, creative: 32, people: 92, ops: 88 },
    about:
      'Ensures every guest, speaker, and dignitary leaves with a lasting impression by managing warm welcomes, refreshments, stationery logistics, and crowd etiquette.',
    responsibilities: [
      'Guest felicitation & dignitary assistance',
      'Refreshment & hospitality arrangements',
      'Stationery and event material logistics',
      'Audience discipline & faculty assistance',
      'In-house preparation support',
    ],
    skills: [
      'Courteous communication',
      'Calmness under pressure',
      'Professional guest etiquette',
      'Situational awareness',
      'Detail orientation',
    ],
    contacts: [
      { name: 'Satyam Choudhary', role: 'Treasurer & Hospitality Head', phone: '9819466910' },
    ],
  },
];

export const getDomainById = (id) => domains.find((d) => d.id === id);

/* ───────── COMMITTEE 2026–27 ───────── */
export const faculty = [
  { id: 'rohit-kumar-singh', name: 'Dr. Rohit Kumar Singh', role: 'Branch Counsellor' },
  { id: 'yogesh-bhalekar', name: 'Mr. Yogesh Bhalekar', role: 'Faculty Advisor' },
  { id: 'tulshiram-kudale', name: 'Mr. Tulshiram Kudale', role: 'Faculty Incharge' },
  { id: 'tanvi-shah', name: 'Ms. Tanvi Shah', role: 'Faculty Incharge' },
  { id: 'vijay-kale', name: 'Mr. Vijay Kale', role: 'Faculty Incharge' },
];

export const core = [
  { id: 'aryan-pawar', name: 'Aryan Pawar', role: 'Chairperson' },
  { id: 'ananya-lad', name: 'Ananya Lad', role: 'Vice Chairperson' },
  { id: 'gia-kuchroo', name: 'Gia Kuchroo', role: 'Secretary' },
];

export const heads = [
  { id: 'krishna-agrawal', name: 'Krishna Agrawal', role: 'Event Manager (Inhouse Domain)', phone: '8788490009', domainId: 'inhouse' },
  { id: 'anushka-verma', name: 'Anushka Verma', role: 'Sponsorship & PR Head', phone: '7276330807', domainId: 'pr' },
  { id: 'satyam-choudhary', name: 'Satyam Choudhary', role: 'Treasurer & Hospitality Head', phone: '9819466910', domainId: 'hospitality' },
  { id: 'shreya-dafal', name: 'Shreya Dafal', role: 'Publication Head', phone: '9359778629', domainId: 'publication' },
  { id: 'raed-tanwar', name: 'Raed Tanwar', role: 'Webmaster & Creative Head', phone: '7219820305', domainId: 'creative' },
  { id: 'rachita-parab', name: 'Rachita Parab', role: 'Technical Head', phone: '7977217669', domainId: 'technical' },
];

export const joints = [
  { id: 'divya-patil', name: 'Divya Patil', role: 'Joint Secretary', domainId: null },
  { id: 'dishant-jadav', name: 'Dishant Jadav', role: 'Joint Event Manager (Inhouse Domain)', phone: '9930739707', domainId: 'inhouse' },
  { id: 'tanishq-dahiphale', name: 'Tanishq Dahiphale', role: 'Joint Sponsorship & PR', phone: '9657287684', domainId: 'pr' },
  { id: 'nishant-kumar', name: 'Nishant Kumar', role: 'Joint Publication', phone: '8237192347', domainId: 'publication' },
  { id: 'manya-kasat', name: 'Manya Kasat', role: 'Joint Webmaster & Creative', phone: '9870821220', domainId: 'creative' },
  { id: 'pranjal-baing', name: 'Pranjal Baing', role: 'Joint Technical', phone: '9702914333', domainId: 'technical' },
];

const initialsOf = (name) =>
  name
    .replace(/^(Dr\.|Mr\.|Ms\.)\s+/i, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const TIER_ACCENT = { faculty: '#1D4ED8', core: '#EA580C' };
const AVATAR_SHAPES = ['circle', 'squircle', 'diamond', 'blob'];

const tag = (list, tier) =>
  list.map((p, i) => ({
    ...p,
    tier,
    initials: initialsOf(p.name),
    shape: AVATAR_SHAPES[i % AVATAR_SHAPES.length],
    accent: p.domainId ? getDomainById(p.domainId).accent : TIER_ACCENT[tier] || '#EA580C',
    phone: p.phone || null,
  }));

export const committee = [
  ...tag(faculty, 'faculty'),
  ...tag(core, 'core'),
  ...tag(heads, 'head'),
  ...tag(joints, 'joint'),
];

export const teamTabs = [
  { id: 'faculty', label: 'Faculty' },
  { id: 'core', label: 'Core' },
  { id: 'head', label: 'Heads' },
  { id: 'joint', label: 'Joints' },
];

export const hierarchy = [
  { id: 'faculty', label: 'Faculty Incharge', count: 5 },
  { id: 'core', label: 'ISTE Core', count: 3 },
  { id: 'head', label: 'Domain Heads', count: 6 },
  { id: 'joint', label: 'Joints', count: 6 },
  { id: 'wc', label: 'Working Committee', count: '150+' },
];

/* ───────── EVENTS (MULTICON-W IS UP NEXT · AC-STEM 9.0 COMPLETED) ─────────
   Add matching JPG/PNG files inside /public/events/ to display background photos. */
export const events = [
  {
    id: 'multicon-w',
    title: 'MULTICON-W',
    category: 'UP NEXT · CONFERENCE',
    tags: ['upcoming', 'flagship', 'research'],
    status: 'Up Next · Dates TBA',
    dateLabel: 'Spring 2027 · Dates Announcing Soon',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'TCET’s flagship International Conference—where student research is peer-reviewed, formatted by the Publication Domain, and published.',
    accent: '#1D4ED8',
    tint: '#EFF4FF',
    onAccent: '#FFFFFF',
    image: '/events/multicon.jpg',
    fallbackGradient: 'linear-gradient(135deg, #0B1538 0%, #1D4ED8 60%, #0284C7 100%)',
    featured: true,
    tracks: ['Call for Papers', 'Peer Review', 'Technical Panels', 'Research Bulletin'],
    scheduleTentative: true,
    schedule: [
      { id: 'cfp', tab: 'Call for Papers', time: 'Phase 01', title: 'Abstract & Manuscript Submission', detail: 'Submit original research manuscripts formatted to official MULTICON-W guidelines.' },
      { id: 'review', tab: 'Peer Review', time: 'Phase 02', title: 'Plagiarism Check & Editorial Review', detail: 'Publication Domain and faculty reviewers verify citations, formatting, and originality.' },
      { id: 'keynote', tab: 'Conference Day', time: 'Phase 03', title: 'Keynotes & Technical Paper Tracks', detail: 'Present papers before academic panelists, industry experts, and student peers.' },
      { id: 'publish', tab: 'Publication', time: 'Phase 04', title: 'Proceedings & Digital Certificates', detail: 'Approved papers enter official conference proceedings with portal-verified credentials.' },
    ],
  },
  {
    id: 'ac-stem-9',
    title: 'AC-STEM 9.0',
    category: 'COMPLETED FLAGSHIP',
    tags: ['flagship'],
    status: 'Concluded · Dec 12, 2026',
    dateLabel: 'Dec 12, 2026 · Concluded',
    tentative: false,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'The ninth edition of TCET-ISTE’s flagship STEM celebration—successfully wrapped with automated digital certificate delivery.',
    accent: '#EA580C',
    tint: '#FFF7ED',
    onAccent: '#FFFFFF',
    image: '/events/acstem.jpg',
    fallbackGradient: 'linear-gradient(135deg, #0B1538 0%, #9A3412 55%, #EA580C 100%)',
    featured: false,
    tracks: ['Technical Talks', 'Competitions', 'Student Showcase', 'Auto-Certificates'],
  },
  {
    id: 'iste-fiesta',
    title: 'ISTE FIESTA',
    category: 'FEST',
    tags: ['upcoming', 'flagship'],
    status: 'Upcoming',
    dateLabel: 'Coming Soon · 2027',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'The annual chapter festival blending competitive tech games, live stages, and campus-wide community energy.',
    accent: '#D97706',
    tint: '#FEF3C7',
    onAccent: '#FFFFFF',
    image: '/events/fiesta.jpg',
    fallbackGradient: 'linear-gradient(135deg, #0B1538 0%, #92400E 55%, #D97706 100%)',
    featured: false,
    tracks: ['Tech Arenas', 'Stage Events', 'Community'],
  },
  {
    id: 'edu-fair',
    title: 'EDU-FAIR',
    category: 'EXPO',
    tags: ['upcoming', 'flagship'],
    status: 'Upcoming',
    dateLabel: 'Coming Soon · 2027',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'An interactive campus expo showcasing student hardware prototypes, ed-tech tools, and applied engineering projects.',
    accent: '#0D9488',
    tint: '#CCFBF1',
    onAccent: '#FFFFFF',
    image: '/events/edufair.jpg',
    fallbackGradient: 'linear-gradient(135deg, #0B1538 0%, #115E59 55%, #0D9488 100%)',
    featured: false,
    tracks: ['Project Stalls', 'Ed-Tech', 'Live Demos'],
  },
  {
    id: 'web-ai-buildathon',
    title: 'Web & AI Buildathon',
    category: 'HACKATHON',
    tags: ['workshops'],
    status: 'Workshop Series',
    dateLabel: 'Term 2026–27',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'Collaborate in squads to architect and deploy working web and AI prototypes from scratch.',
    accent: '#BE185D',
    tint: '#FCE7F3',
    onAccent: '#FFFFFF',
    image: '/events/buildathon.jpg',
    fallbackGradient: 'linear-gradient(135deg, #0B1538 0%, #831843 55%, #BE185D 100%)',
    featured: false,
    tracks: ['Full-Stack Web', 'Applied AI', 'Demo Day'],
  },
  {
    id: 'tech-doc-bootcamp',
    title: 'Technical Documentation Bootcamp',
    category: 'WORKSHOP',
    tags: ['workshops', 'research'],
    status: 'Workshop Series',
    dateLabel: 'Term 2026–27',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'Master clean engineering documentation, citations, and academic paper formatting with the Publication Domain.',
    accent: '#0284C7',
    tint: '#E0F2FE',
    onAccent: '#FFFFFF',
    image: '/events/docs.jpg',
    fallbackGradient: 'linear-gradient(135deg, #0B1538 0%, #075985 55%, #0284C7 100%)',
    featured: false,
    tracks: ['Engineering Writing', 'Citations', 'Formatting'],
  },
];

export const eventFilters = [
  { id: 'all', label: 'All' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'research', label: 'Research' },
];

export const timeline = [
  { id: 't1', month: 'Aug 2026', title: 'Committee Onboarding & Orientation', desc: '150+ Working Committee builders inducted across all 7 domains.', tentative: false, accent: '#0D9488' },
  { id: 't2', month: 'Sep 2026', title: 'Technical Documentation Bootcamp', desc: 'Academic writing, citations, and clean engineering READMEs.', tentative: true, accent: '#0284C7' },
  { id: 't3', month: 'Oct 2026', title: 'Web & AI Buildathon', desc: 'Hands-on sprint to prototype and deploy live student apps.', tentative: true, accent: '#BE185D' },
  { id: 't4', month: 'Dec 12, 2026', title: 'AC-STEM 9.0 (Concluded)', desc: 'Flagship STEM showcase wrapped with automated certificate rollout.', tentative: false, accent: '#EA580C' },
  { id: 't5', month: 'Jan 2027', title: 'THE BYTE · New Volume', desc: 'Bi-annual chapter e-magazine curated by the Publication Domain.', tentative: true, accent: '#1D4ED8' },
  { id: 't6', month: 'Up Next · 2027', title: 'MULTICON-W International Conference', desc: 'Flagship research conference, peer review & official proceedings.', tentative: true, accent: '#1D4ED8' },
  { id: 't7', month: 'Spring 2027', title: 'ISTE FIESTA', desc: 'Annual chapter festival and interactive technical arenas.', tentative: true, accent: '#D97706' },
  { id: 't8', month: 'Spring 2027', title: 'EDU-FAIR', desc: 'Student engineering project expo closing the academic year.', tentative: true, accent: '#0D9488' },
];

export const publications = [
  {
    id: 'the-byte',
    title: 'THE BYTE',
    subtitle: 'Bi-annual E-Magazine',
    issue: 'Vol. 14',
    status: 'Submissions open',
    accent: '#1D4ED8',
    tint: '#EFF4FF',
    onAccent: '#FFFFFF',
    description: 'The chapter magazine, edited and formatted by the Publication Domain.',
    highlights: [
      'Student articles edited by the Publication Domain',
      'Technical deep-dives from the Technical Domain',
      'Visual stories from the Creative Domain',
      'Highlights & recaps from the 2026–27 calendar',
    ],
    pdf: null,
  },
  {
    id: 'multicon-bulletin',
    title: 'MULTICON-W',
    subtitle: 'Research Bulletin',
    issue: '2027 Edition',
    status: 'Call for Papers',
    accent: '#EA580C',
    tint: '#FFF7ED',
    onAccent: '#FFFFFF',
    description: 'Peer-reviewed student and faculty research from our International Conference.',
    highlights: [
      'Proofread, plagiarism-checked manuscripts',
      'Conference-compliant IEEE/MULTICON formatting',
      'Verified academic citation standards',
      'Faculty-reviewed submissions',
    ],
    pdf: null,
  },
];

/* Backward-compatible exports so Part 1 compiles smoothly before Part 2 */
export const resourceCategories = ['All'];
export const resources = [];
export const domainQuiz = [];

export const sgpaConfig = {
  multiplier: 7.1,
  offset: 11,
  min: 4,
  max: 10,
  step: 0.01,
  bands: [
    { min: 7.75, label: 'First Class with Distinction', color: '#0D9488' },
    { min: 6.75, label: 'First Class', color: '#1D4ED8' },
    { min: 6.25, label: 'Higher Second Class', color: '#D97706' },
    { min: 5.75, label: 'Second Class', color: '#EA580C' },
    { min: 4.0, label: 'Pass Class', color: '#BE185D' },
  ],
};

export const aicteConfig = { target: 100 };
export const aicteActivities = [
  { id: 'sample-1', title: 'AC-STEM 9.0 Participation', hours: 6, pointsPerHour: 1, category: 'Technical Event' },
  { id: 'sample-2', title: 'MULTICON-W Paper Presentation', hours: 10, pointsPerHour: 1.5, category: 'Research' },
];

export const hackathonReels = {
  domains: ['Campus Operations', 'Mumbai Transit', 'FinTech for Students', 'Smart Healthcare', 'Clean Energy', 'Assistive Tech'],
  stacks: ['React + Supabase', 'Next.js + Gemini API', 'Python + FastAPI', 'Flutter + Firebase', 'Node.js + PostgreSQL'],
  twists: ['Offline-first PWA', 'Voice-assisted workflow', 'Zero-friction onboarding', 'Multilingual (EN/HI/MR)', 'Real-time live telemetry'],
};

export const demoMember = {
  name: 'Demo Member',
  memberId: 'TCET-ISTE-26-0042',
  passcode: 'iste2026',
  branch: 'CSE (AI & ML)',
  year: 'First Year · Div D',
  college: 'TCET, Kandivali (E)',
  validTill: 2030,
  joinedTerm: '2026–27',
  aictePoints: 21,
  aicteTarget: 100,
};

export const notifications = [
  { id: 'n1', title: 'MULTICON-W Call for Papers Opening', body: 'Prepare your research abstracts with the Publication Domain guidelines.', time: '2h ago', unread: true, accent: '#1D4ED8' },
  { id: 'n2', title: 'AC-STEM 9.0 Certificates Dispatched', body: 'All verified participant certificates are now archived in your portal.', time: '1d ago', unread: true, accent: '#0D9488' },
  { id: 'n3', title: 'THE BYTE Vol. 14 Editorial Window', body: 'Submit technical articles and design showcases for the upcoming volume.', time: '3d ago', unread: false, accent: '#EA580C' },
];

export const participatedEvents = [
  { id: 'p1', eventId: 'ac-stem-9', title: 'AC-STEM 9.0', result: 'Participant', points: 6, accent: '#EA580C' },
  { id: 'p2', eventId: 'web-ai-buildathon', title: 'Web & AI Buildathon', result: 'Finalist', points: 8, accent: '#1D4ED8' },
  { id: 'p3', eventId: 'tech-doc-bootcamp', title: 'Technical Documentation Bootcamp', result: 'Completed', points: 5, accent: '#0D9488' },
];