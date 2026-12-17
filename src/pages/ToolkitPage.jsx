import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Calculator,
  Check,
  Clock,
  Copy,
  Cpu,
  FileText,
  Plus,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  aicteConfig,
  palette,
  publications,
  sgpaConfig,
} from '../data/isteData';
import {
  ArrowUpRight,
  ConfettiBurst,
  SparkIcon,
  Squiggle,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';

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

/* ═════════════ 1 · MAGAZINE SPREAD MODAL ═════════════ */
function PublicationModal({ pub, onClose }) {
  useEffect(() => {
    if (!pub) return undefined;
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [pub, onClose]);

  return (
    <AnimatePresence>
      {pub && (
        <div className="fixed inset-0 z-[8500] grid place-items-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-iste-ink/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={pub.title}
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            className="relative z-10 w-full max-w-2xl rounded-[2rem] border-[1.5px] border-iste-ink p-6 shadow-hard-lg sm:p-8"
            style={{ background: pub.tint }}
          >
            <div className="flex items-start justify-between gap-4">
              <span
                className="rounded-full border-[1.5px] border-iste-ink px-3.5 py-1 font-mono text-xs font-bold"
                style={{ background: pub.accent, color: pub.onAccent }}
              >
                {pub.issue} · {pub.status}
              </span>
              <button
                type="button"
                aria-label="Close preview"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-paper shadow-hard-sm"
              >
                <X size={19} strokeWidth={2.6} />
              </button>
            </div>

            <h3 className="display-md mt-4 text-iste-ink">{pub.title}</h3>
            <p className="font-mono text-xs font-bold text-iste-body">{pub.subtitle}</p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-iste-body">
              {pub.description}
            </p>

            <div className="mt-6 rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-paper p-5 shadow-hard-sm">
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                EDITION HIGHLIGHTS
              </p>
              <ul className="mt-4 divide-y divide-iste-ink/10">
                {pub.highlights.map((h, i) => (
                  <li
                    key={h}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm font-semibold text-iste-ink"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-iste-orange">
                        0{i + 1}
                      </span>
                      {h}
                    </span>
                    <SparkIcon size={11} color={palette.indigo} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              {pub.pdf ? (
                <MagneticButton href={pub.pdf} variant="orange" size="md">
                  Download PDF <ArrowUpRight size={17} />
                </MagneticButton>
              ) : (
                <span className="rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-4 py-2 font-mono text-xs font-bold text-iste-ink">
                  PDF edition releasing soon via Publication Domain
                </span>
              )}
              <MagneticButton onClick={onClose} variant="white" size="sm">
                Close
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ═════════════ 2 · TOOL 1: MU SGPA → PERCENTAGE CONVERTER ═════════════ */
const SGPA_PRESETS = [7.5, 8.25, 8.85, 9.5];

function SgpaConverterWidget() {
  const [sgpa, setSgpa] = useState(8.65);

  const clamped = Math.min(
    sgpaConfig.max,
    Math.max(sgpaConfig.min, Number.isNaN(sgpa) ? 7.5 : sgpa),
  );
  const pct = Math.min(100, Math.max(0, clamped * sgpaConfig.multiplier + sgpaConfig.offset));
  const band =
    sgpaConfig.bands.find((b) => clamped >= b.min) ||
    sgpaConfig.bands[sgpaConfig.bands.length - 1];

  const R = 64;
  const C = 2 * Math.PI * R;
  const dash = (pct / 100) * C;

  return (
    <div className="flex h-full flex-col justify-between rounded-[1.85rem] border-[1.5px] border-iste-ink bg-iste-paper p-6 shadow-hard">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-sky px-3 py-1 font-mono text-[11px] font-bold text-iste-ink">
            <Calculator size={13} /> MU SGPA CONVERTER
          </span>
          <span className="font-mono text-[10px] font-bold text-iste-body">7.1 × SGPA + 11</span>
        </div>

        <div className="relative mx-auto my-5 grid h-44 w-44 place-items-center">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
            <circle cx="80" cy="80" r={R} fill="none" stroke="#0B1248" strokeOpacity="0.1" strokeWidth="16" />
            <motion.circle
              cx="80"
              cy="80"
              r={R}
              fill="none"
              stroke={band.color}
              strokeWidth="16"
              strokeLinecap="round"
              animate={{ strokeDasharray: `${dash} ${C - dash}` }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className="font-display text-3xl font-extrabold tracking-tight text-iste-ink">
                {pct.toFixed(2)}%
              </p>
              <p className="font-mono text-[10px] font-bold text-iste-body">EST. PERCENTAGE</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <label className="flex items-center gap-2 font-mono text-xs font-bold text-iste-ink">
            <span>SGPA:</span>
            <input
              type="number"
              min={sgpaConfig.min}
              max={sgpaConfig.max}
              step={0.05}
              value={clamped}
              onChange={(e) => setSgpa(parseFloat(e.target.value))}
              className="w-20 rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-2 py-1 text-center font-mono text-xs font-extrabold text-iste-ink"
            />
          </label>
          <span
            className="rounded-full border border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold text-white"
            style={{ background: band.color }}
          >
            {band.label}
          </span>
        </div>

        <input
          type="range"
          min={sgpaConfig.min}
          max={sgpaConfig.max}
          step={sgpaConfig.step}
          value={clamped}
          onChange={(e) => setSgpa(parseFloat(e.target.value))}
          aria-label="SGPA slider"
          className="mt-3 h-3 w-full cursor-pointer appearance-none rounded-full border-[1.5px] border-iste-ink bg-iste-canvas accent-iste-orange"
        />

        <div className="mt-3 flex flex-wrap gap-1.5">
          {SGPA_PRESETS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setSgpa(val)}
              className={`rounded-full border border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                Math.abs(clamped - val) < 0.02
                  ? 'bg-iste-ink text-iste-paper'
                  : 'bg-iste-canvas text-iste-ink hover:bg-iste-yellow'
              }`}
            >
              {val.toFixed(2)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═════════════ 3 · TOOL 2: CUSTOM AICTE HOURS-TO-POINTS LOGBOOK (REWORKED) ═════════════ */
const STORAGE_KEY = 'tcet_iste_aicte_log_v2';
const CATEGORIES = ['Technical', 'Research', 'Workshop', 'Volunteering', 'Leadership'];
const RATE_PRESETS = [0.5, 1, 1.5, 2];

const DEFAULT_LOGS = [
  { id: 'init-1', title: 'AC-STEM 9.0 Participation', category: 'Technical', hours: 6, rate: 1, totalPts: 6 },
  { id: 'init-2', title: 'Technical Documentation Bootcamp', category: 'Workshop', hours: 4, rate: 1, totalPts: 4 },
];

function CustomAicteTracker() {
  const [logs, setLogs] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_LOGS;
    } catch {
      return DEFAULT_LOGS;
    }
  });
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Technical');
  const [hours, setHours] = useState(4);
  const [rate, setRate] = useState(1);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch {
      // ignore storage quota
    }
  }, [logs]);

  const totalPoints = useMemo(
    () => Number(logs.reduce((sum, item) => sum + item.totalPts, 0).toFixed(1)),
    [logs],
  );
  const totalHours = useMemo(
    () => Number(logs.reduce((sum, item) => sum + item.hours, 0).toFixed(1)),
    [logs],
  );
  const pct = Math.min(100, Math.round((totalPoints / aicteConfig.target) * 100));
  const previewPts = Number(((Number(hours) || 0) * (Number(rate) || 0)).toFixed(1));

  const addEntry = (e) => {
    e.preventDefault();
    if (!title.trim() || previewPts <= 0) return;
    const nextTotal = totalPoints + previewPts;
    if (nextTotal >= aicteConfig.target && totalPoints < aicteConfig.target) {
      setBurstKey((k) => k + 1);
    }
    setLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        title: title.trim(),
        category,
        hours: Number(hours),
        rate: Number(rate),
        totalPts: previewPts,
      },
      ...prev,
    ]);
    setTitle('');
  };

  const removeEntry = (id) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[1.85rem] border-[1.5px] border-iste-ink bg-iste-lavender p-6 shadow-hard lg:col-span-2">
      {burstKey > 0 && <ConfettiBurst key={burstKey} count={34} />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-[11px] font-extrabold text-iste-ink">
            <Award size={13} /> CUSTOM AICTE HOURS &amp; POINTS LOGBOOK
          </span>
          <p className="mt-1.5 text-xs font-semibold text-iste-body">
            Enter your event hours and your department’s points/hour rule to track your 100-pt goal.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2 shadow-hard-sm">
          <div className="text-right">
            <p className="font-mono text-[9px] font-bold text-iste-body">LOGGED HOURS</p>
            <p className="font-display text-lg font-extrabold leading-none text-iste-ink">
              {totalHours}h
            </p>
          </div>
          <span className="h-7 w-[1.5px] bg-iste-ink/20" />
          <div className="text-right">
            <p className="font-mono text-[9px] font-bold text-iste-indigo">TOTAL POINTS</p>
            <p className="font-display text-lg font-extrabold leading-none text-iste-indigo">
              {totalPoints} / {aicteConfig.target}
            </p>
          </div>
        </div>
      </div>

      {/* Live Progress Bar */}
      <div className="mt-4">
        <div className="relative h-5 overflow-hidden rounded-full border-[1.5px] border-iste-ink bg-iste-paper p-0.5">
          <motion.div
            className="h-full rounded-full"
            style={{ background: pct >= 100 ? palette.orange : palette.mint }}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          />
          {[25, 50, 75].map((m) => (
            <span
              key={m}
              aria-hidden="true"
              className="absolute inset-y-0 w-[1.5px] bg-iste-ink/20"
              style={{ left: `${m}%` }}
            />
          ))}
        </div>
      </div>

      {/* Add Custom Event Form */}
      <form
        onSubmit={addEntry}
        className="mt-4 grid gap-3 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper p-4 shadow-hard-sm sm:grid-cols-12"
      >
        <div className="sm:col-span-5">
          <label className="block font-mono text-[10px] font-bold text-iste-body">
            EVENT / ACTIVITY NAME
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. MULTICON-W Volunteering"
            className="mt-1 w-full rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-3 py-2 text-xs font-bold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block font-mono text-[10px] font-bold text-iste-body">HOURS</label>
          <input
            type="number"
            min={0.5}
            max={100}
            step={0.5}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="mt-1 w-full rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-3 py-2 font-mono text-xs font-extrabold text-iste-ink"
          />
        </div>

        <div className="sm:col-span-3">
          <label className="block font-mono text-[10px] font-bold text-iste-body">
            PTS / HOUR
          </label>
          <div className="mt-1 flex items-center gap-1.5">
            <input
              type="number"
              min={0.25}
              max={20}
              step={0.25}
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-16 rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-2 py-2 font-mono text-xs font-extrabold text-iste-ink"
            />
            <div className="flex flex-wrap gap-1">
              {RATE_PRESETS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRate(r)}
                  className={`rounded-md border border-iste-ink px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    Number(rate) === r ? 'bg-iste-ink text-white' : 'bg-iste-canvas text-iste-ink'
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1 rounded-xl border-[1.5px] border-iste-ink bg-iste-orange px-3 py-2 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <Plus size={14} strokeWidth={3} /> +{previewPts}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:col-span-12">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full border border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                category === c ? 'bg-iste-indigo text-white' : 'bg-iste-canvas text-iste-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </form>

      {/* Logged Entries */}
      <div className="mt-4 flex max-h-48 flex-col gap-2 overflow-y-auto pr-1" data-lenis-prevent>
        {logs.length === 0 ? (
          <p className="rounded-xl border border-dashed border-iste-ink/30 bg-white/60 py-6 text-center font-mono text-xs font-bold text-iste-body">
            No activities logged yet. Add your first event above!
          </p>
        ) : (
          logs.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-2.5 shadow-hard-sm"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-iste-ink bg-iste-butter px-2 py-0.5 font-mono text-[9px] font-bold text-iste-ink">
                    {item.category}
                  </span>
                  <span className="font-display text-sm font-extrabold text-iste-ink">
                    {item.title}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1 font-mono text-[10px] font-bold text-iste-body">
                  <Clock size={11} /> {item.hours} hrs × {item.rate} pts/hr
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-iste-ink bg-iste-mint px-2.5 py-0.5 font-mono text-xs font-extrabold text-iste-ink">
                  +{item.totalPts} pts
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${item.title}`}
                  onClick={() => removeEntry(item.id)}
                  className="grid h-7 w-7 place-items-center rounded-full border border-iste-ink bg-iste-canvas text-iste-ink hover:bg-iste-rose"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ═════════════ 4 · TOOL 3: BUILDATHON BLUEPRINT STUDIO (REPLACES SLOT MACHINE) ═════════════ */
const ARENA_BLUEPRINTS = {
  Campus: {
    problems: [
      'Smart lab slot & hardware lending tracker for engineering departments',
      'Zero-queue canteen pre-order & break-time estimator for TCET students',
      'Peer-verified past exam paper & study-note search engine',
      'Automated attendance & AICTE event check-in scanner using QR passes',
    ],
    stacks: ['React + Supabase + Tailwind', 'Next.js + Gemini API', 'Python + Streamlit + SQLite', 'Flutter + Firebase'],
    twists: ['Must work completely offline in basement labs', 'Single-screen mobile-first UI', 'Voice-command input mode', 'Live exportable PDF report'],
  },
  Mumbai: {
    problems: [
      'Real-time Western Line local + Metro feeder congestion companion',
      'Monsoon waterlogging crowd-reported safest route mapper',
      'Student PG & affordable tiffin discovery hub around Kandivali–Mira Road',
      'Shared auto-rickshaw fare splitter for daily college commuters',
    ],
    stacks: ['React + Leaflet Maps + Node', 'Next.js + Vercel Edge', 'FastAPI + PostgreSQL', 'PWA + IndexedDB'],
    twists: ['Hinglish / Marathi toggle support', 'Sub-2 second load on 4G', 'Zero-login guest access', 'Live SOS / location-share chip'],
  },
  AI: {
    problems: [
      'Handwritten engineering lab journal scanner that formats clean LaTeX',
      'Mock viva & technical interview coach with instant rubric feedback',
      'Research paper summarizer & citation checker for MULTICON-W authors',
      'Code-error debugger that explains C/Java/Python bugs visually step-by-step',
    ],
    stacks: ['Vite React + Gemini API', 'Python + FastAPI + React', 'Next.js + AI SDK + Supabase', 'Streamlit + Vision Models'],
    twists: ['Cite exact source page for every claim', 'Interactive visual diagram output', 'Works on iPad & phone screens', 'Built-in practice quiz mode'],
  },
  Impact: {
    problems: [
      'Campus e-waste & old textbook exchange marketplace for seniors to FEs',
      'Accessible screen-reader friendly lecture captioner for classrooms',
      'Solar & classroom power-usage telemetry dashboard for green campuses',
      'Blood-donor & emergency campus responder directory with verified badges',
    ],
    stacks: ['React + Firebase + PWA', 'Next.js + Supabase', 'Node.js + MongoDB', 'React Native + Expo'],
    twists: ['WCAG AAA high-contrast toggle', 'Gamified impact streak tracker', 'WhatsApp shareable summary card', 'Zero external paid APIs'],
  },
};

const TEAM_MODES = ['Solo (1)', 'Duo (2)', 'Squad (4)'];

function BuildathonStudioWidget() {
  const arenas = Object.keys(ARENA_BLUEPRINTS);
  const [arena, setArena] = useState('Campus');
  const [teamMode, setTeamMode] = useState('Squad (4)');
  const [idx, setIdx] = useState({ p: 0, s: 0, t: 0 });
  const [copied, setCopied] = useState(false);

  const pool = ARENA_BLUEPRINTS[arena];
  const problem = pool.problems[idx.p % pool.problems.length];
  const stack = pool.stacks[idx.s % pool.stacks.length];
  const twist = pool.twists[idx.t % pool.twists.length];

  const cycleCard = (key) => {
    setIdx((prev) => ({ ...prev, [key]: prev[key] + 1 }));
  };

  const shuffleAll = () => {
    setIdx({
      p: Math.floor(Math.random() * pool.problems.length),
      s: Math.floor(Math.random() * pool.stacks.length),
      t: Math.floor(Math.random() * pool.twists.length),
    });
  };

  const copyBrief = () => {
    const text = `TCET-ISTE Buildathon Blueprint [${arena} · ${teamMode}]\n• Problem: ${problem}\n• Stack: ${stack}\n• Wildcard Constraint: ${twist}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper p-6 shadow-hard-lg lg:col-span-3 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-iste-ink/15 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-orange px-3.5 py-1 font-mono text-[11px] font-extrabold text-iste-ink shadow-hard-sm">
            <Cpu size={13} /> BUILDATHON BLUEPRINT STUDIO
          </span>
          <h3 className="display-md mt-2 text-iste-ink">
            Compose a real hackathon project brief—tap any card to remix it.
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <MagneticButton onClick={shuffleAll} variant="navy" size="sm">
            <Shuffle size={14} /> Remix All
          </MagneticButton>
          <MagneticButton onClick={copyBrief} variant="yellow" size="sm">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Brief Copied!' : 'Copy Pitch Brief'}
          </MagneticButton>
        </div>
      </div>

      {/* Arena & Team Mode Selectors */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-bold tracking-widest text-iste-body">
            MISSION ARENA:
          </span>
          {arenas.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => {
                setArena(a);
                setIdx({ p: 0, s: 0, t: 0 });
              }}
              className={`rounded-full border-[1.5px] border-iste-ink px-3.5 py-1 font-mono text-xs font-bold transition-colors ${
                arena === a
                  ? 'bg-iste-indigo text-white shadow-hard-sm'
                  : 'bg-iste-canvas text-iste-ink hover:bg-iste-lavender'
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {TEAM_MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setTeamMode(m)}
              className={`rounded-full border border-iste-ink px-3 py-1 font-mono text-[10px] font-bold ${
                teamMode === m ? 'bg-iste-ink text-iste-paper' : 'bg-iste-canvas text-iste-ink'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Tactile Tap-to-Remix Blueprint Cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { k: 'p', tag: '01 · PROBLEM STATEMENT', val: problem, bg: 'bg-iste-apricot', accent: palette.orange },
          { k: 's', tag: '02 · RECOMMENDED STACK', val: stack, bg: 'bg-iste-sky', accent: palette.indigo },
          { k: 't', tag: '03 · WILDCARD TWIST', val: twist, bg: 'bg-iste-sage', accent: palette.mint },
        ].map((card) => (
          <motion.button
            key={card.k}
            type="button"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => cycleCard(card.k)}
            className={`group flex min-h-[150px] flex-col justify-between rounded-[1.5rem] border-[1.5px] border-iste-ink p-5 text-left shadow-hard ${card.bg}`}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-extrabold tracking-widest text-iste-ink/75">
                {card.tag}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-iste-ink bg-iste-paper px-2 py-0.5 font-mono text-[9px] font-bold text-iste-ink group-hover:bg-iste-yellow">
                <RotateCcw size={10} /> Tap
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={card.val}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
                className="mt-4 font-display text-lg font-extrabold leading-snug text-iste-ink"
              >
                {card.val}
              </motion.p>
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

/* ═════════════ 5 · 3D EDITORIAL MAGAZINE COVER ═════════════ */
function MagazineCoverCard({ pub, onPreview }) {
  return (
    <TiltCard maxTilt={6} scale={1.015} cursor="open" cursorLabel="READ ↗">
      <div
        onClick={() => onPreview(pub)}
        className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink p-7 shadow-hard-lg"
        style={{ background: pub.tint }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-4 border-r-[1.5px] border-iste-ink/20 bg-iste-ink/10"
        />

        <div className="pl-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink px-3.5 py-1 font-mono text-xs font-bold shadow-hard-sm"
              style={{ background: pub.accent, color: pub.onAccent }}
            >
              <BookOpen size={14} /> {pub.issue}
            </span>
            <span className="rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3 py-1 font-mono text-[11px] font-bold text-iste-ink">
              {pub.status}
            </span>
          </div>

          <p className="mt-6 font-mono text-[10px] font-bold tracking-[0.25em] text-iste-body">
            TCET-ISTE PUBLICATION DOMAIN
          </p>
          <h3 className="display-lg mt-1 text-iste-ink">{pub.title}</h3>
          <p className="mt-1 font-serif text-2xl italic text-iste-indigo">{pub.subtitle}</p>
          <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-iste-body">
            {pub.description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t-[1.5px] border-dashed border-iste-ink/30 pl-3 pt-5">
          <MagneticButton
            onClick={(e) => {
              e.stopPropagation();
              onPreview(pub);
            }}
            variant="navy"
            size="md"
          >
            <FileText size={16} /> Preview Spread
          </MagneticButton>

          <svg
            aria-hidden="true"
            viewBox="0 0 88 28"
            className="h-7 w-22 rounded border border-iste-ink bg-iste-paper p-1"
          >
            {[2, 7, 10, 16, 22, 26, 33, 37, 41, 48, 53, 59, 64, 71, 76, 81].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="2"
                width={idx % 3 === 0 ? 3 : 1.5}
                height="24"
                fill="#0B1248"
              />
            ))}
          </svg>
        </div>
      </div>
    </TiltCard>
  );
}

/* ═════════════ MAIN TOOLKIT PAGE (NO PARTY TOOLS DIRECTORY) ═════════════ */
export default function ToolkitPage() {
  const [selectedPub, setSelectedPub] = useState(null);

  return (
    <main>
      <PublicationModal pub={selectedPub} onClose={() => setSelectedPub(null)} />

      <section className="bg-iste-butter px-5 pb-16 pt-32 blueprint-grid md:px-8 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
            04 — PUBLICATIONS &amp; STUDENT UTILITIES
          </p>
          <h1 className="display-xl mt-3 max-w-4xl text-iste-ink">
            <HeroLine delay={0.2}>PUBLICATIONS</HeroLine>
            <HeroLine delay={0.34}>
              &amp;{' '}
              <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                Toolkit.
              </span>
            </HeroLine>
          </h1>
          <Squiggle width={160} color={palette.indigo} className="mt-3" />
          <p className="mt-5 max-w-2xl text-lg font-medium text-iste-body">
            Browse <strong>THE BYTE</strong> &amp; <strong>MULTICON-W</strong> bulletins, convert
            your MU SGPA, log custom AICTE hours, and compose buildathon blueprints.
          </p>
        </div>
      </section>

      {/* ─── 3D MAGAZINE SHELF ─── */}
      <section className="border-t-[1.5px] border-iste-ink bg-iste-canvas px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-orange">
            01 — CHAPTER PUBLICATIONS
          </p>
          <h2 className="display-lg mt-2 text-iste-ink">
            THE BYTE &amp; <span className="serif-italic text-iste-indigo">Bulletins.</span>
          </h2>

          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {publications.map((pub) => (
              <MagazineCoverCard key={pub.id} pub={pub} onPreview={setSelectedPub} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── STUDENT UTILITIES (SGPA + CUSTOM AICTE + BUILDATHON STUDIO) ─── */}
      <section className="border-t-[1.5px] border-iste-ink bg-iste-ink px-5 py-20 dot-grid-light md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-yellow">
                02 — INTERACTIVE UTILITIES
              </p>
              <h2 className="display-lg mt-2">
                BUILT FOR <span className="serif-italic text-iste-yellow">TCET Engineers.</span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-4 py-1.5 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm">
              <Sparkles size={13} /> Saved Locally on Your Device
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <SgpaConverterWidget />
            <CustomAicteTracker />
            <BuildathonStudioWidget />
          </div>
        </div>
      </section>
    </main>
  );
}