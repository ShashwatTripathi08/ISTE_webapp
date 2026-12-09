import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  GraduationCap,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  chapter,
  core,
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
    bg: '#5546FF',
    fg: '#FFFFFF',
    badgeBg: '#FFE135',
    badgeFg: '#0B1248',
    focus: 'Chapter Vision, Strategy & Institutional Leadership',
    motto: 'Steering TCET-ISTE into a new era of flagship events, student portals, and hands-on engineering culture.',
  },
  {
    bg: '#F26522',
    fg: '#0B1248',
    badgeBg: '#FFFFFF',
    badgeFg: '#0B1248',
    focus: 'Cross-Domain Execution & Member Experience',
    motto: 'Uniting all seven domains so every flagship festival, conference, and workshop runs seamlessly from idea to stage.',
  },
  {
    bg: '#00D68F',
    fg: '#0B1248',
    badgeBg: '#0B1248',
    badgeFg: '#FDFBF7',
    focus: 'Operations, Official Records & Chapter Coordination',
    motto: 'Keeping schedules tight, communications crystal clear, and official documentation on point across 2026–27.',
  },
];

/* Paired leadership clusters: each Head matched directly with their Domain Joint */
const HEAD_JOINT_PAIRS = [
  {
    id: 'sponsorship-pr',
    title: 'Sponsorship & PR',
    accent: '#5546FF',
    tint: '#ECE9FF',
    onAccent: '#FFFFFF',
    domainId: 'pr',
    head: heads.find((h) => h.id === 'anushka-verma'),
    joint: joints.find((j) => j.id === 'tanishq-dahiphale'),
  },
  {
    id: 'technical',
    title: 'Technical Domain',
    accent: '#00B4D8',
    tint: '#E0F7FF',
    onAccent: '#0B1248',
    domainId: 'technical',
    head: heads.find((h) => h.id === 'rachita-parab'),
    joint: joints.find((j) => j.id === 'pranjal-baing'),
  },
  {
    id: 'creative-web',
    title: 'Webmaster & Creative',
    accent: '#F26522',
    tint: '#FFF0E5',
    onAccent: '#0B1248',
    domainId: 'creative',
    head: heads.find((h) => h.id === 'raed-tanwar'),
    joint: joints.find((j) => j.id === 'manya-kasat'),
  },
  {
    id: 'inhouse-events',
    title: 'Event Manager · Inhouse',
    accent: '#FFE135',
    tint: '#FFF6C2',
    onAccent: '#0B1248',
    domainId: 'inhouse',
    head: heads.find((h) => h.id === 'krishna-agrawal'),
    joint: joints.find((j) => j.id === 'dishant-jadav'),
  },
  {
    id: 'publication',
    title: 'Publication Domain',
    accent: '#FF6B9D',
    tint: '#FFE4EE',
    onAccent: '#0B1248',
    domainId: 'publication',
    head: heads.find((h) => h.id === 'shreya-dafal'),
    joint: joints.find((j) => j.id === 'nishant-kumar'),
  },
  {
    id: 'treasurer-hospitality',
    title: 'Treasurer & Hospitality',
    accent: '#FFB703',
    tint: '#FFF1CC',
    onAccent: '#0B1248',
    domainId: 'hospitality',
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
        initial={{ y: '112%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Reusable Phone + Copy Pill */
function PhoneActions({ phone, name, copiedId, onCopy }) {
  if (!phone) return null;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <a
        href={`tel:${phone}`}
        className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-bold text-iste-ink hover:bg-iste-orange"
      >
        <Phone size={12} /> {phone}
      </a>
      <button
        type="button"
        aria-label={`Copy ${name}'s phone`}
        onClick={() => onCopy(phone)}
        className="inline-flex items-center gap-1 rounded-full border-2 border-iste-ink bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-iste-ink hover:bg-iste-mint"
      >
        {copiedId === phone ? <Check size={12} /> : <Copy size={12} />}
        {copiedId === phone ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

/* ═════════════ 1 · CLEAN TOP-DOWN CHAPTER ARCHITECTURE PYRAMID ═════════════ */
function ChapterOrgDiagram({ activeTab, onSelect }) {
  const bind = useCursorBind('click');

  const boxClass = (id) =>
    `flex flex-col items-center justify-center rounded-2xl border-2 border-iste-ink px-5 py-3.5 text-center shadow-hard-sm transition-all ${
      activeTab === id
        ? 'bg-iste-ink text-iste-canvas -translate-y-0.5'
        : 'bg-iste-canvas text-iste-ink hover:bg-iste-yellow'
    }`;

  return (
    <div className="rounded-[2.25rem] border-2 border-iste-ink bg-white p-6 shadow-hard-lg sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-iste-ink/10 pb-4">
        <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
          CHAPTER ARCHITECTURE · TAP ANY LEVEL TO JUMP
        </p>
        <span className="rounded-full border-2 border-iste-ink bg-iste-yellow px-3 py-0.5 font-mono text-[11px] font-bold text-iste-ink">
          2026–27 STRUCTURE
        </span>
      </div>

      <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center">
        {/* Level 1: Faculty */}
        <motion.button
          type="button"
          {...bind}
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelect('faculty')}
          className={`w-full max-w-xs ${boxClass('faculty')}`}
        >
          <span className="font-mono text-[10px] font-bold tracking-widest opacity-75">
            MENTORSHIP TIER
          </span>
          <span className="mt-0.5 font-display text-lg font-extrabold">
            Faculty Incharge (5)
          </span>
        </motion.button>

        {/* Connector */}
        <div className="h-6 w-0.5 bg-iste-ink" aria-hidden="true" />

        {/* Level 2: Core */}
        <motion.button
          type="button"
          {...bind}
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelect('core')}
          className={`w-full max-w-sm ${boxClass('core')}`}
        >
          <span className="font-mono text-[10px] font-bold tracking-widest opacity-75">
            EXECUTIVE BOARD
          </span>
          <span className="mt-0.5 font-display text-lg font-extrabold">
            ISTE Core — Chair, Vice Chair &amp; Secretary (3)
          </span>
        </motion.button>

        {/* Branching Connector */}
        <div className="relative h-7 w-full max-w-md" aria-hidden="true">
          <div className="absolute left-1/2 top-0 h-3.5 w-0.5 -translate-x-1/2 bg-iste-ink" />
          <div className="absolute left-1/4 right-1/4 top-3.5 h-0.5 bg-iste-ink" />
          <div className="absolute left-1/4 top-3.5 h-3.5 w-0.5 bg-iste-ink" />
          <div className="absolute right-1/4 top-3.5 h-3.5 w-0.5 bg-iste-ink" />
        </div>

        {/* Level 3: Heads + Joints side-by-side */}
        <div className="grid w-full max-w-xl grid-cols-2 gap-4">
          <motion.button
            type="button"
            {...bind}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect('heads')}
            className={boxClass('heads')}
          >
            <span className="font-mono text-[10px] font-bold tracking-widest opacity-75">
              DOMAIN LEADERSHIP
            </span>
            <span className="mt-0.5 font-display text-lg font-extrabold">
              Domain Heads (6)
            </span>
          </motion.button>

          <motion.button
            type="button"
            {...bind}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect('joints')}
            className={boxClass('joints')}
          >
            <span className="font-mono text-[10px] font-bold tracking-widest opacity-75">
              CO-LEADERSHIP
            </span>
            <span className="mt-0.5 font-display text-lg font-extrabold">
              Joints (6)
            </span>
          </motion.button>
        </div>

        {/* Connector to Working Committee */}
        <div className="h-5 w-0.5 bg-iste-ink" aria-hidden="true" />
        <div className="rounded-full border-2 border-iste-ink bg-iste-mint px-5 py-1.5 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm">
          + 20+ Working Committee Builders Across 7 Domains
        </div>
      </div>
    </div>
  );
}

/* ═════════════ 2 · FACULTY SECTION (FEATURED + MENTOR GRID) ═════════════ */
function FacultySection() {
  const counsellor = faculty[0];
  const advisor = faculty[1];
  const incharges = faculty.slice(2);

  return (
    <div className="space-y-6">
      {/* Top 2 Lead Mentors */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-[2rem] border-2 border-iste-ink bg-iste-indigo p-7 text-white shadow-hard-lg dot-grid-light">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-extrabold text-iste-ink">
              <GraduationCap size={14} /> BRANCH COUNSELLOR
            </span>
            <span className="grid h-16 w-16 place-items-center rounded-2xl border-2 border-iste-ink bg-white font-display text-2xl font-extrabold text-iste-ink shadow-hard-sm">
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

        <div className="flex flex-col justify-between rounded-[2rem] border-2 border-iste-ink bg-iste-yellow p-7 text-iste-ink shadow-hard-lg">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-white px-3.5 py-1 font-mono text-xs font-extrabold text-iste-ink">
              <GraduationCap size={14} /> FACULTY ADVISOR
            </span>
            <span className="grid h-16 w-16 place-items-center rounded-2xl border-2 border-iste-ink bg-iste-ink font-display text-2xl font-extrabold text-iste-yellow shadow-hard-sm">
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

      {/* 3 Faculty Incharges */}
      <div className="grid gap-5 md:grid-cols-3">
        {incharges.map((f, i) => (
          <div
            key={f.id}
            className="flex items-center gap-4 rounded-[1.75rem] border-2 border-iste-ink bg-white p-5 shadow-hard"
          >
            <div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-iste-ink font-display text-xl font-extrabold text-iste-ink shadow-hard-sm"
              style={{
                background: i === 0 ? palette.mint : i === 1 ? palette.pink : palette.cyan,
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

/* ═════════════ 3 · ISTE CORE INTERACTIVE SLIDESHOW (1 CORE MEMBER PER SLIDE) ═════════════ */
function CoreSlidesSection() {
  const [slide, setSlide] = useState(0);
  const member = core[slide];
  const style = CORE_SLIDE_STYLES[slide % CORE_SLIDE_STYLES.length];

  const prev = () => setSlide((s) => (s - 1 + core.length) % core.length);
  const next = () => setSlide((s) => (s + 1) % core.length);

  return (
    <div className="space-y-6">
      {/* Slide Indicator & Arrows */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {core.map((c, idx) => {
            const active = idx === slide;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSlide(idx)}
                className={`rounded-full border-2 border-iste-ink px-4 py-2 font-mono text-xs font-bold transition-all ${
                  active
                    ? 'bg-iste-ink text-iste-canvas shadow-hard-sm'
                    : 'bg-white text-iste-ink hover:bg-iste-yellow'
                }`}
              >
                0{idx + 1}. {c.role}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <MagneticButton onClick={prev} variant="white" size="sm" aria-label="Previous core member">
            <ChevronLeft size={18} strokeWidth={3} />
          </MagneticButton>
          <span className="px-2 font-mono text-xs font-extrabold text-iste-ink">
            0{slide + 1} / 0{core.length}
          </span>
          <MagneticButton onClick={next} variant="white" size="sm" aria-label="Next core member">
            <ChevronRight size={18} strokeWidth={3} />
          </MagneticButton>
        </div>
      </div>

      {/* Full-Width Spotlight Slide */}
      <AnimatePresence mode="wait">
        <motion.div
          key={member.id}
          initial={{ opacity: 0, x: 40, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -40, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="relative overflow-hidden rounded-[2.5rem] border-2 border-iste-ink p-8 shadow-hard-lg sm:p-12"
          style={{ background: style.bg, color: style.fg }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 right-4 font-display text-[13rem] font-extrabold leading-none opacity-15"
          >
            0{slide + 1}
          </span>

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span
                className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink px-4 py-1.5 font-mono text-xs font-extrabold shadow-hard-sm"
                style={{ background: style.badgeBg, color: style.badgeFg }}
              >
                <Sparkles size={14} /> ISTE CORE {chapter.term} · SLIDE 0{slide + 1}
              </span>

              <h2 className="display-xl mt-6">{member.name}</h2>
              <p className="mt-3 font-serif text-3xl italic opacity-95 sm:text-4xl">
                {member.role}
              </p>

              <p className="mt-6 max-w-xl text-base font-semibold leading-relaxed opacity-90">
                {style.motto}
              </p>

              <div className="mt-6 inline-block rounded-2xl border-2 border-iste-ink bg-white/95 px-4 py-2.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
                Focus: {style.focus}
              </div>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <div className="grid h-44 w-44 place-items-center rounded-[2rem] border-2 border-iste-ink bg-iste-canvas font-display text-6xl font-extrabold text-iste-ink shadow-hard-lg sm:h-56 sm:w-56 sm:text-7xl">
                {initialsOf(member.name)}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ═════════════ 4 · HEADS SECTION (PAIRED WITH THEIR MATCHING JOINT) ═════════════ */
function HeadsPairedSection({ copiedId, onCopy }) {
  return (
    <div className="space-y-4">
      <p className="font-mono text-xs font-bold tracking-[0.18em] text-iste-body">
        EACH DOMAIN HEAD IS PAIRED DIRECTLY WITH THEIR CO-LEAD SO YOU KNOW EXACTLY WHO RUNS WHAT.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        {HEAD_JOINT_PAIRS.map((pair) => (
          <article
            key={pair.id}
            className="flex flex-col overflow-hidden rounded-[2rem] border-2 border-iste-ink shadow-hard"
            style={{ background: pair.tint }}
          >
            {/* Domain Header Band */}
            <div
              className="flex items-center justify-between gap-3 border-b-2 border-iste-ink px-6 py-4"
              style={{ background: pair.accent, color: pair.onAccent }}
            >
              <div className="flex items-center gap-2">
                <SparkIcon size={15} color="currentColor" />
                <h2 className="font-display text-2xl font-extrabold tracking-tight">
                  {pair.title}
                </h2>
              </div>
              <Link
                to="/domains"
                className="inline-flex items-center gap-1 rounded-full border-2 border-iste-ink bg-white px-3 py-1 font-mono text-[10px] font-extrabold text-iste-ink"
              >
                Domain Brief <ArrowUpRight size={11} />
              </Link>
            </div>

            {/* Paired Lead Cards */}
            <div className={`grid flex-1 gap-4 p-5 ${pair.joint ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              {/* Head */}
              {pair.head && (
                <div className="flex flex-col justify-between rounded-2xl border-2 border-iste-ink bg-white p-5 shadow-hard-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-iste-ink bg-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-canvas">
                        DOMAIN HEAD
                      </span>
                      <span
                        className="grid h-10 w-10 place-items-center rounded-xl border-2 border-iste-ink font-display text-sm font-extrabold text-iste-ink"
                        style={{ background: pair.accent, color: pair.onAccent }}
                      >
                        {initialsOf(pair.head.name)}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-iste-ink">
                      {pair.head.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-iste-body">
                      {pair.head.role}
                    </p>
                  </div>
                  <PhoneActions
                    phone={pair.head.phone}
                    name={pair.head.name}
                    copiedId={copiedId}
                    onCopy={onCopy}
                  />
                </div>
              )}

              {/* Paired Joint */}
              {pair.joint && (
                <div className="flex flex-col justify-between rounded-2xl border-2 border-iste-ink bg-iste-canvas p-5 shadow-hard-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-iste-ink bg-iste-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                        JOINT LEAD
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-iste-ink bg-white font-display text-sm font-extrabold text-iste-ink">
                        {initialsOf(pair.joint.name)}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-iste-ink">
                      {pair.joint.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-iste-body">
                      {pair.joint.role}
                    </p>
                  </div>
                  <PhoneActions
                    phone={pair.joint.phone}
                    name={pair.joint.name}
                    copiedId={copiedId}
                    onCopy={onCopy}
                  />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ═════════════ 5 · JOINTS DIRECTORY SECTION ═════════════ */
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
            className="flex flex-col justify-between rounded-[1.75rem] border-2 border-iste-ink bg-white p-6 shadow-hard"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-iste-ink font-display text-xl font-extrabold text-iste-ink shadow-hard-sm"
                  style={{ background: domainObj ? domainObj.accent : palette.orange }}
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
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-iste-ink/10 pt-4">
              {matchedHead && (
                <p className="font-mono text-[11px] font-bold text-iste-body">
                  Works with <span className="text-iste-ink">{matchedHead.name}</span>
                </p>
              )}
              <PhoneActions
                phone={j.phone}
                name={j.name}
                copiedId={copiedId}
                onCopy={onCopy}
              />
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
      {/* ─── HERO ─── */}
      <section
        ref={stageRef}
        className="relative isolate overflow-hidden bg-[#FFE8F0] px-5 pb-16 pt-32 dot-grid md:px-8 md:pt-40"
      >
        <DraggableSticker
          constraintsRef={stageRef}
          className="right-[6%] top-[14%] hidden lg:block"
          rotate={10}
          delay={0.4}
        >
          <StickerMembers className="h-auto w-36 xl:w-44" />
        </DraggableSticker>

        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-indigo">
            03 — COMMITTEE {chapter.term}
          </p>
          <h1 className="display-xl mt-3 max-w-4xl text-iste-ink">
            <HeroLine delay={0.2}>THE HUMANS</HeroLine>
            <HeroLine delay={0.34}>
              BEHIND THE{' '}
              <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                Hype.
              </span>
            </HeroLine>
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-medium text-iste-body">
            Five faculty mentors, three Core leads, six paired Domain Heads, and six Joints steering
            TCET-ISTE.
          </p>

          <div className="mt-10">
            <ChapterOrgDiagram activeTab={activeTab} onSelect={selectAndScroll} />
          </div>
        </div>
      </section>

      {/* ─── DEDICATED SECTION SWITCHER (NO "ALL" TAB — ONLY FACULTY / CORE / HEADS / JOINTS) ─── */}
      <section
        ref={contentRef}
        className="border-t-2 border-iste-ink bg-iste-canvas px-5 py-16 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2 rounded-2xl border-2 border-iste-ink bg-white p-2 shadow-hard-sm">
              {TEAM_SECTIONS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    {...tabBind}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-xl border-2 px-5 py-2.5 font-mono text-xs font-bold transition-colors ${
                      active
                        ? 'border-iste-ink text-iste-canvas'
                        : 'border-iste-ink/20 bg-iste-canvas text-iste-ink hover:border-iste-ink'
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

            <div className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-yellow px-4 py-2 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
              <Users size={14} /> TCET-ISTE {chapter.term}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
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

          {/* Working Committee Banner */}
          <div className="mt-14 rounded-[2.25rem] border-2 border-iste-ink bg-iste-indigo p-7 text-white shadow-hard-lg dot-grid-light sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-yellow">
                  WORKING COMMITTEE {chapter.term}
                </p>
                <h3 className="display-md mt-2">
                  Backed by 20+ Technical &amp; Domain Builders.
                </h3>
                <p className="mt-2 max-w-xl text-sm font-medium text-white/85">
                  From automated certificate pipelines and website engineering to live stage
                  execution, our Working Committee keeps all 7 domains shipping.
                </p>
              </div>
              <MagneticButton to="/domains" variant="yellow" size="lg">
                Explore All 7 Domains <ArrowUpRight size={20} />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}