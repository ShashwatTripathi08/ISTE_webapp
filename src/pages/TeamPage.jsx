import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  GraduationCap,
  Layers,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  chapter,
  core,
  domains,
  faculty,
  getDomainById,
  heads,
  joints,
  palette,
} from '../data/isteData';
import {
  ArrowUpRight,
  SparkIcon,
  StickerMembers,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import DraggableSticker from '../components/motion/DraggableSticker';
import { useCursorBind } from '../context/CursorContext';

const TEAM_SECTIONS = [
  { id: 'faculty', label: 'Faculty', count: faculty.length },
  { id: 'core', label: 'Core', count: core.length },
  { id: 'heads', label: 'Heads', count: heads.length },
  { id: 'joints', label: 'Joints', count: joints.length },
];

const CORE_SLIDE_STYLES = [
  {
    bg: '#0B1248',
    fg: '#FFFFFF',
    badgeBg: '#F5A623',
    badgeFg: '#0B1248',
    focus: 'Chapter Vision, Strategy & Institutional Leadership',
    motto: 'Steering TCET-ISTE into a high-craft era of flagship conferences, digital portals, and engineering leadership.',
  },
  {
    bg: '#2E4BFF',
    fg: '#FFFFFF',
    badgeBg: '#FFFDF8',
    badgeFg: '#0B1248',
    focus: 'Cross-Domain Execution & Member Experience',
    motto: 'Uniting all seven domains so every festival, research conference, and technical sprint runs seamlessly from brief to stage.',
  },
  {
    bg: '#F26522',
    fg: '#0B1248',
    badgeBg: '#0B1248',
    badgeFg: '#FFFDF8',
    focus: 'Operations, Official Records & Chapter Coordination',
    motto: 'Keeping timelines disciplined, communication crisp, and official records structured across the 2026–27 term.',
  },
];

const HEAD_JOINT_PAIRS = [
  {
    id: 'sponsorship-pr',
    title: 'Sponsorship & PR',
    accent: '#2E4BFF',
    tint: '#E8EEFF',
    onAccent: '#FFFFFF',
    head: heads.find((h) => h.id === 'anushka-verma'),
    joint: joints.find((j) => j.id === 'tanishq-dahiphale'),
  },
  {
    id: 'technical',
    title: 'Technical Domain',
    accent: '#0284C7',
    tint: '#E4F5FC',
    onAccent: '#FFFFFF',
    head: heads.find((h) => h.id === 'rachita-parab'),
    joint: joints.find((j) => j.id === 'pranjal-baing'),
  },
  {
    id: 'creative-web',
    title: 'Webmaster & Creative',
    accent: '#F26522',
    tint: '#FFF0E4',
    onAccent: '#0B1248',
    head: heads.find((h) => h.id === 'raed-tanwar'),
    joint: joints.find((j) => j.id === 'manya-kasat'),
  },
  {
    id: 'inhouse-events',
    title: 'Event Manager · Inhouse',
    accent: '#F5A623',
    tint: '#FDF4DE',
    onAccent: '#0B1248',
    head: heads.find((h) => h.id === 'krishna-agrawal'),
    joint: joints.find((j) => j.id === 'dishant-jadav'),
  },
  {
    id: 'publication',
    title: 'Publication Domain',
    accent: '#E04365',
    tint: '#FDEBF0',
    onAccent: '#FFFFFF',
    head: heads.find((h) => h.id === 'shreya-dafal'),
    joint: joints.find((j) => j.id === 'nishant-kumar'),
  },
  {
    id: 'treasurer-hospitality',
    title: 'Treasurer & Hospitality',
    accent: '#0FA981',
    tint: '#E3F6F0',
    onAccent: '#0B1248',
    head: heads.find((h) => h.id === 'satyam-choudhary'),
    joint: null,
  },
];

const initialsOf = (name) =>
  name
    .replace(/^(Dr\.|Mr\.|Ms\.)\s+/i, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function HeroLine({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function PhoneActions({ phone, name, copiedId, onCopy }) {
  if (!phone) return null;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <a
        href={`tel:${phone}`}
        className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-bold text-iste-ink hover:bg-iste-orange"
      >
        <Phone size={12} /> {phone}
      </a>
      <button
        type="button"
        aria-label={`Copy ${name}'s phone`}
        onClick={() => onCopy(phone)}
        className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-2.5 py-1 font-mono text-[11px] font-bold text-iste-ink hover:bg-iste-mint"
      >
        {copiedId === phone ? <Check size={12} /> : <Copy size={12} />}
        {copiedId === phone ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

/* ═════════════ 1 · EXECUTIVE GOVERNANCE MATRIX (REPLACES OLD TREE) ═════════════ */
function GovernanceMatrix({ activeTab, onSelect }) {
  const bind = useCursorBind('click', 'JUMP ↓');

  const tiers = [
    {
      id: 'faculty',
      code: 'L1',
      title: 'Faculty Advisory',
      count: '05',
      desc: 'Branch Counsellor, Advisor & Faculty Incharges guiding academic governance.',
      accent: palette.indigo,
      fg: '#FFFFFF',
    },
    {
      id: 'core',
      code: 'L2',
      title: 'Executive Core',
      count: '03',
      desc: 'Chairperson, Vice Chairperson & Secretary steering strategy and direction.',
      accent: palette.orange,
      fg: '#0B1248',
    },
    {
      id: 'heads',
      code: 'L3',
      title: 'Domain Heads',
      count: '06',
      desc: 'Domain leads owning technical, creative, PR, sponsorship, publication & ops.',
      accent: palette.yellow,
      fg: '#0B1248',
    },
    {
      id: 'joints',
      code: 'L4',
      title: 'Joint Leadership',
      count: '06',
      desc: 'Co-leads paired directly with Heads and Core to drive execution velocity.',
      accent: palette.mint,
      fg: '#0B1248',
    },
  ];

  return (
    <div className="overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper shadow-hard-lg">
      {/* Top Blueprint Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-iste-ink bg-iste-ink px-6 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <Layers size={16} className="text-iste-yellow" />
          <span className="font-mono text-xs font-bold tracking-[0.2em]">
            CHAPTER GOVERNANCE ARCHITECTURE · {chapter.term}
          </span>
        </div>
        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-0.5 font-mono text-[10px] font-bold text-iste-yellow">
          SELECT ANY TIER TO INSPECT
        </span>
      </div>

      {/* 4 Interactive Governance Columns */}
      <div className="grid divide-y-[1.5px] divide-iste-ink md:grid-cols-4 md:divide-x-[1.5px] md:divide-y-0">
        {tiers.map((t) => {
          const selected = activeTab === t.id;
          return (
            <motion.button
              key={t.id}
              type="button"
              {...bind}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelect(t.id)}
              className={`group flex flex-col justify-between p-6 text-left transition-colors ${
                selected ? 'bg-iste-lavender' : 'bg-iste-paper hover:bg-iste-canvas'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-lg border-[1.5px] border-iste-ink px-2.5 py-0.5 font-mono text-[11px] font-extrabold shadow-hard-sm"
                    style={{ background: t.accent, color: t.fg }}
                  >
                    {t.code}
                  </span>
                  <span className="font-display text-3xl font-extrabold leading-none text-iste-ink">
                    {t.count}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-xl font-extrabold text-iste-ink">
                  {t.title}
                </h2>
                <p className="mt-2 text-xs font-medium leading-relaxed text-iste-body">
                  {t.desc}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-iste-ink/15 pt-3 font-mono text-[10px] font-bold text-iste-indigo">
                <span>{selected ? 'ACTIVE VIEW' : 'OPEN ROSTER'}</span>
                <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Foundation Layer: 150+ Working Committee Builders across 7 Domains */}
      <div className="border-t-[1.5px] border-iste-ink bg-iste-canvas px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="rounded-lg border-[1.5px] border-iste-ink bg-iste-orange px-2.5 py-1 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm">
              L5 · BASE
            </span>
            <div>
              <p className="font-display text-lg font-extrabold text-iste-ink">
                150+ Working Committee Builders
              </p>
              <p className="font-mono text-[11px] font-bold text-iste-body">
                Active student contributors powering all 7 specialized TCET-ISTE domains
              </p>
            </div>
          </div>
          <Link
            to="/domains"
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-1.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm hover:bg-iste-yellow"
          >
            See 7 Domains <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Visual 7-Domain Color Distribution Bar */}
        <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full border-[1.5px] border-iste-ink">
          {domains.map((d) => (
            <div
              key={d.id}
              title={`${d.name}`}
              style={{ width: `${d.weight}%`, background: d.accent }}
              className="h-full border-r border-iste-ink/30 last:border-r-0"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═════════════ 2 · FACULTY SECTION ═════════════ */
function FacultySection() {
  const counsellor = faculty[0];
  const advisor = faculty[1];
  const incharges = faculty.slice(2);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-ink p-7 text-white shadow-hard-lg dot-grid-light">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-extrabold text-iste-ink">
              <GraduationCap size={14} /> BRANCH COUNSELLOR
            </span>
            <span className="grid h-16 w-16 place-items-center rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper font-display text-2xl font-extrabold text-iste-ink shadow-hard-sm">
              {initialsOf(counsellor.name)}
            </span>
          </div>
          <div className="mt-8">
            <h2 className="display-md text-white">{counsellor.name}</h2>
            <p className="mt-2 font-mono text-xs font-bold text-iste-yellow">
              {counsellor.role} · {chapter.name}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-butter p-7 text-iste-ink shadow-hard-lg">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-1 font-mono text-xs font-extrabold text-iste-ink">
              <GraduationCap size={14} /> FACULTY ADVISOR
            </span>
            <span className="grid h-16 w-16 place-items-center rounded-2xl border-[1.5px] border-iste-ink bg-iste-indigo font-display text-2xl font-extrabold text-white shadow-hard-sm">
              {initialsOf(advisor.name)}
            </span>
          </div>
          <div className="mt-8">
            <h2 className="display-md text-iste-ink">{advisor.name}</h2>
            <p className="mt-2 font-mono text-xs font-bold text-iste-body">
              {advisor.role} · {chapter.college}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {incharges.map((f, i) => (
          <div
            key={f.id}
            className="flex items-center gap-4 rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-paper p-5 shadow-hard"
          >
            <div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[1.5px] border-iste-ink font-display text-xl font-extrabold text-iste-ink shadow-hard-sm"
              style={{
                background: i === 0 ? palette.mint : i === 1 ? palette.orange : palette.cyan,
                color: i === 2 ? '#FFFFFF' : palette.ink,
              }}
            >
              {initialsOf(f.name)}
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-iste-indigo">
                {f.role.toUpperCase()}
              </span>
              <h3 className="mt-0.5 font-display text-xl font-extrabold text-iste-ink">
                {f.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═════════════ 3 · SWIPEABLE ISTE CORE SLIDESHOW (1 PER SLIDE) ═════════════ */
function CoreSlidesSection() {
  const [slide, setSlide] = useState(0);
  const member = core[slide];
  const style = CORE_SLIDE_STYLES[slide % CORE_SLIDE_STYLES.length];
  const dragBind = useCursorBind('drag');

  const prev = () => setSlide((s) => (s - 1 + core.length) % core.length);
  const next = () => setSlide((s) => (s + 1) % core.length);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {core.map((c, idx) => {
            const active = idx === slide;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSlide(idx)}
                className={`rounded-full border-[1.5px] border-iste-ink px-4 py-2 font-mono text-xs font-bold transition-all ${
                  active
                    ? 'bg-iste-ink text-iste-paper shadow-hard-sm'
                    : 'bg-iste-paper text-iste-ink hover:bg-iste-yellow'
                }`}
              >
                0{idx + 1}. {c.role}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <MagneticButton onClick={prev} variant="white" size="sm" aria-label="Previous core member">
            <ChevronLeft size={18} strokeWidth={2.8} />
          </MagneticButton>
          <span className="px-2 font-mono text-xs font-extrabold text-iste-ink">
            0{slide + 1} / 0{core.length}
          </span>
          <MagneticButton onClick={next} variant="white" size="sm" aria-label="Next core member">
            <ChevronRight size={18} strokeWidth={2.8} />
          </MagneticButton>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={member.id}
          {...dragBind}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -55) next();
            else if (info.offset.x > 55) prev();
          }}
          initial={{ opacity: 0, x: 36, scale: 0.985 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -36, scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="relative cursor-grab overflow-hidden rounded-[2.25rem] border-[1.5px] border-iste-ink p-8 shadow-hard-lg active:cursor-grabbing sm:p-12"
          style={{ background: style.bg, color: style.fg }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 right-4 font-display text-[13rem] font-extrabold leading-none opacity-12"
          >
            0{slide + 1}
          </span>

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink px-4 py-1.5 font-mono text-xs font-extrabold shadow-hard-sm"
                style={{ background: style.badgeBg, color: style.badgeFg }}
              >
                <Sparkles size={13} /> ISTE CORE {chapter.term} · SLIDE 0{slide + 1}
              </span>

              <h2 className="display-xl mt-6">{member.name}</h2>
              <p className="mt-3 font-serif text-3xl italic opacity-95 sm:text-4xl">
                {member.role}
              </p>
              <p className="mt-5 max-w-xl text-base font-medium leading-relaxed opacity-90">
                {style.motto}
              </p>

              <div className="mt-6 inline-block rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
                Portfolio: {style.focus}
              </div>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <div className="grid h-44 w-44 place-items-center rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper font-display text-6xl font-extrabold text-iste-ink shadow-hard-lg sm:h-52 sm:w-52 sm:text-7xl">
                {initialsOf(member.name)}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ═════════════ 4 · HEADS PAIRED DIRECTLY WITH THEIR JOINT ═════════════ */
function HeadsPairedSection({ copiedId, onCopy }) {
  return (
    <div className="space-y-4">
      <p className="font-mono text-xs font-bold tracking-[0.16em] text-iste-body">
        EACH DOMAIN HEAD IS PAIRED WITH THEIR MATCHING JOINT FOR DIRECT CLARITY.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        {HEAD_JOINT_PAIRS.map((pair) => (
          <article
            key={pair.id}
            className="flex flex-col overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink shadow-hard"
            style={{ background: pair.tint }}
          >
            <div
              className="flex items-center justify-between gap-3 border-b-[1.5px] border-iste-ink px-6 py-4"
              style={{ background: pair.accent, color: pair.onAccent }}
            >
              <div className="flex items-center gap-2">
                <SparkIcon size={14} color="currentColor" />
                <h2 className="font-display text-2xl font-extrabold tracking-tight">
                  {pair.title}
                </h2>
              </div>
              <Link
                to="/domains"
                className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3 py-1 font-mono text-[10px] font-extrabold text-iste-ink"
              >
                Domain Brief <ArrowUpRight size={11} />
              </Link>
            </div>

            <div className={`grid flex-1 gap-4 p-5 ${pair.joint ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              {pair.head && (
                <div className="flex flex-col justify-between rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper p-5 shadow-hard-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-iste-ink bg-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-paper">
                        DOMAIN HEAD
                      </span>
                      <span
                        className="grid h-10 w-10 place-items-center rounded-xl border-[1.5px] border-iste-ink font-display text-sm font-extrabold"
                        style={{ background: pair.accent, color: pair.onAccent }}
                      >
                        {initialsOf(pair.head.name)}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-iste-ink">
                      {pair.head.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-iste-body">{pair.head.role}</p>
                  </div>
                  <PhoneActions phone={pair.head.phone} name={pair.head.name} copiedId={copiedId} onCopy={onCopy} />
                </div>
              )}

              {pair.joint && (
                <div className="flex flex-col justify-between rounded-2xl border-[1.5px] border-iste-ink bg-iste-canvas p-5 shadow-hard-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-iste-ink bg-iste-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                        JOINT LEAD
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-xl border-[1.5px] border-iste-ink bg-iste-paper font-display text-sm font-extrabold text-iste-ink">
                        {initialsOf(pair.joint.name)}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-iste-ink">
                      {pair.joint.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-iste-body">{pair.joint.role}</p>
                  </div>
                  <PhoneActions phone={pair.joint.phone} name={pair.joint.name} copiedId={copiedId} onCopy={onCopy} />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ═════════════ 5 · JOINTS DIRECTORY ═════════════ */
function JointsSection({ copiedId, onCopy }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {joints.map((j) => {
        const domainObj = j.domainId ? getDomainById(j.domainId) : null;
        const matchedHead = j.domainId
          ? heads.find((h) => h.domainId === j.domainId)
          : core.find((c) => c.role === 'Secretary');

        return (
          <div
            key={j.id}
            className="flex flex-col justify-between rounded-[1.75rem] border-[1.5px] border-iste-ink bg-iste-paper p-6 shadow-hard"
          >
            <div className="flex items-center gap-4">
              <div
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[1.5px] border-iste-ink font-display text-xl font-extrabold shadow-hard-sm"
                style={{
                  background: domainObj ? domainObj.accent : palette.orange,
                  color: domainObj ? domainObj.onAccent : palette.ink,
                }}
              >
                {initialsOf(j.name)}
              </div>
              <div>
                <span className="rounded-full border border-iste-ink bg-iste-lavender px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-indigo">
                  {domainObj ? `${domainObj.short.toUpperCase()} DOMAIN` : 'SECRETARIAT'}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-extrabold text-iste-ink">
                  {j.name}
                </h3>
                <p className="text-xs font-semibold text-iste-body">{j.role}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-iste-ink/15 pt-4">
              {matchedHead && (
                <p className="font-mono text-[11px] font-bold text-iste-body">
                  Co-leads with <span className="text-iste-ink">{matchedHead.name}</span>
                </p>
              )}
              <PhoneActions phone={j.phone} name={j.name} copiedId={copiedId} onCopy={onCopy} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ═════════════ MAIN TEAM PAGE ═════════════ */
export default function TeamPage() {
  const stageRef = useRef(null);
  const contentRef = useRef(null);
  const [activeTab, setActiveTab] = useState('core');
  const [copiedId, setCopiedId] = useState('');
  const tabBind = useCursorBind('click');

  const handleCopy = (phone) => {
    navigator.clipboard?.writeText(phone);
    setCopiedId(phone);
    window.setTimeout(() => setCopiedId(''), 1800);
  };

  const selectAndScroll = (tabId) => {
    setActiveTab(tabId);
    if (contentRef.current) {
      const y = contentRef.current.getBoundingClientRect().top + window.scrollY - 110;
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.7 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <main>
      <section
        ref={stageRef}
        className="relative isolate overflow-hidden bg-iste-rose px-5 pb-16 pt-32 blueprint-grid md:px-8 md:pt-40"
      >
        <DraggableSticker
          constraintsRef={stageRef}
          className="right-[6%] top-[14%] hidden lg:block"
          rotate={8}
          delay={0.4}
        >
          <StickerMembers className="h-auto w-36 xl:w-40" />
        </DraggableSticker>

        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
            03 — COMMITTEE {chapter.term}
          </p>
          <h1 className="display-xl mt-3 max-w-4xl text-iste-ink">
            <HeroLine delay={0.2}>THE HUMANS</HeroLine>
            <HeroLine delay={0.34}>
              BEHIND THE{' '}
              <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                Chapter.
              </span>
            </HeroLine>
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-medium text-iste-body">
            Five faculty mentors, three Executive Core leads, six paired Domain Heads, six Joints,
            and over 150 Working Committee builders across TCET.
          </p>

          <div className="mt-10">
            <GovernanceMatrix activeTab={activeTab} onSelect={selectAndScroll} />
          </div>
        </div>
      </section>

      <section
        ref={contentRef}
        className="border-t-[1.5px] border-iste-ink bg-iste-canvas px-5 py-16 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          {/* Strictly 4 Tabs: Faculty / Core / Heads / Joints */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper p-2 shadow-hard-sm">
              {TEAM_SECTIONS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    {...tabBind}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-xl border-[1.5px] px-5 py-2.5 font-mono text-xs font-bold transition-colors ${
                      active
                        ? 'border-iste-ink text-iste-paper'
                        : 'border-iste-ink/25 bg-iste-canvas text-iste-ink hover:border-iste-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="teamSectionPill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-[10px] bg-iste-ink"
                      />
                    )}
                    <span className="relative z-10">
                      {tab.label} ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-4 py-2 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
              <Users size={14} /> 150+ WC Builders Active
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
            >
              {activeTab === 'faculty' && <FacultySection />}
              {activeTab === 'core' && <CoreSlidesSection />}
              {activeTab === 'heads' && (
                <HeadsPairedSection copiedId={copiedId} onCopy={handleCopy} />
              )}
              {activeTab === 'joints' && (
                <JointsSection copiedId={copiedId} onCopy={handleCopy} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* 150+ Working Committee Banner */}
          <div className="mt-14 rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-indigo p-7 text-white shadow-hard-lg dot-grid-light sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-yellow">
                  WORKING COMMITTEE {chapter.term}
                </p>
                <h3 className="display-md mt-2">
                  Powered by 150+ Builders Across 7 Domains.
                </h3>
                <p className="mt-2 max-w-xl text-sm font-medium text-white/85">
                  From automated certificate pipelines and website engineering to live stage
                  production and editorial review, our Working Committee drives everything forward.
                </p>
              </div>
              <MagneticButton to="/domains" variant="yellow" size="lg">
                Explore All 7 Domains <ArrowUpRight size={19} />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}