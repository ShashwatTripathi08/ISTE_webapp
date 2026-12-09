import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';
import {
  Award,
  CalendarCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Fingerprint,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  chapter,
  domains,
  events,
  marqueeBottom,
  marqueeTop,
  memberGrowth,
  membershipBenefits,
  palette,
} from '../data/isteData';
import {
  ArrowUpRight,
  CurvyArrow,
  GearSeal,
  SparkIcon,
  StickerACSTEM,
  StickerBolt,
  StickerGear,
  StickerMembers,
  StickerPlane,
  StickerSmiley,
  StickerYear,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';
import DraggableSticker from '../components/motion/DraggableSticker';
import KineticMarquee from '../components/motion/KineticMarquee';
import { useCursorBind } from '../context/CursorContext';

const fmt = (n) => n.toLocaleString('en-IN');

const rise = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

function SectionHead({ kicker, kickerClass = 'text-iste-orange', titleClass = 'text-iste-ink', children, right = null }) {
  return (
    <div className="mx-auto mb-10 flex max-w-7xl flex-wrap items-end justify-between gap-6 md:mb-14">
      <motion.div {...rise}>
        <p className={`mb-3 font-mono text-xs font-bold tracking-[0.25em] ${kickerClass}`}>{kicker}</p>
        <h2 className={`display-lg ${titleClass}`}>{children}</h2>
      </motion.div>
      {right}
    </div>
  );
}

function smoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x},${p2.y}`;
  }
  return d;
}

/* ═════════════ 1 · HERO ═════════════ */
const HERO_STICKERS = [
  { key: 'year', Comp: StickerYear, pos: 'left-[3%] top-[17%] md:left-[5%] md:top-[19%]', size: 'w-24 sm:w-32 lg:w-40', rotate: -10, delay: 0.9 },
  { key: 'acstem', Comp: StickerACSTEM, pos: 'right-[3%] top-[13%] md:right-[5%] md:top-[15%]', size: 'w-36 sm:w-48 lg:w-60', rotate: 7, delay: 1.0 },
  { key: 'members', Comp: StickerMembers, pos: 'right-[4%] bottom-[9%] md:right-[7%] md:bottom-[13%]', size: 'w-28 sm:w-36 lg:w-44', rotate: 12, delay: 1.1 },
  { key: 'gear', Comp: StickerGear, pos: 'left-[5%] bottom-[7%] md:left-[8%] md:bottom-[10%]', size: 'w-20 sm:w-28 lg:w-32', rotate: 0, delay: 1.2 },
  { key: 'bolt', Comp: StickerBolt, pos: 'left-[40%] top-[11%]', size: 'w-16 sm:w-20 lg:w-24', rotate: 14, delay: 1.3 },
  { key: 'smiley', Comp: StickerSmiley, pos: 'left-[46%] bottom-[5%]', size: 'w-20 sm:w-24 lg:w-28', rotate: -8, delay: 1.4 },
];

function HeroLine({ children, delay }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: '112%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Hero() {
  const stageRef = useRef(null);
  const [grabbed, setGrabbed] = useState(false);

  return (
    <section
      ref={stageRef}
      className="relative isolate overflow-hidden px-5 pb-20 pt-32 dot-grid md:px-8 md:pt-40"
      style={{ minHeight: '100svh' }}
    >
      {HERO_STICKERS.map(({ key, Comp, pos, size, rotate, delay }) => (
        <DraggableSticker
          key={key}
          constraintsRef={stageRef}
          className={pos}
          rotate={rotate}
          delay={delay}
          onFirstGrab={() => setGrabbed(true)}
        >
          <Comp className={`h-auto ${size}`} />
        </DraggableSticker>
      ))}

      <div
        className="pointer-events-none relative z-[5] mx-auto flex max-w-7xl flex-col justify-center"
        style={{ minHeight: 'calc(100svh - 11rem)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-iste-ink bg-white px-4 py-1.5 font-mono text-xs font-bold tracking-wider shadow-hard-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 animate-radar rounded-full bg-iste-orange" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-iste-orange" />
          </span>
          TCET-ISTE · STUDENT CHAPTER · {chapter.term}
        </motion.div>

        <h1 className="display-xl text-iste-ink">
          <HeroLine delay={0.5}>THE ENGINEERING</HeroLine>
          <HeroLine delay={0.62}>
            CLUB THAT{' '}
            <span className="serif-italic text-[1.1em] font-normal normal-case tracking-normal text-iste-orange">
              actually
            </span>
          </HeroLine>
          <HeroLine delay={0.74}>
            BUILDS<span className="text-iste-orange">.</span>
            <SparkIcon size="0.55em" color={palette.indigo} stroke className="ml-4 inline-block animate-spin-slow align-middle" />
          </HeroLine>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mt-8 max-w-xl text-lg font-medium text-iste-body md:text-xl"
        >
          Seven domains. {fmt(2040)}+ members. Flagship events, a research conference and a magazine,
          all run by students at TCET, Kandivali.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton to="/events" variant="orange" size="lg">
            Explore AC-STEM 9.0 <ArrowUpRight size={20} />
          </MagneticButton>
          <MagneticButton to="/portal" variant="white" size="lg">
            Member Portal
          </MagneticButton>
        </motion.div>

        <AnimatePresence>
          {!grabbed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 2.2 } }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-10 inline-flex items-center gap-2 font-mono text-xs font-bold text-iste-body"
            >
              <CurvyArrow width={64} color={palette.ink} className="-scale-x-100 rotate-12" />
              psst — drag the stickers around!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ═════════════ 2 · UNCLIPPED CROSSING RIBBONS ═════════════ */
function Ribbons() {
  return (
    <div
      className="relative flex min-h-[250px] flex-col justify-center overflow-x-clip py-14 md:min-h-[320px] md:py-20"
      aria-label="Chapter highlights"
    >
      <div className="relative z-10 -mx-[6vw] w-[112vw]">
        <KineticMarquee items={marqueeTop} tone="orange" size="md" rotate={-2.2} speed={2.2} direction={1} />
      </div>
      <div className="relative z-20 -mx-[6vw] -mt-2 w-[112vw] md:-mt-4">
        <KineticMarquee items={marqueeBottom} tone="navy" size="md" rotate={2.2} speed={2.2} direction={-1} />
      </div>
    </div>
  );
}

/* ═════════════ 3 · BENTO INFOGRAPHICS ═════════════ */
const CARD = 'flex h-full flex-col rounded-[2rem] border-2 border-iste-ink p-5 shadow-hard md:p-7';

/* — 3a · Interactive Member Growth Curve (Touch & Mouse reliable) — */
const GW = 600;
const GH = 290;
const BASE = 235;
const gy = (v) => BASE - (v / 2200) * 185;
const pctX = (x) => (x / GW) * 100;
const pctY = (y) => (y / GH) * 100;

function GrowthCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [selected, setSelected] = useState(memberGrowth.length - 1);

  const pts = useMemo(() => memberGrowth.map((d, i) => ({ ...d, x: 64 + i * 118, y: gy(d.total) })), []);
  const line = useMemo(() => smoothPath(pts), [pts]);
  const first = pts[0];
  const last = pts[pts.length - 1];
  const area = `${line} L${last.x},${BASE} L${first.x},${BASE} Z`;
  const paidPt = { x: last.x, y: gy(last.paid) };

  const activeInfo =
    selected === 'paid'
      ? {
          year: '2026–27 · ACTIVE PAID',
          big: `${fmt(last.paid)}+`,
          note: 'Active ₹354 student members enrolled this academic year.',
          accent: palette.orange,
        }
      : {
          year: pts[selected]?.year || last.year,
          big: selected === pts.length - 1 ? `${fmt(pts[selected].total)}+` : fmt(pts[selected].total),
          note: pts[selected]?.note || last.note,
          accent: palette.yellow,
        };

  return (
    <TiltCard cursor="default" maxTilt={2.5} scale={1.01} className="md:col-span-4">
      <div className={`${CARD} bg-white`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-orange">MEMBER GROWTH</p>
            <h3 className="display-md mt-2">
              {fmt(2040)}+ and <span className="serif-italic text-iste-indigo">climbing.</span>
            </h3>
          </div>
          <span className="rounded-full border-2 border-iste-ink bg-iste-canvas px-3 py-1 font-mono text-[10px] font-bold text-iste-body">
            TAP ANY NODE OR YEAR
          </span>
        </div>

        <div ref={ref} className="relative mt-4">
          <svg viewBox={`0 0 ${GW} ${GH}`} className="h-auto w-full" role="img" aria-label="Member growth from 2022–23 to 2026–27">
            <defs>
              <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.orange} stopOpacity="0.34" />
                <stop offset="100%" stopColor={palette.orange} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 1000, 2000].map((v) => (
              <g key={v}>
                <line x1="48" x2="574" y1={gy(v)} y2={gy(v)} stroke={palette.ink} strokeOpacity="0.14" strokeDasharray="4 6" />
                <text x="42" y={gy(v) + 4} textAnchor="end" fontFamily="'JetBrains Mono', monospace" fontSize="10" fontWeight="700" fill={palette.body}>
                  {fmt(v)}
                </text>
              </g>
            ))}
            <motion.path
              d={area}
              fill="url(#growth-fill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: inView ? 1 : 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
            />
            <motion.path
              d={line}
              fill="none"
              stroke={palette.ink}
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: inView ? 1 : 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
            <motion.line
              x1={paidPt.x}
              x2={paidPt.x}
              y1={BASE}
              y2={paidPt.y}
              stroke={palette.orange}
              strokeWidth="3"
              strokeDasharray="5 6"
              initial={{ opacity: 0 }}
              animate={{ opacity: inView ? 1 : 0 }}
              transition={{ delay: 1.3 }}
            />
            {pts.map((p, idx) => (
              <text
                key={p.id}
                x={p.x}
                y="268"
                textAnchor="middle"
                fontFamily="'JetBrains Mono', monospace"
                fontSize="11"
                fontWeight="700"
                fill={selected === idx ? palette.orange : palette.ink}
              >
                {p.year}
              </text>
            ))}
          </svg>

          {/* Large touch-friendly interactive nodes */}
          {pts.map((p, i) => {
            const isSelected = selected === i;
            return (
              <motion.button
                key={p.id}
                type="button"
                aria-label={`${p.year}: ${fmt(p.total)} registered members`}
                className={`absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-iste-ink transition-colors ${
                  isSelected ? 'z-20 bg-iste-orange shadow-hard-sm' : 'z-10 bg-iste-yellow'
                }`}
                style={{ left: `${pctX(p.x)}%`, top: `${pctY(p.y)}%` }}
                initial={{ scale: 0 }}
                animate={{ scale: inView ? (isSelected ? 1.25 : 1) : 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.92 }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setSelected(i);
                }}
                onClick={() => setSelected(i)}
              >
                {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
              </motion.button>
            );
          })}

          {/* Paid 750+ node */}
          <motion.button
            type="button"
            aria-label={`2026–27: ${fmt(last.paid)} active paid members`}
            className={`absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-iste-ink ${
              selected === 'paid' ? 'z-20 bg-iste-indigo shadow-hard-sm' : 'z-10 bg-iste-orange'
            }`}
            style={{ left: `${pctX(paidPt.x)}%`, top: `${pctY(paidPt.y)}%` }}
            initial={{ scale: 0 }}
            animate={{ scale: inView ? (selected === 'paid' ? 1.28 : 1) : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 16 }}
            whileHover={{ scale: 1.35 }}
            whileTap={{ scale: 0.92 }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setSelected('paid');
            }}
            onClick={() => setSelected('paid')}
          />
        </div>

        {/* Always-readable Interactive Milestone Readout Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={String(selected)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-iste-ink p-4 shadow-hard-sm"
            style={{ background: activeInfo.accent }}
          >
            <div>
              <p className="font-mono text-[10px] font-bold tracking-widest text-iste-ink/75">
                {activeInfo.year}
              </p>
              <p className="mt-0.5 text-sm font-bold text-iste-ink">{activeInfo.note}</p>
            </div>
            <p className="font-display text-3xl font-extrabold leading-none text-iste-ink">
              {activeInfo.big}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Quick Year Selector Pills for effortless iPad tapping */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pts.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(idx)}
              className={`rounded-full border-2 border-iste-ink px-3 py-1 font-mono text-[10px] font-bold transition-colors ${
                selected === idx ? 'bg-iste-ink text-iste-canvas' : 'bg-iste-canvas text-iste-ink hover:bg-iste-yellow'
              }`}
            >
              {p.year}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelected('paid')}
            className={`rounded-full border-2 border-iste-ink px-3 py-1 font-mono text-[10px] font-bold transition-colors ${
              selected === 'paid' ? 'bg-iste-orange text-iste-ink' : 'bg-iste-apricot text-iste-ink hover:bg-iste-orange'
            }`}
          >
            ₹354 Paid ({fmt(last.paid)}+)
          </button>
        </div>
      </div>
    </TiltCard>
  );
}

/* — 3b · Radial donut of the 7 domains — */
function DonutCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(null);

  const total = domains.reduce((s, d) => s + d.weight, 0);
  const R = 70;
  const C = 2 * Math.PI * R;
  const GAP = 3;

  let cum = 0;
  const segs = domains.map((d) => {
    const len = (d.weight / total) * C;
    const seg = { d, len, offset: cum };
    cum += len;
    return seg;
  });
  const hoveredDomain = domains.find((d) => d.id === hovered);

  return (
    <TiltCard cursor="default" maxTilt={3} scale={1.01} className="md:col-span-2">
      <div className={`${CARD} bg-iste-lavender`}>
        <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">DOMAIN SPLIT</p>
        <h3 className="display-md mt-2">7 ways to plug in.</h3>

        <div ref={ref} className="relative mx-auto mt-4 aspect-square w-full max-w-[240px]">
          <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Donut chart of the seven domains">
            <g transform="rotate(-90 100 100)">
              <circle cx="100" cy="100" r={R} fill="none" stroke={palette.ink} strokeOpacity="0.08" strokeWidth="34" />
              {segs.map((s, i) => (
                <motion.circle
                  key={s.d.id}
                  cx="100"
                  cy="100"
                  r={R}
                  fill="none"
                  stroke={s.d.accent}
                  strokeDashoffset={-s.offset}
                  initial={{ strokeDasharray: `0 ${C}`, strokeWidth: 34 }}
                  animate={{
                    strokeDasharray: inView ? `${s.len - GAP} ${C - s.len + GAP}` : `0 ${C}`,
                    strokeWidth: hovered === s.d.id ? 46 : 34,
                    opacity: hovered && hovered !== s.d.id ? 0.35 : 1,
                  }}
                  transition={{
                    strokeDasharray: { duration: 0.9, delay: 0.1 * i, ease: 'easeOut' },
                    strokeWidth: { type: 'spring', stiffness: 300, damping: 16 },
                    opacity: { duration: 0.2 },
                  }}
                  onPointerEnter={() => setHovered(s.d.id)}
                  onPointerLeave={() => setHovered(null)}
                  onClick={() => setHovered(s.d.id)}
                  style={{ cursor: 'pointer' }}
                />
              ))}
            </g>
            <circle cx="100" cy="100" r="47" fill={palette.canvas} stroke={palette.ink} strokeWidth="3" />
          </svg>
          <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={hovered || 'idle'}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                {hoveredDomain ? (
                  <>
                    <p className="font-display text-3xl font-extrabold leading-none">
                      {Math.round((hoveredDomain.weight / total) * 100)}%
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-bold tracking-widest">
                      {hoveredDomain.short.toUpperCase()}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-4xl font-extrabold leading-none">7</p>
                    <p className="mt-1 font-mono text-[10px] font-bold tracking-widest">DOMAINS</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-1.5">
          {domains.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                onPointerEnter={() => setHovered(d.id)}
                onPointerLeave={() => setHovered(null)}
                onClick={() => setHovered(d.id)}
                className={`flex w-full items-center gap-2 rounded-full border-2 px-2 py-1 text-left text-xs font-bold transition-colors ${
                  hovered === d.id
                    ? 'border-iste-ink bg-white'
                    : 'border-transparent hover:border-iste-ink hover:bg-white'
                }`}
              >
                <span className="h-3 w-3 shrink-0 rounded-full border-2 border-iste-ink" style={{ background: d.accent }} />
                {d.short}
              </button>
            </li>
          ))}
        </ul>

        <Link
          to="/domains"
          className="mt-auto inline-flex items-center gap-1 pt-4 font-mono text-xs font-bold text-iste-indigo hover:underline"
        >
          See all domains <ArrowUpRight size={14} />
        </Link>
      </div>
    </TiltCard>
  );
}

/* — 3c · Upgraded Aesthetic Split-Flap Live Countdown — */
function useCountdown(iso) {
  const target = useMemo(() => new Date(iso).getTime(), [iso]);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const s = Math.floor(diff / 1000);
  return {
    done: diff === 0,
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

function SplitFlapTile({ value, label, accent = false }) {
  const text = String(value).padStart(2, '0');
  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <div
        className={`relative grid h-20 w-full min-w-[3.7rem] place-items-center overflow-hidden rounded-2xl border-2 border-iste-ink shadow-hard-sm sm:h-24 ${
          accent ? 'bg-iste-orange text-iste-ink' : 'bg-iste-canvas text-iste-ink'
        }`}
      >
        {/* Top flap shading + split crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 border-b border-iste-ink/20 bg-white/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1 top-1/2 h-2 w-1 -translate-y-1/2 rounded-full bg-iste-ink/40"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1 top-1/2 h-2 w-1 -translate-y-1/2 rounded-full bg-iste-ink/40"
        />

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ y: '65%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-65%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            className="relative z-10 font-mono text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-iste-yellow">
        {label}
      </span>
    </div>
  );
}

function CountdownCard() {
  const flagship = events[0];
  const t = useCountdown(flagship.startsAtISO);

  return (
    <TiltCard cursor="default" maxTilt={3} scale={1.01} className="md:col-span-3">
      <div className={`${CARD} relative overflow-hidden bg-gradient-to-br from-iste-ink via-[#191E6E] to-iste-indigo text-white`}>
        {/* Decorative subtle spinning watermark seal */}
        <div className="pointer-events-none absolute -bottom-12 -right-10 opacity-15" aria-hidden="true">
          <GearSeal size={180} />
        </div>

        {/* Status Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-[11px] font-extrabold text-iste-ink shadow-hard-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-radar rounded-full bg-iste-orange" />
              <span className="relative h-2 w-2 rounded-full bg-iste-orange" />
            </span>
            LIVE COUNTDOWN
          </span>
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[11px] font-bold text-white/90">
            {flagship.dateLabel}
          </span>
        </div>

        <div className="relative z-10 mt-5">
          <h3 className="display-lg text-white">
            {flagship.title.split(' ')[0]}{' '}
            <span className="serif-italic font-normal text-iste-yellow">
              {flagship.title.split(' ')[1]}
            </span>
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-bold text-white/75">
            <Sparkles size={13} className="text-iste-yellow" /> TCET, Kandivali (East) · Auto-Certificates Enabled
          </p>
        </div>

        {/* Aesthetic Split-Flap Timer Rack */}
        <div
          className="relative z-10 mt-6 rounded-[1.5rem] border-2 border-iste-ink bg-iste-ink/60 p-3.5 backdrop-blur-xs"
          role="timer"
          aria-live="off"
        >
          {t.done ? (
            <p className="py-4 text-center font-display text-3xl font-extrabold text-iste-yellow">
              AC-STEM 9.0 IS LIVE! 🎉
            </p>
          ) : (
            <div className="flex items-start gap-2.5 sm:gap-3">
              <SplitFlapTile value={t.d} label="DAYS" />
              <SplitFlapTile value={t.h} label="HRS" />
              <SplitFlapTile value={t.m} label="MIN" />
              <SplitFlapTile value={t.s} label="SEC" accent />
            </div>
          )}
        </div>

        <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <MagneticButton to="/events" variant="yellow" size="md">
            Reserve Your Spot <ArrowUpRight size={18} />
          </MagneticButton>
          <span className="font-mono text-[10px] font-bold tracking-widest text-white/70">
            DOORS OPEN 09:00 IST
          </span>
        </div>
      </div>
    </TiltCard>
  );
}

/* — 3d · ₹354 value breakdown — */
const BENEFIT_ICONS = { validity: CalendarCheck, aicte: Award, id: Fingerprint, hack: Zap };
const YEAR_COLORS = [palette.orange, palette.indigo, palette.mint, palette.pink];

function MembershipCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const perYear = chapter.feeINR / 4;
  const perDay = chapter.feeINR / (4 * 365);

  return (
    <TiltCard cursor="default" maxTilt={3} scale={1.01} className="md:col-span-3">
      <div className={`${CARD} bg-iste-apricot`}>
        <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-orange">MEMBERSHIP VALUE</p>
        <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
          <h3 className="display-lg text-iste-ink">₹{chapter.feeINR}</h3>
          <p className="pb-1 font-mono text-xs font-bold text-iste-body">
            ≈ ₹{perYear.toFixed(2)} / year · ≈ ₹{perDay.toFixed(2)} / day
          </p>
        </div>

        <div ref={ref} className="mt-4 grid grid-cols-4 gap-2">
          {YEAR_COLORS.map((c, i) => (
            <div key={c} className="flex flex-col gap-1">
              <div className="h-7 overflow-hidden rounded-full border-2 border-iste-ink bg-white">
                <motion.div
                  className="h-full"
                  style={{ background: c }}
                  initial={{ width: '0%' }}
                  animate={{ width: inView ? '100%' : '0%' }}
                  transition={{ duration: 0.7, delay: 0.15 * i, ease: 'easeOut' }}
                />
              </div>
              <span className="text-center font-mono text-[10px] font-bold tracking-widest">YR {i + 1}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {membershipBenefits.map((b) => {
            const Icon = BENEFIT_ICONS[b.id];
            const onDark = b.accent === palette.indigo;
            return (
              <Link
                key={b.id}
                to="/portal"
                className={`block rounded-2xl border-2 border-iste-ink p-3 shadow-hard-sm transition-transform hover:-translate-y-1 ${
                  onDark ? 'text-white' : 'text-iste-ink'
                }`}
                style={{ background: b.accent }}
              >
                <Icon size={20} strokeWidth={2.5} />
                <p className="mt-2 font-display text-base font-extrabold leading-tight tracking-tight">{b.title}</p>
                <p className="mt-1 text-[11px] font-medium leading-snug opacity-90">{b.detail}</p>
              </Link>
            );
          })}
        </div>

        <div className="mt-auto pt-5">
          <MagneticButton to="/portal" variant="navy" size="md">
            Join for ₹{chapter.feeINR} <ArrowUpRight size={18} />
          </MagneticButton>
        </div>
      </div>
    </TiltCard>
  );
}

function Bento() {
  return (
    <section className="bg-iste-canvas px-5 py-20 md:px-8 md:py-28">
      <SectionHead kicker="01 — TCET-ISTE">
        BY THE <span className="serif-italic text-iste-indigo">numbers.</span>
      </SectionHead>
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-6">
        <GrowthCard />
        <DonutCard />
        <CountdownCard />
        <MembershipCard />
      </div>
    </section>
  );
}

/* ═════════════ 4 · DRAGGABLE EVENT DECK ═════════════ */
function ExploreChip() {
  const bind = useCursorBind('explore');
  return (
    <span
      {...bind}
      className="inline-flex items-center gap-1 rounded-full border-2 border-iste-ink bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm"
    >
      Explore <ArrowUpRight size={14} />
    </span>
  );
}

function DeckCard({ ev, index, draggedRef }) {
  const rot = index % 2 === 0 ? -1.4 : 1.4;
  const upcoming = ev.tags.includes('upcoming');
  return (
    <motion.div
      initial={false}
      animate={{ rotate: rot }}
      whileHover={{ rotate: 0, y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      className="w-[290px] shrink-0 sm:w-[340px]"
    >
      <Link
        to="/events"
        draggable={false}
        onClick={(e) => {
          if (draggedRef.current) e.preventDefault();
        }}
        className="flex h-full min-h-[22rem] flex-col rounded-[2rem] border-2 border-iste-ink p-5 shadow-hard"
        style={{ background: ev.tint }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border-2 border-iste-ink bg-iste-ink px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-iste-canvas">
            {ev.category}
          </span>
          {upcoming && (
            <span className="rounded-full border-2 border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-iste-ink">
              UPCOMING
            </span>
          )}
        </div>

        <div
          className="mt-5 grid h-20 w-20 place-items-center rounded-2xl border-2 border-iste-ink font-display text-3xl font-extrabold shadow-hard-sm"
          style={{ background: ev.accent, color: ev.onAccent }}
        >
          {ev.title
            .split(/[\s-]+/)
            .map((w) => w[0])
            .join('')
            .slice(0, 2)}
        </div>

        <h3 className="display-md mt-5 text-iste-ink">{ev.title}</h3>
        <p className="mt-2 flex items-center gap-2 font-mono text-xs font-bold text-iste-body">
          <CalendarDays size={15} /> {ev.dateLabel}
        </p>
        <p className="mt-3 text-sm font-medium leading-relaxed text-iste-body">{ev.blurb}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {ev.tracks.slice(0, 2).map((t) => (
              <span key={t} className="rounded-full border-2 border-iste-ink bg-white px-2.5 py-0.5 text-[11px] font-bold text-iste-ink">
                {t}
              </span>
            ))}
          </div>
          <ExploreChip />
        </div>
      </Link>
    </motion.div>
  );
}

function EventDeck() {
  const viewRef = useRef(null);
  const trackRef = useRef(null);
  const draggedRef = useRef(false);
  const x = useMotionValue(0);
  const progress = useMotionValue(0);
  const [limit, setLimit] = useState(0);
  const bind = useCursorBind('drag');

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewRef.current) return;
      setLimit(Math.max(0, trackRef.current.scrollWidth - viewRef.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewRef.current);
    ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  useMotionValueEvent(x, 'change', (v) => {
    progress.set(limit ? Math.min(1, Math.max(0, -v / limit)) : 0);
  });

  const nudge = (dir) => {
    const target = Math.max(-limit, Math.min(0, x.get() - dir * 380));
    animate(x, target, { type: 'spring', stiffness: 220, damping: 28 });
  };

  return (
    <section className="overflow-hidden border-y-2 border-iste-ink bg-iste-orange px-0 py-20 md:py-28">
      <div className="px-5 md:px-8">
        <SectionHead
          kicker="02 — EVENTS"
          kickerClass="text-iste-ink"
          right={
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton onClick={() => nudge(-1)} variant="white" size="sm" cursor="click" cursorLabel="PREV" aria-label="Previous events">
                <ChevronLeft size={18} strokeWidth={3} />
              </MagneticButton>
              <MagneticButton onClick={() => nudge(1)} variant="white" size="sm" cursor="click" cursorLabel="NEXT" aria-label="Next events">
                <ChevronRight size={18} strokeWidth={3} />
              </MagneticButton>
              <MagneticButton to="/events" variant="navy" size="sm">
                All Events <ArrowUpRight size={16} />
              </MagneticButton>
            </div>
          }
        >
          FLAGSHIPS, FIESTAS &amp; <span className="serif-italic text-white">fun.</span>
        </SectionHead>
      </div>

      <div ref={viewRef} className="mx-auto max-w-[96rem] overflow-hidden" {...bind}>
        <motion.div
          ref={trackRef}
          drag="x"
          style={{ x }}
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.12}
          dragTransition={{ power: 0.25, timeConstant: 260 }}
          onDragStart={() => {
            draggedRef.current = true;
          }}
          onDragEnd={() => {
            window.setTimeout(() => {
              draggedRef.current = false;
            }, 60);
          }}
          className="flex w-max gap-6 px-5 py-8 md:px-8"
        >
          {events.map((ev, i) => (
            <DeckCard key={ev.id} ev={ev} index={i} draggedRef={draggedRef} />
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-2 max-w-7xl px-5 md:px-8">
        <div className="h-3 w-full overflow-hidden rounded-full border-2 border-iste-ink bg-white/40" aria-hidden="true">
          <motion.div className="h-full w-full origin-left rounded-full bg-iste-ink" style={{ scaleX: progress }} />
        </div>
        <p className="mt-3 font-mono text-xs font-bold text-iste-ink">Drag, flick or use the arrows →</p>
      </div>
    </section>
  );
}

/* ═════════════ 5 · "WHAT MAKES US TICK" STRIP ═════════════ */
const TICKS = [
  {
    to: '/domains',
    no: '01',
    title: '7 Domains',
    line: 'Find the one that fits your superpower.',
    more: 'Inhouse, PR, Sponsorship, Creative, Publication, Technical and Hospitality. Take the matcher quiz and meet your leads.',
    bg: 'bg-iste-indigo',
    fg: 'text-white',
  },
  {
    to: '/toolkit',
    no: '02',
    title: 'Student Toolkit',
    line: 'Tiny tools that actually help.',
    more: 'An SGPA converter, an AICTE points planner, a hackathon idea spinner and the THE BYTE magazine shelf.',
    bg: 'bg-iste-yellow',
    fg: 'text-iste-ink',
  },
  {
    to: '/team',
    no: '03',
    title: 'The Committee',
    line: '20 humans, one loud chapter.',
    more: 'Faculty, Core slides, paired Domain Heads and Joints. Meet everyone running TCET-ISTE.',
    bg: 'bg-iste-mint',
    fg: 'text-iste-ink',
  },
];

function TickCard({ item, index, hovered, setHovered }) {
  const bind = useCursorBind('explore');
  const open = hovered === index;
  return (
    <motion.div
      animate={{ flexGrow: hovered === null ? 1 : open ? 2.3 : 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      className="min-w-0 lg:basis-0"
      initial={false}
    >
      <Link
        to={item.to}
        {...bind}
        onPointerEnter={(e) => {
          bind.onPointerEnter(e);
          setHovered(index);
        }}
        onPointerLeave={(e) => {
          bind.onPointerLeave(e);
          setHovered(null);
        }}
        onFocus={() => setHovered(index)}
        onBlur={() => setHovered(null)}
        className={`relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-[2rem] border-2 border-iste-ink p-6 shadow-hard transition-transform active:translate-x-[3px] active:translate-y-[3px] ${item.bg} ${item.fg}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-2 font-display text-[11rem] font-extrabold leading-none opacity-15"
        >
          {item.no}
        </span>
        <div className="relative flex items-start justify-between">
          <span className="font-mono text-sm font-bold">{item.no}</span>
          <motion.span
            animate={{ rotate: open ? 45 : 0, scale: open ? 1.2 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 14 }}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-iste-ink bg-white text-iste-ink"
          >
            <ArrowUpRight size={20} />
          </motion.span>
        </div>
        <div className="relative mt-auto pt-10">
          <h3 className="display-md">{item.title}</h3>
          <p className="mt-2 max-w-xs text-base font-semibold">{item.line}</p>
          <p className="mt-3 max-w-sm text-sm font-medium leading-relaxed lg:hidden">{item.more}</p>
          <AnimatePresence initial={false}>
            {open && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 hidden max-w-sm overflow-hidden text-sm font-medium leading-relaxed lg:block"
              >
                {item.more}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </Link>
    </motion.div>
  );
}

function TickStrip() {
  const [hovered, setHovered] = useState(null);
  return (
    <section className="bg-iste-canvas px-5 py-20 dot-grid md:px-8 md:py-28">
      <SectionHead kicker="03 — EXPLORE">
        WHAT MAKES US <span className="serif-italic text-iste-orange">tick.</span>
      </SectionHead>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:h-[26rem] lg:flex-row">
        {TICKS.map((item, i) => (
          <TickCard key={item.to} item={item} index={i} hovered={hovered} setHovered={setHovered} />
        ))}
      </div>
    </section>
  );
}

/* ═════════════ 6 · FINAL CTA ═════════════ */
function FinalCTA() {
  const stageRef = useRef(null);
  return (
    <section
      ref={stageRef}
      className="relative isolate overflow-hidden border-t-2 border-iste-ink bg-iste-indigo px-5 py-24 text-white dot-grid-light md:px-8 md:py-36"
    >
      <DraggableSticker constraintsRef={stageRef} className="left-[4%] top-[10%] md:left-[8%]" rotate={-12} delay={0.2}>
        <StickerPlane className="h-auto w-20 sm:w-28 lg:w-36" />
      </DraggableSticker>
      <DraggableSticker constraintsRef={stageRef} className="bottom-[8%] right-[5%] md:right-[9%]" rotate={9} delay={0.4}>
        <StickerSmiley className="h-auto w-20 sm:w-28 lg:w-36" />
      </DraggableSticker>

      <div className="pointer-events-none relative z-[5] mx-auto max-w-5xl text-center">
        <motion.p {...rise} className="mb-5 font-mono text-xs font-bold tracking-[0.25em] text-iste-yellow">
          JOIN THE FLOW · ₹{chapter.feeINR} · 4 YEARS
        </motion.p>
        <motion.h2 {...rise} className="display-xl">
          BUILD BOLD. THINK <span className="serif-italic font-normal normal-case tracking-normal text-iste-yellow">Louder.</span>
        </motion.h2>
        <motion.p {...rise} className="mx-auto mt-6 max-w-xl text-lg font-medium text-white/90">
          One payment. Four years of workshops, hackathons, AICTE points and a portal ID that’s all yours.
        </motion.p>
        <motion.div {...rise} className="pointer-events-auto mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton to="/portal" variant="yellow" size="lg">
            Join for ₹{chapter.feeINR} <ArrowUpRight size={20} />
          </MagneticButton>
          <MagneticButton to="/domains" variant="white" size="lg">
            Find your domain
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Ribbons />
      <Bento />
      <EventDeck />
      <TickStrip />
      <FinalCTA />
    </main>
  );
}