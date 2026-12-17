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
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  chapter,
  domains,
  events,
  marqueeBottom,
  marqueeTop,
  memberGrowth,
  palette,
} from '../data/isteData';
import {
  ArrowUpRight,
  SparkIcon,
  StickerGear,
  StickerPlane,
  StickerSmiley,
  StickerYear,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';
import DraggableSticker from '../components/motion/DraggableSticker';
import KineticMarquee from '../components/motion/KineticMarquee';
import { useCursorBind } from '../context/CursorContext';

const rise = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

function SectionHead({ kicker, kickerClass = 'text-iste-orange', titleClass = 'text-iste-ink', children, right = null }) {
  return (
    <div className="mx-auto mb-10 flex max-w-7xl flex-wrap items-end justify-between gap-6 md:mb-14">
      <motion.div {...rise}>
        <p className={`mb-2.5 font-mono text-xs font-bold tracking-[0.22em] ${kickerClass}`}>{kicker}</p>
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

/* ═════════════ 1 · TOUCH-ALIVE HERO WITH INTERACTIVE INDEX DECK ═════════════ */
const HERO_PLATES = [
  {
    id: 'multicon',
    tag: '01 · UP NEXT',
    title: 'MULTICON-W',
    sub: 'International Research Conference',
    meta: 'Spring 2027 · Dates TBA',
    bg: '#2E4BFF',
    fg: '#FFFFFF',
    chipBg: '#F5A623',
    chipFg: '#0B1248',
    to: '/events',
  },
  {
    id: 'domains',
    tag: '02 · CHAPTER',
    title: '07 Domains',
    sub: 'Technical, Creative, PR, Sponsorship, Publication, Inhouse & Hospitality.',
    meta: '150+ Working Committee Builders',
    bg: '#FFFDF8',
    fg: '#0B1248',
    chipBg: '#0FA981',
    chipFg: '#0B1248',
    to: '/domains',
  },
  {
    id: 'byte',
    tag: '03 · PUBLICATION',
    title: 'THE BYTE',
    sub: 'Bi-annual engineering magazine & research bulletins curated by students.',
    meta: 'Vol. 14 · Submissions Open',
    bg: '#F26522',
    fg: '#0B1248',
    chipBg: '#0B1248',
    chipFg: '#FFFDF8',
    to: '/toolkit',
  },
];

function HeroLine({ children, delay }) {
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

function InteractiveHeroDeck() {
  const [frontIdx, setFrontIdx] = useState(0);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const stageBind = useCursorBind('click', 'CYCLE ↻');

  const cycle = () => setFrontIdx((i) => (i + 1) % HERO_PLATES.length);

  const handlePointer = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: Math.round(((e.clientX - r.left) / r.width) * 100),
      y: Math.round(((e.clientY - r.top) / r.height) * 100),
    });
  };

  return (
    <div
      onPointerMove={handlePointer}
      onClick={cycle}
      {...stageBind}
      className="relative flex min-h-[390px] w-full flex-col justify-between overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-stone/70 p-5 shadow-hard-lg blueprint-grid sm:min-h-[430px] sm:p-6"
    >
      {/* Live tactile frame telemetry */}
      <div className="relative z-20 flex items-center justify-between font-mono text-[10px] font-bold tracking-widest text-iste-ink/75">
        <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-2.5 py-0.5 text-iste-ink">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-iste-mint" />
          TAP TO CYCLE
        </span>
        <span className="rounded-full border border-iste-ink/25 bg-white/80 px-2.5 py-0.5">
          X:{String(coords.x).padStart(2, '0')} · Y:{String(coords.y).padStart(2, '0')}
        </span>
      </div>

      {/* Live crosshair reacting to finger/cursor inside frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-0 w-px bg-iste-orange/35 transition-all duration-75"
        style={{ left: `${coords.x}%` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 z-0 h-px bg-iste-indigo/35 transition-all duration-75"
        style={{ top: `${coords.y}%` }}
      />

      {/* Interactive Stacked Editorial Plates */}
      <div className="relative z-10 mx-auto my-4 h-[260px] w-full max-w-[340px]">
        {HERO_PLATES.map((plate, i) => {
          const offset = (i - frontIdx + HERO_PLATES.length) % HERO_PLATES.length;
          const isFront = offset === 0;
          return (
            <motion.div
              key={plate.id}
              animate={{
                y: offset * 18,
                x: offset === 1 ? 16 : offset === 2 ? -14 : 0,
                scale: 1 - offset * 0.06,
                rotate: offset === 0 ? -1.5 : offset === 1 ? 3.2 : -4.2,
                zIndex: HERO_PLATES.length - offset,
                opacity: 1 - offset * 0.14,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="absolute inset-0 flex flex-col justify-between rounded-[1.5rem] border-[1.5px] border-iste-ink p-5 shadow-hard"
              style={{ background: plate.bg, color: plate.fg }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full border-[1.5px] border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                  style={{ background: plate.chipBg, color: plate.chipFg }}
                >
                  {plate.tag}
                </span>
                <Layers size={15} className="opacity-75" />
              </div>

              <div>
                <h3 className="font-display text-3xl font-extrabold leading-none tracking-tight sm:text-4xl">
                  {plate.title}
                </h3>
                <p className="mt-2 text-xs font-semibold leading-relaxed opacity-90">
                  {plate.sub}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-current/20 pt-3">
                <span className="font-mono text-[10px] font-bold opacity-85">{plate.meta}</span>
                {isFront && (
                  <Link
                    to={plate.to}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-iste-ink hover:bg-iste-yellow"
                  >
                    Open <ArrowUpRight size={11} />
                  </Link>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom dot switchers */}
      <div className="relative z-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {HERO_PLATES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Show ${p.title}`}
              onClick={(e) => {
                e.stopPropagation();
                setFrontIdx(idx);
              }}
              className={`h-2.5 rounded-full border-[1.5px] border-iste-ink transition-all ${
                idx === frontIdx ? 'w-8 bg-iste-orange' : 'w-2.5 bg-iste-paper'
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-[10px] font-bold text-iste-ink/75">
          0{frontIdx + 1} / 0{HERO_PLATES.length}
        </span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-iste-canvas px-5 pb-16 pt-28 dot-grid md:px-8 md:pb-20 md:pt-36"
      style={{ minHeight: '92svh' }}
    >
      <div
        className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12"
        style={{ minHeight: 'calc(92svh - 10rem)' }}
      >
        {/* Left: Editorial ISTE Title + Student Quote */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-butter px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-iste-ink shadow-hard-sm"
          >
            <span className="h-2 w-2 rounded-full bg-iste-orange" />
            INDIAN SOCIETY FOR TECHNICAL EDUCATION · TCET
          </motion.div>

          <h1 className="display-xl text-iste-ink">
            <HeroLine delay={0.3}>
              THE <span className="text-iste-indigo">ISTE</span>
            </HeroLine>
            <HeroLine delay={0.42}>
              CHAPTER AT{' '}
              <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                TCET.
              </span>
            </HeroLine>
          </h1>

          <motion.blockquote
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.55 }}
            className="mt-6 max-w-xl rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper px-5 py-4 shadow-hard-sm"
          >
            <p className="font-serif text-xl italic leading-snug text-iste-ink sm:text-2xl">
              “{chapter.quote}”
            </p>
            <footer className="mt-2 font-mono text-[10px] font-bold tracking-wider text-iste-indigo">
              SESSION {chapter.term} · 07 DOMAINS · 150+ WC BUILDERS
            </footer>
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton to="/events" variant="orange" size="lg">
              Explore Events <ArrowUpRight size={19} />
            </MagneticButton>
            <MagneticButton to="/domains" variant="yellow" size="lg">
              Find Your Domain
            </MagneticButton>
            <MagneticButton to="/portal" variant="navy" size="lg">
              Member Portal
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right: Tactile Interactive Card Deck */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="lg:col-span-5"
        >
          <InteractiveHeroDeck />
        </motion.div>
      </div>
    </section>
  );
}

/* ═════════════ 2 · UNCLIPPED CROSSING RIBBONS ═════════════ */
function Ribbons() {
  return (
    <div
      className="relative flex min-h-[210px] flex-col justify-center overflow-x-clip py-10 md:min-h-[260px] md:py-14"
      aria-label="Chapter highlights"
    >
      <div className="relative z-10 -mx-[6vw] w-[112vw]">
        <KineticMarquee items={marqueeTop} tone="navy" size="sm" rotate={-2} speed={2.1} direction={1} />
      </div>
      <div className="relative z-20 -mx-[6vw] -mt-1.5 w-[112vw] md:-mt-2.5">
        <KineticMarquee items={marqueeBottom} tone="orange" size="sm" rotate={2} speed={2.1} direction={-1} />
      </div>
    </div>
  );
}

/* ═════════════ 3 · COLOR-BLOCKED BENTO (NO 2040+, NO ₹354, NO MEMBERSHIP CARD) ═════════════ */
const GW = 600;
const GH = 260;
const BASE = 215;
const gy = (score) => BASE - (score / 105) * 170;
const pctX = (x) => (x / GW) * 100;
const pctY = (y) => (y / GH) * 100;

function GrowthCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [mode, setMode] = useState('bars');
  const [selected, setSelected] = useState(memberGrowth.length - 1);

  const pts = useMemo(
    () => memberGrowth.map((d, i) => ({ ...d, x: 70 + i * 115, y: gy(d.score) })),
    [],
  );
  const line = useMemo(() => smoothPath(pts), [pts]);
  const first = pts[0];
  const last = pts[pts.length - 1];
  const area = `${line} L${last.x},${BASE} L${first.x},${BASE} Z`;
  const activeItem = pts[selected] || last;
  const barColors = [palette.indigo, palette.cyan, palette.mint, palette.yellow, palette.orange];

  return (
    <TiltCard cursor="default" maxTilt={2.2} scale={1.006} className="md:col-span-4">
      <div className="flex h-full flex-col rounded-[1.75rem] border-[1.5px] border-iste-ink bg-iste-paper p-6 shadow-hard md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-iste-orange">
              CHAPTER MOMENTUM
            </p>
            <h3 className="display-md mt-1.5 text-iste-ink">
              Steady climb, <span className="serif-italic text-iste-indigo">every term.</span>
            </h3>
          </div>

          <div className="inline-flex rounded-full border-[1.5px] border-iste-ink bg-iste-stone p-1">
            {[
              { id: 'bars', label: 'Bars', icon: BarChart3 },
              { id: 'curve', label: 'Trend', icon: TrendingUp },
            ].map(({ id, label, icon: Icon }) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-colors ${
                    active ? 'bg-iste-ink text-iste-paper' : 'text-iste-ink hover:bg-white'
                  }`}
                >
                  <Icon size={13} /> {label}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={ref} className="relative mt-4">
          <svg viewBox={`0 0 ${GW} ${GH}`} className="h-auto w-full" role="img" aria-label="Chapter growth trajectory from 2022–23 to 2026–27">
            <defs>
              <linearGradient id="momentum-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.orange} stopOpacity="0.28" />
                <stop offset="100%" stopColor={palette.indigo} stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {[25, 50, 75, 100].map((v) => (
              <line
                key={v}
                x1="40"
                x2="564"
                y1={gy(v)}
                y2={gy(v)}
                stroke="#0B1248"
                strokeOpacity="0.1"
                strokeDasharray="4 6"
              />
            ))}

            {mode === 'curve' ? (
              <>
                <motion.path
                  d={area}
                  fill="url(#momentum-fill)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: inView ? 1 : 0 }}
                  transition={{ duration: 0.7 }}
                />
                <motion.path
                  d={line}
                  fill="none"
                  stroke={palette.ink}
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: inView ? 1 : 0 }}
                  transition={{ duration: 1.05, ease: 'easeInOut' }}
                />
              </>
            ) : (
              pts.map((p, idx) => {
                const barH = BASE - p.y;
                const isSel = selected === idx;
                return (
                  <motion.rect
                    key={p.id}
                    x={p.x - 26}
                    width="52"
                    rx="10"
                    fill={barColors[idx % barColors.length]}
                    stroke={palette.ink}
                    strokeWidth={isSel ? 2.5 : 1.5}
                    initial={{ y: BASE, height: 0 }}
                    animate={{ y: isSel ? p.y - 4 : p.y, height: isSel ? barH + 4 : barH }}
                    transition={{ type: 'spring', stiffness: 250, damping: 22, delay: idx * 0.05 }}
                    style={{ cursor: 'pointer', opacity: isSel ? 1 : 0.75 }}
                    onClick={() => setSelected(idx)}
                  />
                );
              })
            )}

            {pts.map((p, idx) => (
              <text
                key={p.id}
                x={p.x}
                y="246"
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

          {mode === 'curve' &&
            pts.map((p, i) => {
              const isSelected = selected === i;
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  aria-label={`${p.year}: ${p.note}`}
                  className={`absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-iste-ink transition-colors ${
                    isSelected ? 'z-20 bg-iste-orange shadow-hard-sm' : 'z-10 bg-iste-yellow'
                  }`}
                  style={{ left: `${pctX(p.x)}%`, top: `${pctY(p.y)}%` }}
                  initial={{ scale: 0 }}
                  animate={{ scale: inView ? (isSelected ? 1.25 : 1) : 0 }}
                  whileHover={{ scale: 1.3 }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setSelected(i);
                  }}
                  onClick={() => setSelected(i)}
                >
                  {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </motion.button>
              );
            })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-iste-ink bg-iste-butter px-4 py-3.5 shadow-hard-sm"
          >
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-iste-ink/75">
                SESSION {activeItem.year}
              </p>
              <p className="mt-0.5 text-sm font-bold text-iste-ink">{activeItem.note}</p>
            </div>
            <div className="shrink-0 rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-1.5 text-center">
              <p className="font-display text-xl font-extrabold leading-none text-iste-orange">
                {activeItem.events}+
              </p>
              <p className="mt-0.5 font-mono text-[9px] font-bold text-iste-ink">EVENTS</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {pts.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(idx)}
              className={`rounded-full border-[1.5px] border-iste-ink px-3 py-1 font-mono text-[10px] font-bold transition-colors ${
                selected === idx ? 'bg-iste-ink text-iste-paper' : 'bg-iste-canvas text-iste-ink hover:bg-iste-yellow'
              }`}
            >
              {p.year}
            </button>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}

function DonutCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(null);

  const total = domains.reduce((s, d) => s + d.weight, 0);
  const R = 70;
  const C = 2 * Math.PI * R;
  const GAP = 3.5;

  let cum = 0;
  const segs = domains.map((d) => {
    const len = (d.weight / total) * C;
    const seg = { d, len, offset: cum };
    cum += len;
    return seg;
  });
  const hoveredDomain = domains.find((d) => d.id === hovered);

  return (
    <TiltCard cursor="default" maxTilt={2.5} scale={1.008} className="md:col-span-2">
      <div className="flex h-full flex-col rounded-[1.75rem] border-[1.5px] border-iste-ink bg-iste-lavender p-6 shadow-hard md:p-7">
        <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-iste-indigo">
          DOMAIN SPLIT
        </p>
        <h3 className="display-md mt-1.5 text-iste-ink">7 specialized teams.</h3>

        <div ref={ref} className="relative mx-auto mt-4 aspect-square w-full max-w-[230px]">
          <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Donut chart of the seven domains">
            <g transform="rotate(-90 100 100)">
              <circle cx="100" cy="100" r={R} fill="none" stroke="#0B1248" strokeOpacity="0.08" strokeWidth="30" />
              {segs.map((s, i) => (
                <motion.circle
                  key={s.d.id}
                  cx="100"
                  cy="100"
                  r={R}
                  fill="none"
                  stroke={s.d.accent}
                  strokeDashoffset={-s.offset}
                  initial={{ strokeDasharray: `0 ${C}`, strokeWidth: 30 }}
                  animate={{
                    strokeDasharray: inView ? `${s.len - GAP} ${C - s.len + GAP}` : `0 ${C}`,
                    strokeWidth: hovered === s.d.id ? 40 : 30,
                    opacity: hovered && hovered !== s.d.id ? 0.35 : 1,
                  }}
                  transition={{
                    strokeDasharray: { duration: 0.9, delay: 0.08 * i, ease: 'easeOut' },
                    strokeWidth: { type: 'spring', stiffness: 300, damping: 18 },
                    opacity: { duration: 0.2 },
                  }}
                  onPointerEnter={() => setHovered(s.d.id)}
                  onPointerLeave={() => setHovered(null)}
                  onClick={() => setHovered(s.d.id)}
                  style={{ cursor: 'pointer' }}
                />
              ))}
            </g>
            <circle cx="100" cy="100" r="46" fill={palette.paper} stroke={palette.ink} strokeWidth="2" />
          </svg>
          <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={hovered || 'idle'}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.14 }}
              >
                {hoveredDomain ? (
                  <>
                    <p className="font-display text-3xl font-extrabold leading-none text-iste-ink">
                      {Math.round((hoveredDomain.weight / total) * 100)}%
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-bold tracking-widest text-iste-ink">
                      {hoveredDomain.short.toUpperCase()}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-4xl font-extrabold leading-none text-iste-ink">
                      07
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-bold tracking-widest text-iste-body">
                      DOMAINS
                    </p>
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
                className={`flex w-full items-center gap-2 rounded-full border-[1.5px] px-2.5 py-1 text-left text-xs font-bold transition-colors ${
                  hovered === d.id
                    ? 'border-iste-ink bg-iste-paper text-iste-ink'
                    : 'border-transparent text-iste-ink/80 hover:border-iste-ink hover:bg-iste-paper'
                }`}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-iste-ink" style={{ background: d.accent }} />
                {d.short}
              </button>
            </li>
          ))}
        </ul>

        <Link
          to="/domains"
          className="mt-auto inline-flex items-center gap-1 pt-5 font-mono text-xs font-bold text-iste-indigo hover:underline"
        >
          Open Signal Radar Matcher <ArrowUpRight size={14} />
        </Link>
      </div>
    </TiltCard>
  );
}

/* — 3c · UP NEXT: MULTICON-W (Crisp Deep-Navy Slab replacing old countdown) — */
function NextEventSpotlight() {
  const nextEvent = events[0];
  return (
    <motion.div {...rise} className="md:col-span-6">
      <div className="relative overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-ink p-7 text-white shadow-hard-lg dot-grid-light sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-orange px-3.5 py-1 font-mono text-[11px] font-extrabold tracking-wider text-iste-ink">
                <span className="h-2 w-2 animate-pulse rounded-full bg-iste-ink" />
                UP NEXT
              </span>
              <span className="rounded-full border border-white/25 bg-iste-mint/20 px-3.5 py-1 font-mono text-[11px] font-bold text-iste-mint">
                AC-STEM 9.0 CONCLUDED ✓
              </span>
            </div>

            <h3 className="display-lg mt-5 text-white">
              MULTICON-<span className="serif-italic font-normal text-iste-yellow">W</span>
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/80">
              {nextEvent.blurb}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton to="/events" variant="yellow" size="md">
                View Conference Brief <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton to="/toolkit" variant="white" size="md">
                <FileText size={16} /> Read Research Bulletin
              </MagneticButton>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {[
              { icon: CalendarDays, label: 'SCHEDULE', value: 'Dates Announcing Soon (2027)', color: palette.yellow },
              { icon: BookOpenCheck, label: 'PUBLICATION TRACK', value: 'Peer-Reviewed Student Research', color: palette.mint },
              { icon: Compass, label: 'HOST CAMPUS', value: 'TCET, Kandivali (East)', color: palette.orange },
            ].map(({ icon: Icon, label, value, color }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-2xl border-[1.5px] border-white/20 bg-white/8 p-4"
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-iste-ink text-iste-ink"
                  style={{ background: color }}
                >
                  <Icon size={18} strokeWidth={2.5} />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-white/60">
                    {label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Bento() {
  return (
    <section className="bg-iste-canvas px-5 py-20 md:px-8 md:py-24">
      <SectionHead kicker="01 — CHAPTER PULSE">
        BUILT FOR <span className="serif-italic text-iste-indigo">impact.</span>
      </SectionHead>
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-6">
        <GrowthCard />
        <DonutCard />
        <NextEventSpotlight />
      </div>
    </section>
  );
}

/* ═════════════ 4 · PHOTO-READY DRAGGABLE EVENT DECK ═════════════ */
function DeckCard({ ev, draggedRef }) {
  const [imgError, setImgError] = useState(false);
  const bind = useCursorBind('explore', 'VIEW ↗');

  return (
    <motion.div
      whileHover={{ y: -8, rotate: -0.6 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="w-[300px] shrink-0 sm:w-[355px]"
    >
      <Link
        to="/events"
        {...bind}
        draggable={false}
        onClick={(e) => {
          if (draggedRef.current) e.preventDefault();
        }}
        className="group relative flex h-full min-h-[25rem] flex-col overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink p-6 text-white shadow-hard-lg"
        style={{ background: ev.fallbackGradient }}
      >
        {ev.image && !imgError && (
          <img
            src={ev.image}
            alt=""
            aria-hidden="true"
            onError={() => setImgError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1248] via-[#0B1248]/72 to-[#0B1248]/30"
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-iste-ink">
            {ev.category}
          </span>
          <span
            className="h-3.5 w-3.5 rounded-full border-[1.5px] border-iste-paper"
            style={{ background: ev.accent }}
          />
        </div>

        <div className="relative z-10 mt-auto pt-16">
          <p className="flex items-center gap-1.5 font-mono text-xs font-bold text-iste-yellow">
            <CalendarDays size={14} /> {ev.dateLabel}
          </p>
          <h3 className="display-md mt-2 text-white">{ev.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/85">{ev.blurb}</p>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/20 pt-4">
            <div className="flex flex-wrap gap-1.5">
              {ev.tracks.slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-white"
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-yellow text-iste-ink transition-transform group-hover:scale-110">
              <ArrowUpRight size={16} />
            </span>
          </div>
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
    <section className="overflow-hidden border-y-[1.5px] border-iste-ink bg-iste-apricot py-20 dot-grid md:py-28">
      <div className="px-5 md:px-8">
        <SectionHead
          kicker="02 — EVENTS ARCHIVE & LINEUP"
          kickerClass="text-iste-ink"
          right={
            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton onClick={() => nudge(-1)} variant="white" size="sm" cursor="click" cursorLabel="PREV" aria-label="Previous events">
                <ChevronLeft size={18} strokeWidth={2.8} />
              </MagneticButton>
              <MagneticButton onClick={() => nudge(1)} variant="white" size="sm" cursor="click" cursorLabel="NEXT" aria-label="Next events">
                <ChevronRight size={18} strokeWidth={2.8} />
              </MagneticButton>
              <MagneticButton to="/events" variant="navy" size="sm">
                All Events <ArrowUpRight size={15} />
              </MagneticButton>
            </div>
          }
        >
          FLAGSHIPS, FIESTAS &amp; <span className="serif-italic text-iste-orange">fun.</span>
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
          className="flex w-max gap-6 px-5 py-6 md:px-8"
        >
          {events.map((ev) => (
            <DeckCard key={ev.id} ev={ev} draggedRef={draggedRef} />
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-3 max-w-7xl px-5 md:px-8">
        <div className="h-2.5 w-full overflow-hidden rounded-full border-[1.5px] border-iste-ink bg-white">
          <motion.div className="h-full w-full origin-left rounded-full bg-iste-orange" style={{ scaleX: progress }} />
        </div>
        <p className="mt-3 font-mono text-xs font-bold text-iste-ink">
          Drag, flick or use arrows to browse chapter events →
        </p>
      </div>
    </section>
  );
}

/* ═════════════ 5 · WHAT MAKES US TICK ═════════════ */
const TICKS = [
  {
    to: '/domains',
    no: '01',
    title: '7 Domains',
    line: 'Find where your strengths multiply.',
    more: 'Inhouse, PR, Sponsorship, Creative, Publication, Technical, and Hospitality. Tune the live Signal Radar and meet your leads.',
    bg: 'bg-iste-indigo',
    fg: 'text-white',
    pill: 'bg-iste-yellow text-iste-ink',
  },
  {
    to: '/toolkit',
    no: '02',
    title: 'Student Toolkit',
    line: 'Utilities built for TCET engineers.',
    more: 'THE BYTE magazine shelf, MU SGPA converter, custom AICTE hours-to-points tracker, and the Buildathon Studio brief builder.',
    bg: 'bg-iste-sage',
    fg: 'text-iste-ink',
    pill: 'bg-iste-ink text-iste-paper',
  },
  {
    to: '/team',
    no: '03',
    title: 'The Committee',
    line: '150+ builders, one cohesive chapter.',
    more: 'Faculty advisors, Core slides, paired Domain Heads & Joints, and our 150+ Working Committee builders.',
    bg: 'bg-iste-butter',
    fg: 'text-iste-ink',
    pill: 'bg-iste-orange text-iste-ink',
  },
];

function TickCard({ item, index, hovered, setHovered }) {
  const bind = useCursorBind('explore');
  const open = hovered === index;
  return (
    <motion.div
      animate={{ flexGrow: hovered === null ? 1 : open ? 2.1 : 1 }}
      transition={{ type: 'spring', stiffness: 250, damping: 26 }}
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
        className={`relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink p-7 shadow-hard press ${item.bg} ${item.fg}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-2 font-display text-[10rem] font-extrabold leading-none opacity-15"
        >
          {item.no}
        </span>
        <div className="relative flex items-start justify-between">
          <span className="font-mono text-xs font-bold tracking-widest opacity-80">{item.no}</span>
          <motion.span
            animate={{ rotate: open ? 45 : 0, scale: open ? 1.12 : 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 18 }}
            className={`grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-iste-ink ${item.pill}`}
          >
            <ArrowUpRight size={18} />
          </motion.span>
        </div>
        <div className="relative mt-auto pt-10">
          <h3 className="display-md">{item.title}</h3>
          <p className="mt-2 max-w-xs text-base font-semibold opacity-90">{item.line}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed opacity-85 lg:hidden">{item.more}</p>
          <AnimatePresence initial={false}>
            {open && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 hidden max-w-sm overflow-hidden text-sm leading-relaxed opacity-90 lg:block"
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
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:h-[25rem] lg:flex-row">
        {TICKS.map((item, i) => (
          <TickCard key={item.to} item={item} index={i} hovered={hovered} setHovered={setHovered} />
        ))}
      </div>
    </section>
  );
}

/* ═════════════ 6 · FINAL CTA (KEEPS MOVABLE BADGES · NO ₹354) ═════════════ */
function FinalCTA() {
  const stageRef = useRef(null);
  return (
    <section
      ref={stageRef}
      className="relative isolate overflow-hidden border-t-[1.5px] border-iste-ink bg-iste-indigo px-5 py-24 text-white dot-grid-light md:px-8 md:py-36"
    >
      <DraggableSticker constraintsRef={stageRef} className="left-[4%] top-[12%] md:left-[7%]" rotate={-10} delay={0.2}>
        <StickerPlane className="h-auto w-20 sm:w-24 lg:w-32" />
      </DraggableSticker>
      <DraggableSticker constraintsRef={stageRef} className="right-[4%] top-[14%] hidden sm:block md:right-[7%]" rotate={8} delay={0.3}>
        <StickerYear className="h-auto w-24 lg:w-32" />
      </DraggableSticker>
      <DraggableSticker constraintsRef={stageRef} className="bottom-[10%] left-[6%] hidden md:block" rotate={6} delay={0.4}>
        <StickerGear className="h-auto w-20 lg:w-26" />
      </DraggableSticker>
      <DraggableSticker constraintsRef={stageRef} className="bottom-[10%] right-[5%] md:right-[9%]" rotate={-8} delay={0.45}>
        <StickerSmiley className="h-auto w-20 sm:w-24 lg:w-28" />
      </DraggableSticker>

      <div className="pointer-events-none relative z-[5] mx-auto max-w-4xl text-center">
        <motion.p {...rise} className="mb-4 inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-4 py-1.5 font-mono text-xs font-bold tracking-[0.18em] text-iste-ink shadow-hard-sm">
          <Sparkles size={13} /> JOIN TCET-ISTE · SESSION {chapter.term}
        </motion.p>
        <motion.h2 {...rise} className="display-xl text-white">
          BUILD BOLD. THINK{' '}
          <span className="serif-italic font-normal normal-case tracking-normal text-iste-yellow">
            Louder.
          </span>
        </motion.h2>
        <motion.p {...rise} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          Four years of workshops, research conferences, flagship fests, and your own verified
          TCET-ISTE digital member vault.
        </motion.p>
        <motion.div {...rise} className="pointer-events-auto mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton to="/portal" variant="yellow" size="lg">
            Become a Member <ArrowUpRight size={19} />
          </MagneticButton>
          <MagneticButton to="/domains" variant="white" size="lg">
            Find Your Domain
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