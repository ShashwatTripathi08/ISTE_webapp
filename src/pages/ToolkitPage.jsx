import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Calculator,
  Check,
  Copy,
  Dices,
  ExternalLink,
  FileText,
  Lock,
  RotateCcw,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';
import {
  aicteActivities,
  aicteConfig,
  hackathonReels,
  palette,
  publications,
  resourceCategories,
  resources,
  sgpaConfig,
} from '../data/isteData';
import {
  ArrowUpRight,
  ConfettiBurst,
  SparkIcon,
  Squiggle,
  StickerBolt,
  StickerPlane,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';
import DraggableSticker from '../components/motion/DraggableSticker';
import { useCursorBind } from '../context/CursorContext';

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

/* ═════════════ 1 · MAGAZINE SPREAD PREVIEW MODAL ═════════════ */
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
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="relative z-10 w-full max-w-2xl rounded-[2rem] border-2 border-iste-ink p-6 shadow-hard-lg sm:p-8"
            style={{ background: pub.tint }}
          >
            <div className="flex items-start justify-between gap-4">
              <span
                className="rounded-full border-2 border-iste-ink px-3.5 py-1 font-mono text-xs font-bold"
                style={{ background: pub.accent, color: pub.onAccent }}
              >
                {pub.issue} · {pub.status}
              </span>
              <motion.button
                type="button"
                aria-label="Close publication preview"
                whileTap={{ scale: 0.88, rotate: -10 }}
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-iste-ink bg-white shadow-hard-sm"
              >
                <X size={20} strokeWidth={2.75} />
              </motion.button>
            </div>

            <h3 className="display-md mt-4 text-iste-ink">{pub.title}</h3>
            <p className="font-mono text-xs font-bold text-iste-body">{pub.subtitle}</p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-iste-body">
              {pub.description}
            </p>

            {/* Editorial Table of Contents Spread */}
            <div className="mt-6 rounded-[1.5rem] border-2 border-iste-ink bg-white p-5 shadow-hard-sm">
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                TABLE OF CONTENTS · HIGHLIGHTS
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
                  Download PDF <ArrowUpRight size={18} />
                </MagneticButton>
              ) : (
                <span className="rounded-full border-2 border-iste-ink bg-iste-yellow px-4 py-2 font-mono text-xs font-bold text-iste-ink">
                  PDF dropping soon via Publication Domain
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

  const clamped = Math.min(sgpaConfig.max, Math.max(sgpaConfig.min, Number.isNaN(sgpa) ? 7.5 : sgpa));
  const pct = Math.min(100, Math.max(0, clamped * sgpaConfig.multiplier + sgpaConfig.offset));
  const band =
    sgpaConfig.bands.find((b) => clamped >= b.min) ||
    sgpaConfig.bands[sgpaConfig.bands.length - 1];

  const R = 64;
  const C = 2 * Math.PI * R;
  const dash = (pct / 100) * C;

  return (
    <div className="flex h-full flex-col justify-between rounded-[2rem] border-2 border-iste-ink bg-white p-6 shadow-hard">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-iste-sky px-3 py-1 font-mono text-[11px] font-bold text-iste-ink">
            <Calculator size={13} /> MU SGPA CONVERTER
          </span>
          <span className="font-mono text-[10px] font-bold text-iste-body">7.1 × SGPA + 11</span>
        </div>

        {/* SVG Radial Gauge */}
        <div className="relative mx-auto my-5 grid h-44 w-44 place-items-center">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={R}
              fill="none"
              stroke="#0B1248"
              strokeOpacity="0.1"
              strokeWidth="16"
            />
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
              <p className="font-mono text-[10px] font-bold text-iste-body">EQUIVALENT</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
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
              className="w-20 rounded-xl border-2 border-iste-ink bg-iste-canvas px-2 py-1 text-center font-mono text-xs font-extrabold text-iste-ink"
            />
          </label>
          <span
            className="rounded-full border border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink"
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
          className="mt-3 h-3 w-full cursor-pointer appearance-none rounded-full border-2 border-iste-ink bg-iste-canvas accent-iste-orange"
        />

        <div className="mt-3 flex flex-wrap gap-1.5">
          {SGPA_PRESETS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setSgpa(val)}
              className={`rounded-full border border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                Math.abs(clamped - val) < 0.02
                  ? 'bg-iste-ink text-iste-canvas'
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

/* ═════════════ 3 · TOOL 2: AICTE ACTIVITY POINTS PLANNER ═════════════ */
function AictePlannerWidget() {
  const [checked, setChecked] = useState(['a-membership', 'a-acstem', 'a-buildathon']);
  const [burstKey, setBurstKey] = useState(0);

  const totalPoints = useMemo(
    () =>
      aicteActivities
        .filter((a) => checked.includes(a.id))
        .reduce((sum, a) => sum + a.points, 0),
    [checked],
  );

  const toggle = (id) => {
    setChecked((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      const nextPts = aicteActivities
        .filter((a) => next.includes(a.id))
        .reduce((sum, a) => sum + a.points, 0);
      if (nextPts >= aicteConfig.target && totalPoints < aicteConfig.target) {
        setBurstKey((k) => k + 1);
      }
      return next;
    });
  };

  const pct = Math.min(100, Math.round((totalPoints / aicteConfig.target) * 100));

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border-2 border-iste-ink bg-iste-lavender p-6 shadow-hard">
      {burstKey > 0 && <ConfettiBurst key={burstKey} count={30} />}

      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full border-2 border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-[11px] font-bold text-iste-ink">
          AICTE POINTS PLANNER
        </span>
        <span className="font-mono text-xs font-extrabold text-iste-indigo">
          {totalPoints} / {aicteConfig.target} PTS
        </span>
      </div>

      {/* Progress Bar with Milestone Ticks */}
      <div className="mt-4">
        <div className="relative h-5 overflow-hidden rounded-full border-2 border-iste-ink bg-white p-0.5">
          <motion.div
            className="h-full rounded-full"
            style={{ background: pct >= 100 ? palette.orange : palette.mint }}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          />
          {[25, 50, 75].map((mark) => (
            <span
              key={mark}
              aria-hidden="true"
              className="absolute inset-y-0 w-[1.5px] bg-iste-ink/25"
              style={{ left: `${mark}%` }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] font-bold text-iste-body">
          <span>{pct}% of degree goal</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setChecked(aicteActivities.map((a) => a.id))}
              className="underline hover:text-iste-indigo"
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setChecked([])}
              className="underline hover:text-iste-orange"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Checklist */}
      <div
        className="mt-3 flex max-h-56 flex-col gap-2 overflow-y-auto pr-1"
        data-lenis-prevent
      >
        {aicteActivities.map((act) => {
          const active = checked.includes(act.id);
          return (
            <motion.button
              key={act.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => toggle(act.id)}
              className={`flex items-center justify-between gap-2 rounded-xl border-2 border-iste-ink px-3 py-2 text-left text-xs font-bold transition-colors ${
                active ? 'bg-white text-iste-ink shadow-hard-sm' : 'bg-white/55 text-iste-body'
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className={`grid h-4 w-4 shrink-0 place-items-center rounded border border-iste-ink ${
                    active ? 'bg-iste-orange text-iste-ink' : 'bg-white'
                  }`}
                >
                  {active && <Check size={11} strokeWidth={3} />}
                </span>
                <span>{act.label}</span>
              </span>
              <span className="shrink-0 font-mono text-[11px] font-extrabold text-iste-indigo">
                +{act.points}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ═════════════ 4 · TOOL 3: ARCADE HACKATHON IDEA SLOT MACHINE ═════════════ */
function HackathonSpinnerWidget() {
  const [indices, setIndices] = useState([0, 0, 0]);
  const [locked, setLocked] = useState([false, false, false]);
  const [spinning, setSpinning] = useState(false);
  const [copied, setCopied] = useState(false);

  const spin = () => {
    if (spinning || locked.every(Boolean)) return;
    setSpinning(true);
    let ticks = 0;
    const id = window.setInterval(() => {
      ticks += 1;
      setIndices((prev) => [
        locked[0] ? prev[0] : Math.floor(Math.random() * hackathonReels.domains.length),
        locked[1] ? prev[1] : Math.floor(Math.random() * hackathonReels.stacks.length),
        locked[2] ? prev[2] : Math.floor(Math.random() * hackathonReels.twists.length),
      ]);
      if (ticks >= 7) {
        window.clearInterval(id);
        setSpinning(false);
      }
    }, 65);
  };

  const toggleLock = (idx) => {
    setLocked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const domainVal = hackathonReels.domains[indices[0]];
  const stackVal = hackathonReels.stacks[indices[1]];
  const twistVal = hackathonReels.twists[indices[2]];

  const copyIdea = () => {
    navigator.clipboard?.writeText(
      `TCET-ISTE Hackathon Prompt: Build a "${domainVal}" app using ${stackVal} — Twist: ${twistVal}`,
    );
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const reels = [
    { label: 'PROBLEM DOMAIN', val: domainVal, bg: 'bg-white' },
    { label: 'TECH STACK', val: stackVal, bg: 'bg-iste-yellow' },
    { label: 'WILDCARD TWIST', val: twistVal, bg: 'bg-iste-mint' },
  ];

  return (
    <div className="flex h-full flex-col justify-between rounded-[2rem] border-2 border-iste-ink bg-iste-apricot p-6 shadow-hard">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-iste-orange px-3 py-1 font-mono text-[11px] font-bold text-iste-ink">
            <Dices size={13} /> IDEA SLOT MACHINE
          </span>
          <div className="flex items-center gap-1.5">
            {locked.some(Boolean) && (
              <button
                type="button"
                aria-label="Unlock all reels"
                onClick={() => setLocked([false, false, false])}
                className="grid h-7 w-7 place-items-center rounded-full border border-iste-ink bg-white"
              >
                <RotateCcw size={12} />
              </button>
            )}
            <button
              type="button"
              onClick={copyIdea}
              className="inline-flex items-center gap-1 rounded-full border border-iste-ink bg-white px-2.5 py-1 font-mono text-[10px] font-bold"
            >
              {copied ? <Check size={11} /> : <Copy size={11} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {reels.map((reel, idx) => (
            <div
              key={reel.label}
              className={`flex items-center justify-between gap-2 rounded-2xl border-2 border-iste-ink px-4 py-2.5 shadow-hard-sm ${reel.bg}`}
            >
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-bold tracking-widest text-iste-ink/70">
                  {reel.label}
                </p>
                <motion.p
                  key={`${reel.label}-${reel.val}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.14 }}
                  className="truncate font-display text-base font-extrabold text-iste-ink"
                >
                  {reel.val}
                </motion.p>
              </div>
              <button
                type="button"
                aria-label={locked[idx] ? `Unlock ${reel.label}` : `Lock ${reel.label}`}
                onClick={() => toggleLock(idx)}
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-iste-ink transition-colors ${
                  locked[idx] ? 'bg-iste-ink text-iste-yellow' : 'bg-white/80 text-iste-ink'
                }`}
              >
                {locked[idx] ? <Lock size={13} /> : <Unlock size={13} />}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <MagneticButton
          onClick={spin}
          variant="navy"
          size="md"
          disabled={spinning || locked.every(Boolean)}
          className="w-full"
        >
          {locked.every(Boolean)
            ? 'Unlock a reel to spin'
            : spinning
            ? 'Rolling Reels...'
            : 'Spin for Hackathon Idea 🎲'}
        </MagneticButton>
      </div>
    </div>
  );
}

/* ═════════════ 5 · 3D EDITORIAL MAGAZINE COVER CARD ═════════════ */
function MagazineCoverCard({ pub, onPreview }) {
  return (
    <TiltCard maxTilt={7} scale={1.02} cursor="open" cursorLabel="READ ↗">
      <div
        onClick={() => onPreview(pub)}
        className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-iste-ink p-7 shadow-hard-lg"
        style={{ background: pub.tint }}
      >
        {/* Left Spine Binding Crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-4 border-r-2 border-iste-ink/20 bg-iste-ink/10"
        />

        <div className="pl-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink px-3.5 py-1 font-mono text-xs font-bold shadow-hard-sm"
              style={{ background: pub.accent, color: pub.onAccent }}
            >
              <BookOpen size={14} /> {pub.issue}
            </span>
            <span className="rounded-full border-2 border-iste-ink bg-white px-3 py-1 font-mono text-[11px] font-bold text-iste-ink">
              {pub.status}
            </span>
          </div>

          <p className="mt-6 font-mono text-[10px] font-bold tracking-[0.28em] text-iste-body">
            TCET-ISTE PUBLICATION DOMAIN
          </p>
          <h3 className="display-lg mt-1 text-iste-ink">{pub.title}</h3>
          <p className="mt-1 font-serif text-2xl italic text-iste-indigo">{pub.subtitle}</p>
          <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-iste-body">
            {pub.description}
          </p>
        </div>

        {/* Cover Footer + Decorative Issue Barcode */}
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t-2 border-dashed border-iste-ink/30 pl-3 pt-5">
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
            className="h-7 w-22 rounded border border-iste-ink bg-white p-1"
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

/* ═════════════ MAIN TOOLKIT PAGE ═════════════ */
export default function ToolkitPage() {
  const stageRef = useRef(null);
  const [selectedPub, setSelectedPub] = useState(null);
  const [cat, setCat] = useState('All');
  const openBind = useCursorBind('open', 'VISIT ↗');
  const filterBind = useCursorBind('click');

  const visibleResources = useMemo(() => {
    if (cat === 'All') return resources;
    return resources.filter((r) => r.category === cat);
  }, [cat]);

  return (
    <main>
      <PublicationModal pub={selectedPub} onClose={() => setSelectedPub(null)} />

      {/* ─── HERO ─── */}
      <section
        ref={stageRef}
        className="relative isolate overflow-hidden bg-iste-yellow/65 px-5 pb-16 pt-32 dot-grid md:px-8 md:pt-40"
      >
        <DraggableSticker
          constraintsRef={stageRef}
          className="right-[6%] top-[16%] hidden sm:block"
          rotate={-10}
          delay={0.35}
        >
          <StickerPlane className="h-auto w-28 lg:w-36" />
        </DraggableSticker>
        <DraggableSticker
          constraintsRef={stageRef}
          className="bottom-[12%] right-[18%] hidden md:block"
          rotate={12}
          delay={0.5}
        >
          <StickerBolt className="h-auto w-20 lg:w-24" />
        </DraggableSticker>

        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-indigo">
            04 — PUBLICATIONS &amp; PARTY TOOLS
          </p>
          <h1 className="display-xl mt-3 max-w-4xl text-iste-ink">
            <HeroLine delay={0.2}>MAGAZINES, TOOLS</HeroLine>
            <HeroLine delay={0.34}>
              &amp;{' '}
              <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                Cheatcodes.
              </span>
            </HeroLine>
          </h1>
          <Squiggle width={170} color={palette.indigo} className="mt-3" />
          <p className="mt-5 max-w-2xl text-lg font-medium text-iste-body">
            Browse <strong>THE BYTE</strong>, convert your Mumbai University SGPA, map out your
            100-point AICTE target, and spin up hackathon ideas—all free, right in your browser.
          </p>
        </div>
      </section>

      {/* ─── 3D MAGAZINE SHELF ─── */}
      <section className="border-t-2 border-iste-ink bg-iste-canvas px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-orange">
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

      {/* ─── INTERACTIVE STUDENT MINI-TOOLS ─── */}
      <section className="border-t-2 border-iste-ink bg-iste-indigo px-5 py-20 dot-grid-light md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-yellow">
                02 — INTERACTIVE UTILITIES
              </p>
              <h2 className="display-lg mt-2">
                BUILT FOR <span className="serif-italic text-iste-yellow">TCET Engineers.</span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-iste-yellow px-4 py-1.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
              <Sparkles size={14} /> 100% Client-Side · Instant
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <SgpaConverterWidget />
            <AictePlannerWidget />
            <HackathonSpinnerWidget />
          </div>
        </div>
      </section>

      {/* ─── CURATED "PARTY TOOLS" DIRECTORY ─── */}
      <section className="border-t-2 border-iste-ink bg-iste-canvas px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-orange">
                03 — PARTY TOOLS DIRECTORY
              </p>
              <h2 className="display-lg mt-2 text-iste-ink">
                FREE <span className="serif-italic text-iste-indigo">Builder Stack.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-full border-2 border-iste-ink bg-white p-1.5 shadow-hard-sm">
              {resourceCategories.map((c) => {
                const active = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    {...filterBind}
                    onClick={() => setCat(c)}
                    className="relative rounded-full px-3.5 py-1.5 font-mono text-xs font-bold"
                  >
                    {active && (
                      <motion.span
                        layoutId="resourceFilterPill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-iste-ink"
                      />
                    )}
                    <span className={`relative z-10 ${active ? 'text-iste-canvas' : 'text-iste-ink'}`}>
                      {c}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibleResources.map((res) => (
                <motion.a
                  key={res.id}
                  layout
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...openBind}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -6, rotate: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex flex-col justify-between rounded-[1.75rem] border-2 border-iste-ink p-5 shadow-hard transition-shadow hover:shadow-hard-lg"
                  style={{ background: res.accent }}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-iste-ink bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                        {res.category}
                      </span>
                      <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-iste-ink bg-white text-iste-ink">
                        <ExternalLink size={14} />
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold leading-tight text-iste-ink">
                      {res.name}
                    </h3>
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-iste-ink/85">
                      {res.blurb}
                    </p>
                  </div>
                  <p className="mt-5 font-mono text-[11px] font-bold text-iste-ink underline">
                    Launch tool ↗
                  </p>
                </motion.a>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </main>
  );
}