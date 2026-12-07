/* ════════════════════════════════════════════════════════════════════
   TCET-ISTE STUDENT CHAPTER 2026–27 — SINGLE SOURCE OF TRUTH
   Brochure data (people, phones, domains, stats) is verbatim.
   Items marked `tentative` / `illustrative` were NOT in the brochure:
   edit them here and every page updates automatically.
   ════════════════════════════════════════════════════════════════════ */

/* ───────── PALETTE ───────── */
export const palette = {
  canvas: '#FDFBF7',
  white: '#FFFFFF',
  ink: '#0B1248',
  body: '#2D3359',
  orange: '#F26522',
  indigo: '#5546FF',
  yellow: '#FFE135',
  mint: '#00D68F',
  pink: '#FF6B9D',
  cyan: '#00B4D8',
  amber: '#FFB703',
  lavender: '#ECE9FF',
  apricot: '#FFF0E5',
  sky: '#E0F7FF',
};

/* ───────── CHAPTER METADATA ───────── */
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
  feeINR: 354,
  tagline: 'The engineering club that actually builds.',
};

export const stats = {
  totalMembers: 2040,
  paidMembers: 750,
  domains: 7,
  committee: 20,
  annualEvents: 15,
};

/* ───────── NAVIGATION ───────── */
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Domains', to: '/domains' },
  { label: 'Team', to: '/team' },
  { label: 'Toolkit', to: '/toolkit' },
  { label: 'Portal', to: '/portal' },
];

export const marqueeTop = [
  'AC-STEM 9.0',
  'MULTICON-W',
  'ISTE FIESTA',
  'THE BYTE',
  '7 DOMAINS',
  '2040+ MEMBERS',
];

export const marqueeBottom = [
  'BUILD BOLD',
  'THINK LOUDER',
  '₹354 · 4-YEAR MEMBERSHIP',
  'JOIN THE FLOW',
  'TCET × ISTE',
  '2026–27',
];

/* ───────── MEMBERSHIP ───────── */
export const membershipBenefits = [
  { id: 'validity', title: '4-Year Validity', detail: 'Pay once. Your membership lasts your whole degree.', accent: palette.yellow },
  { id: 'aicte', title: 'AICTE Points', detail: 'Chapter events and workshops count toward activity points.', accent: palette.mint },
  { id: 'id', title: 'Unique Portal ID', detail: 'Your own member ID, digital card and certificate vault.', accent: palette.indigo },
  { id: 'hack', title: 'Priority Hackathon Access', detail: 'Members get first pick of hackathon and buildathon slots.', accent: palette.orange },
];

/* ───────── ILLUSTRATIVE GROWTH CURVE ─────────
   Endpoints are real (2,040+ total, 750+ paid in 2026–27).
   Earlier years are illustrative: swap in real registrar numbers.        */
export const memberGrowth = [
  { id: 'y1', year: '2022–23', total: 620, note: 'Chapter rebuilds after campus reopening.' },
  { id: 'y2', year: '2023–24', total: 1010, note: 'First 1,000+ registered members.' },
  { id: 'y3', year: '2024–25', total: 1480, note: 'MULTICON-W and THE BYTE expand reach.' },
  { id: 'y4', year: '2025–26', total: 1790, note: 'Seven specialised domains take shape.' },
  { id: 'y5', year: '2026–27', total: 2040, paid: 750, note: '2,040+ total registered · 750+ active ₹354 members.' },
];

/* ───────── DOMAINS (brochure copy) ───────── */
export const domains = [
  {
    id: 'inhouse',
    name: 'Inhouse Domain',
    short: 'Inhouse',
    marquee: 'INHOUSE DOMAIN',
    accent: '#FFE135',
    tint: '#FFF6C2',
    onAccent: '#0B1248',
    weight: 18, // illustrative contribution split for the donut chart
    about:
      'Operational backbone of TCET-ISTE managing end-to-end logistics and on-ground execution of activities—from venue prep and resource handling to hospitality and guest assistance.',
    responsibilities: [
      'Setting up venues, seating, equipment, and materials',
      'Coordinating across domains',
      'Managing participant movement, queues, and guest hospitality',
      'Handling on-ground challenges',
      'Post-event restoration',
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
    accent: '#5546FF',
    tint: '#ECE9FF',
    onAccent: '#FFFFFF',
    weight: 14,
    about:
      'Communication link between TCET-ISTE and its student audience—building reach, promoting events, and delivering clear, timely chapter updates.',
    responsibilities: [
      'Internal & external social networking',
      'Growing event audiences',
      'Promoting seminars, workshops, and competitions',
      'Verifying event timelines across domains',
      'Live event-day engagement & post-event updates',
    ],
    skills: [
      'Strong communication & interpersonal skills',
      'Clear writing & speaking',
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
    accent: '#00D68F',
    tint: '#D9FBEE',
    onAccent: '#0B1248',
    weight: 12,
    about:
      'Builds brand partnerships that power TCET-ISTE flagship events and initiatives while ensuring agreed brand deliverables are executed professionally.',
    responsibilities: [
      'Researching brands and organizations',
      'Maintaining sponsor leads, outreach records, and follow-up trackers',
      'Pitching and assisting with sponsorship decks/proposals',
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
    accent: '#F26522',
    tint: '#FFF0E5',
    onAccent: '#0B1248',
    weight: 18,
    about:
      'Visual and narrative voice of TCET-ISTE—shaping digital identity, designing high-impact promotional campaigns, and driving vibrant social media presence.',
    responsibilities: [
      'Designing event posters, Instagram carousels, and banners',
      'Crafting social story/post assets',
      'Editing reel teasers and event recap videos',
      'Photography and videography coverage',
    ],
    skills: [
      'Photoshop, Illustrator, Canva',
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
    accent: '#FF6B9D',
    tint: '#FFE4EE',
    onAccent: '#0B1248',
    weight: 12,
    about:
      'Proofreads, edits, and formats research papers for MULTICON and crafts THE BYTE Magazine and official chapter bulletins.',
    responsibilities: [
      'Proofreading & editorial refinement',
      'Plagiarism verification',
      'Formatting research papers to guidelines',
      'MULTICON support',
      'Editing articles for THE BYTE Magazine & Bulletin',
      'Document management',
    ],
    skills: [
      'Strong English grammar & writing',
      'Sharp editorial eye',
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
    accent: '#00B4D8',
    tint: '#E0F7FF',
    onAccent: '#0B1248',
    weight: 16,
    about:
      'Technical backbone ensuring smooth digital and AV execution across every event—handling web platforms, automated certificates, registrations, member portals, and live AV troubleshooting.',
    responsibilities: [
      'Managing registrations, digital documentation, and web systems',
      'Operating projectors, mics, and sound systems',
      'Troubleshooting network, computer, and presentation issues',
      'Supporting live event operations',
    ],
    skills: [
      'Web & digital tools',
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
    accent: '#FFB703',
    tint: '#FFF1CC',
    onAccent: '#0B1248',
    weight: 10,
    about:
      'Ensures every guest, speaker, and dignitary leaves with a lasting impression by managing warm welcomes, refreshments, stationery logistics, and crowd etiquette.',
    responsibilities: [
      'Guest felicitation & dignitary assistance',
      'Refreshment & water management',
      'Stationery and event material logistics',
      'Audience discipline & faculty assistance',
      'In-house prep support',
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

/* ───────── PEOPLE (brochure) ───────── */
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

const TIER_ACCENT = { faculty: '#5546FF', core: '#F26522' };
const AVATAR_SHAPES = ['circle', 'squircle', 'diamond', 'blob'];

const tag = (list, tier) =>
  list.map((p, i) => ({
    ...p,
    tier,
    initials: initialsOf(p.name),
    shape: AVATAR_SHAPES[i % AVATAR_SHAPES.length],
    accent: p.domainId ? getDomainById(p.domainId).accent : TIER_ACCENT[tier] || '#F26522',
    phone: p.phone || null,
  }));

/** Flat list of all 20 people: 5 faculty + 3 core + 6 heads + 6 joints */
export const committee = [
  ...tag(faculty, 'faculty'),
  ...tag(core, 'core'),
  ...tag(heads, 'head'),
  ...tag(joints, 'joint'),
];

export const teamTabs = [
  { id: 'all', label: 'All' },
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
  { id: 'all', label: '20+ Working Committee', count: 20 },
];

/* ───────── EVENTS ─────────
   Only AC-STEM 9.0 (12 Dec 2026) has a confirmed date in the brochure.
   Everything flagged `tentative` is a calendar slot to confirm.            */
export const events = [
  {
    id: 'ac-stem-9',
    title: 'AC-STEM 9.0',
    category: 'FLAGSHIP',
    tags: ['upcoming', 'flagship'],
    date: '2026-12-12',
    startsAtISO: '2026-12-12T09:00:00+05:30',
    dateLabel: 'Dec 12, 2026',
    tentative: false,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'The ninth edition of our flagship STEM celebration, with certificates delivered straight to your member portal.',
    accent: '#F26522',
    tint: '#FFF0E5',
    onAccent: '#0B1248',
    featured: true,
    tracks: ['Technical Talks', 'Competitions', 'Student Showcase', 'Auto-Certificates'],
    scheduleTentative: true,
    schedule: [
      { id: 'checkin', tab: 'Check-in', time: '09:00 AM', title: 'Registration & Check-in', detail: 'Collect your pass, scan your member ID and get your stall map.' },
      { id: 'opening', tab: 'Opening', time: '10:00 AM', title: 'Inauguration', detail: 'Faculty, chapter core and guests open AC-STEM 9.0.' },
      { id: 'main', tab: 'Main Floor', time: '11:00 AM', title: 'Talks, Competitions & Showcases', detail: 'Parallel tracks run across campus. Pick your arena.' },
      { id: 'close', tab: 'Closing', time: '04:00 PM', title: 'Valedictory & Certificates', detail: 'Winners announced; certificates land in your portal automatically.' },
    ],
  },
  {
    id: 'multicon-w',
    title: 'MULTICON-W',
    category: 'CONFERENCE',
    tags: ['flagship', 'research'],
    date: null,
    dateLabel: 'Feb 2027 (tentative)',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'Our International Conference: papers are proofread, plagiarism-checked, formatted and published with the Publication Domain.',
    accent: '#5546FF',
    tint: '#ECE9FF',
    onAccent: '#FFFFFF',
    featured: false,
    tracks: ['Research Papers', 'Peer Review', 'Research Bulletin'],
  },
  {
    id: 'iste-fiesta',
    title: 'ISTE FIESTA',
    category: 'FEST',
    tags: ['flagship'],
    date: null,
    dateLabel: 'Mar 2027 (tentative)',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'The chapter festival: games, stages and community moments for every member and their friends.',
    accent: '#FFE135',
    tint: '#FFF6C2',
    onAccent: '#0B1248',
    featured: false,
    tracks: ['Games', 'Stage', 'Community'],
  },
  {
    id: 'edu-fair',
    title: 'EDU-FAIR',
    category: 'EXPO',
    tags: ['flagship'],
    date: null,
    dateLabel: 'Apr 2027 (tentative)',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'An expo where student projects, education tech and big ideas take over the campus.',
    accent: '#00D68F',
    tint: '#D9FBEE',
    onAccent: '#0B1248',
    featured: false,
    tracks: ['Project Stalls', 'Ed-Tech', 'Demos'],
  },
  {
    id: 'web-ai-buildathon',
    title: 'Web & AI Buildathon',
    category: 'HACKATHON',
    tags: ['workshops'],
    date: null,
    dateLabel: 'Oct 2026 (tentative)',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'Team up, pick a problem and ship a working web + AI prototype. ₹354 members get priority access.',
    accent: '#FF6B9D',
    tint: '#FFE4EE',
    onAccent: '#0B1248',
    featured: false,
    tracks: ['Web', 'AI', 'Demo Day'],
  },
  {
    id: 'tech-doc-bootcamp',
    title: 'Technical Documentation Bootcamp',
    category: 'WORKSHOP',
    tags: ['workshops', 'research'],
    date: null,
    dateLabel: 'Sep 2026 (tentative)',
    tentative: true,
    venue: 'TCET, Kandivali (East), Mumbai',
    blurb: 'Learn to write READMEs, reports and research papers that people actually read, using the Publication Domain toolkit.',
    accent: '#00B4D8',
    tint: '#E0F7FF',
    onAccent: '#0B1248',
    featured: false,
    tracks: ['Writing', 'Citations', 'Formatting'],
  },
];

export const eventFilters = [
  { id: 'all', label: 'All' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'research', label: 'Research' },
];

/* ───────── 2026–27 CALENDAR (scroll-drawn timeline) ───────── */
export const timeline = [
  { id: 't1', month: 'Aug 2026', title: 'Membership drive & committee onboarding', desc: '₹354 membership opens. Working committee 2026–27 gets set up.', tentative: true, accent: '#FFE135' },
  { id: 't2', month: 'Sep 2026', title: 'Technical Documentation Bootcamp', desc: 'Writing, citing and formatting like a pro.', tentative: true, accent: '#00B4D8' },
  { id: 't3', month: 'Oct 2026', title: 'Web & AI Buildathon', desc: 'Ship a prototype, win bragging rights.', tentative: true, accent: '#FF6B9D' },
  { id: 't4', month: 'Dec 12, 2026', title: 'AC-STEM 9.0', desc: 'The flagship edition. Certificates auto-delivered via the portal.', tentative: false, accent: '#F26522' },
  { id: 't5', month: 'Jan 2027', title: 'THE BYTE · new issue', desc: 'Bi-annual e-magazine drops.', tentative: true, accent: '#5546FF' },
  { id: 't6', month: 'Feb 2027', title: 'MULTICON-W', desc: 'International conference and research bulletin.', tentative: true, accent: '#5546FF' },
  { id: 't7', month: 'Mar 2027', title: 'ISTE FIESTA', desc: 'The chapter festival.', tentative: true, accent: '#FFE135' },
  { id: 't8', month: 'Apr 2027', title: 'EDU-FAIR', desc: 'Expo season closes out the term.', tentative: true, accent: '#00D68F' },
];

/* ───────── PUBLICATIONS ─────────
   Set `pdf` to e.g. '/downloads/the-byte-vol-14.pdf' after dropping the
   file into /public/downloads. While null, the UI shows "PDF coming soon". */
export const publications = [
  {
    id: 'the-byte',
    title: 'THE BYTE',
    subtitle: 'Bi-annual E-Magazine',
    issue: 'Vol. 14',
    status: 'Submissions open',
    accent: '#5546FF',
    tint: '#ECE9FF',
    onAccent: '#FFFFFF',
    description: 'The chapter magazine, edited and formatted by the Publication Domain.',
    highlights: [
      'Student articles edited by the Publication Domain',
      'Technical explainers from the Technical Domain',
      'Creative gallery from the Creative Domain',
      'Event recaps from the 2026–27 calendar',
    ],
    pdf: null,
  },
  {
    id: 'multicon-bulletin',
    title: 'MULTICON-W',
    subtitle: 'Research Bulletin',
    issue: 'Latest edition',
    status: 'Paper deadline open',
    accent: '#F26522',
    tint: '#FFF0E5',
    onAccent: '#0B1248',
    description: 'Peer-reviewed research from our International Conference.',
    highlights: [
      'Proofread, plagiarism-checked papers',
      'Guideline-compliant formatting',
      'Research citation standards',
      'Faculty-reviewed submissions',
    ],
    pdf: null,
  },
];

/* ───────── TOOLKIT: RESOURCES ───────── */
export const resourceCategories = ['All', 'Dev', 'Design', 'AI', 'Hosting', 'Backend', 'Motion'];

export const resources = [
  { id: 'gh-pack', name: 'GitHub Student Developer Pack', category: 'Dev', url: 'https://education.github.com/pack', blurb: 'Free dev tools and credits for verified students.', accent: '#FFE135' },
  { id: 'figma', name: 'Figma', category: 'Design', url: 'https://www.figma.com/education/', blurb: 'Collaborative interface design, free for students.', accent: '#FF6B9D' },
  { id: 'vercel', name: 'Vercel', category: 'Hosting', url: 'https://vercel.com', blurb: 'Deploy frontends in one push.', accent: '#ECE9FF' },
  { id: 'supabase', name: 'Supabase', category: 'Backend', url: 'https://supabase.com', blurb: 'Postgres, auth and storage with a generous free tier.', accent: '#00D68F' },
  { id: 'ai-studio', name: 'Google AI Studio', category: 'AI', url: 'https://aistudio.google.com', blurb: 'Prototype with Gemini models in the browser.', accent: '#E0F7FF' },
  { id: 'photopea', name: 'Photopea', category: 'Design', url: 'https://www.photopea.com', blurb: 'A free in-browser Photoshop-style editor.', accent: '#FFB703' },
  { id: 'lucide', name: 'Lucide Icons', category: 'Design', url: 'https://lucide.dev', blurb: 'Open-source, consistent icon set.', accent: '#FFF0E5' },
  { id: 'lenis', name: 'Lenis', category: 'Motion', url: 'https://lenis.darkroom.engineering', blurb: 'Buttery smooth-scroll library.', accent: '#5546FF' },
];

/* ───────── TOOLKIT: SGPA → % (Mumbai University) ─────────
   Formula & bands as widely published for MU engineering.
   Verify against the current ordinance before publishing.                  */
export const sgpaConfig = {
  multiplier: 7.1,
  offset: 11,
  min: 4,
  max: 10,
  step: 0.01,
  bands: [
    { min: 7.75, label: 'First Class with Distinction', color: '#00D68F' },
    { min: 6.75, label: 'First Class', color: '#FFE135' },
    { min: 6.25, label: 'Higher Second Class', color: '#FFB703' },
    { min: 5.75, label: 'Second Class', color: '#F26522' },
    { min: 4.0, label: 'Pass Class', color: '#FF6B9D' },
  ],
};

/* ───────── TOOLKIT: AICTE ACTIVITY POINTS PLANNER ─────────
   Point values are indicative: align with the AICTE booklet / TCET norms. */
export const aicteConfig = { target: 100 };
export const aicteActivities = [
  { id: 'a-membership', label: 'ISTE membership (4-year)', points: 3, group: 'Membership' },
  { id: 'a-acstem', label: 'AC-STEM 9.0 · Participation', points: 6, group: 'Flagship' },
  { id: 'a-fiesta', label: 'ISTE FIESTA · Participation', points: 4, group: 'Flagship' },
  { id: 'a-edufair', label: 'EDU-FAIR · Volunteering', points: 5, group: 'Flagship' },
  { id: 'a-multicon', label: 'MULTICON-W · Paper presentation', points: 10, group: 'Research' },
  { id: 'a-byte', label: 'THE BYTE · Published article', points: 5, group: 'Research' },
  { id: 'a-buildathon', label: 'Web & AI Buildathon · Participation', points: 8, group: 'Workshops' },
  { id: 'a-buildathon-win', label: 'Web & AI Buildathon · Podium finish', points: 12, group: 'Workshops' },
  { id: 'a-docs', label: 'Technical Documentation Bootcamp', points: 5, group: 'Workshops' },
  { id: 'a-committee', label: 'Working committee service (full term)', points: 10, group: 'Leadership' },
];

/* ───────── TOOLKIT: HACKATHON IDEA SPINNER ───────── */
export const hackathonReels = {
  domains: ['Campus Life', 'Mumbai Commute', 'Student Finance', 'Health & Wellness', 'Sustainability', 'Education', 'Accessibility', 'Local Business'],
  stacks: ['React + Supabase', 'Next.js + Gemini API', 'Flask + SQLite', 'Flutter + Firebase', 'Vite + Framer Motion', 'Node + MongoDB', 'Python + Streamlit', 'Svelte + Appwrite'],
  twists: ['Must work offline', 'Voice-first only', 'Built in 24 hours', 'Zero login', 'Hinglish UI', 'One-screen app', 'WCAG AA accessible', 'Include a leaderboard'],
};

/* ───────── DOMAIN MATCHER QUIZ ───────── */
export const domainQuiz = [
  {
    id: 'q1',
    question: "What's your superpower?",
    options: [
      { id: 'q1a', emoji: '🛠', label: 'Building Systems', scores: { technical: 3, inhouse: 1 } },
      { id: 'q1b', emoji: '🎨', label: 'Designing Visuals', scores: { creative: 3 } },
      { id: 'q1c', emoji: '🎤', label: 'Pitching & Outreach', scores: { sponsorship: 3, pr: 2 } },
      { id: 'q1d', emoji: '✍️', label: 'Writing & Research', scores: { publication: 3, pr: 1 } },
      { id: 'q1e', emoji: '🧭', label: 'Managing Live Crowds', scores: { inhouse: 3, hospitality: 2 } },
    ],
  },
  {
    id: 'q2',
    question: 'Where are you on event day?',
    options: [
      { id: 'q2a', emoji: '🎛', label: 'At the control desk with mics & projectors', scores: { technical: 3 } },
      { id: 'q2b', emoji: '📸', label: 'Front row with a camera', scores: { creative: 3, pr: 1 } },
      { id: 'q2c', emoji: '🤝', label: 'Greeting guests at the entrance', scores: { hospitality: 3, inhouse: 1 } },
      { id: 'q2d', emoji: '📱', label: 'Phone in hand, posting live', scores: { pr: 3, creative: 1 } },
      { id: 'q2e', emoji: '💼', label: 'At a booth talking to sponsors', scores: { sponsorship: 3 } },
      { id: 'q2f', emoji: '📚', label: 'In a quiet corner editing a draft', scores: { publication: 3 } },
    ],
  },
  {
    id: 'q3',
    question: 'Pick your go-to tool',
    options: [
      { id: 'q3a', emoji: '💻', label: 'Laptop + terminal', scores: { technical: 3 } },
      { id: 'q3b', emoji: '🖌', label: 'Canva / Photoshop', scores: { creative: 3 } },
      { id: 'q3c', emoji: '📝', label: 'Google Docs', scores: { publication: 3, sponsorship: 1 } },
      { id: 'q3d', emoji: '📞', label: 'Phone & WhatsApp', scores: { pr: 2, sponsorship: 2, hospitality: 1 } },
      { id: 'q3e', emoji: '📋', label: 'Clipboard & checklist', scores: { inhouse: 3, hospitality: 1 } },
    ],
  },
];

/* ───────── DEMO MEMBER PORTAL ───────── */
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
  { id: 'n1', title: 'AC-STEM 9.0 Check-In Open', body: 'Your pass is live. Show your member QR at the entrance on Dec 12.', time: '2h ago', unread: true, accent: '#F26522' },
  { id: 'n2', title: 'THE BYTE Vol. 14 Submissions', body: 'Send your article to the Publication Domain via the portal.', time: '1d ago', unread: true, accent: '#5546FF' },
  { id: 'n3', title: 'MULTICON-W Paper Deadline', body: 'Format your paper to the MULTICON guidelines before the deadline.', time: '3d ago', unread: true, accent: '#00D68F' },
];

export const participatedEvents = [
  { id: 'p1', eventId: 'web-ai-buildathon', title: 'Web & AI Buildathon', result: 'Finalist', points: 8, accent: '#FF6B9D' },
  { id: 'p2', eventId: 'tech-doc-bootcamp', title: 'Technical Documentation Bootcamp', result: 'Participant', points: 5, accent: '#00B4D8' },
  { id: 'p3', eventId: 'iste-fiesta', title: 'ISTE FIESTA · Quiz Arena', result: 'Winner', points: 8, accent: '#FFE135' },
];