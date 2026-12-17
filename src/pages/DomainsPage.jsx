import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Crosshair,
  Phone,
  Plus,
  RotateCcw,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { domains, palette } from '../data/isteData';
import {
  ArrowUpRight,
  GearSeal,
  SparkIcon,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import { useCursorBind } from '../context/CursorContext';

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

/* ═════════════ 1 · INTERACTIVE SIGNAL TUNER + LIVE SVG RADAR MATCHER ═════════════ */
const AXES = [
  { key: 'code', label: 'Code & Systems', color: palette.cyan, angle: -90 },
  { key: 'creative', label: 'Visuals & Story', color: palette.orange, angle: 0 },
  { key: 'people', label: 'People & Pitch', color: palette.indigo, angle: 90 },
  { key: 'ops', label: 'Ops & Execution', color: palette.mint, angle: 180 },
];

const VIBE_PRESETS = [
  { label: 'Dev / Systems', values: { code: 95, creative: 55, people: 40, ops: 75 } },
  { label: 'Visual Director', values: { code: 45, creative: 98, people: 65, ops: 50 } },
  { label: 'Stage & Outreach', values: { code: 25, creative: 60, people: 96, ops: 72 } },
  { label: 'Editorial & Research', values: { code: 40, creative: 70, people: 55, ops: 92 } },
  { label: 'Event Commander', values: { code: 30, creative: 35, people: 82, ops: 98 } },
];

function radarPolygon(vals, cx = 130, cy = 130, maxR = 88) {
  return AXES.map((a) => {
    const r = (Math.max(12, vals[a.key] || 0) / 100) * maxR;
    const rad = (a.angle * Math.PI) / 180;
    return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
  }).join(' ');
}

function DomainSignalRadar({ onJumpToDomain }) {
  const [signals, setSignals] = useState({
    code: 82,
    creative: 64,
    people: 48,
    ops: 74,
  });
  const btnBind = useCursorBind('click');

  const ranked = useMemo(() => {
    return domains
      .map((d) => {
        const p = d.profile || { code: 50, creative: 50, people: 50, ops: 50 };
        const dist = Math.sqrt(
          (signals.code - p.code) ** 2 +
            (signals.creative - p.creative) ** 2 +
            (signals.people - p.people) ** 2 +
            (signals.ops - p.ops) ** 2,
        );
        const match = Math.max(38, Math.min(99, Math.round(100 - dist * 0.52)));
        return { domain: d, match };
      })
      .sort((a, b) => b.match - a.match);
  }, [signals]);

  const top = ranked[0];
  const top3 = ranked.slice(0, 3);
  const userPoly = radarPolygon(signals);
  const matchPoly = radarPolygon(top.domain.profile);

  return (
    <div className="overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper p-6 shadow-hard-lg sm:p-8">
      {/* Header + Quick Persona Presets */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-iste-ink/15 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-[11px] font-extrabold text-iste-ink shadow-hard-sm">
            <Sliders size={13} /> INTERACTIVE DOMAIN SIGNAL RADAR
          </span>
          <h2 className="display-md mt-2 text-iste-ink">
            Tune your strengths. Watch your match lock in.
          </h2>
        </div>

        <button
          type="button"
          {...btnBind}
          onClick={() => setSignals({ code: 50, creative: 50, people: 50, ops: 50 })}
          className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-canvas px-3.5 py-1.5 font-mono text-xs font-bold text-iste-ink hover:bg-iste-butter"
        >
          <RotateCcw size={13} /> Neutral
        </button>
      </div>

      {/* Quick Vibe Presets */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] font-bold tracking-widest text-iste-body">
          QUICK PRESETS:
        </span>
        {VIBE_PRESETS.map((preset) => (
          <motion.button
            key={preset.label}
            type="button"
            {...btnBind}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setSignals(preset.values)}
            className="rounded-full border-[1.5px] border-iste-ink bg-iste-canvas px-3 py-1 font-mono text-[11px] font-bold text-iste-ink transition-colors hover:bg-iste-lavender"
          >
            {preset.label}
          </motion.button>
        ))}
      </div>

      {/* Main 3-Column Interactive Studio */}
      <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: 4 Tactile Sliders */}
        <div className="space-y-4 lg:col-span-4">
          {AXES.map((ax) => (
            <div
              key={ax.key}
              className="rounded-2xl border-[1.5px] border-iste-ink bg-iste-canvas p-3.5 shadow-hard-sm"
            >
              <div className="flex items-center justify-between font-mono text-xs font-bold text-iste-ink">
                <span className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-iste-ink"
                    style={{ background: ax.color }}
                  />
                  {ax.label}
                </span>
                <span className="rounded-md border border-iste-ink/25 bg-white px-2 py-0.5 text-[11px]">
                  {signals[ax.key]}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={signals[ax.key]}
                onChange={(e) =>
                  setSignals((prev) => ({ ...prev, [ax.key]: Number(e.target.value) }))
                }
                aria-label={ax.label}
                className="mt-2.5 h-2.5 w-full cursor-pointer appearance-none rounded-full border border-iste-ink bg-white accent-iste-orange"
              />
            </div>
          ))}
        </div>

        {/* Center: Live Morphing SVG Radar */}
        <div className="flex flex-col items-center justify-center lg:col-span-4">
          <div className="relative w-full max-w-[270px] rounded-[1.75rem] border-[1.5px] border-iste-ink bg-iste-canvas p-3 shadow-hard-sm blueprint-grid">
            <svg
              viewBox="0 0 260 260"
              className="h-auto w-full"
              role="img"
              aria-label="Live 4-axis domain signal radar"
            >
              {/* Concentric diamond rings */}
              {[0.25, 0.5, 0.75, 1].map((scale) => (
                <polygon
                  key={scale}
                  points={radarPolygon({
                    code: scale * 100,
                    creative: scale * 100,
                    people: scale * 100,
                    ops: scale * 100,
                  })}
                  fill="none"
                  stroke="#0B1248"
                  strokeOpacity={scale === 1 ? 0.35 : 0.14}
                  strokeWidth={scale === 1 ? 1.6 : 1}
                />
              ))}

              {/* Crosshair axes */}
              <line x1="130" y1="42" x2="130" y2="218" stroke="#0B1248" strokeOpacity="0.2" strokeDasharray="3 4" />
              <line x1="42" y1="130" x2="218" y2="130" stroke="#0B1248" strokeOpacity="0.2" strokeDasharray="3 4" />

              {/* Top Matched Domain Signature (Dashed Overlay) */}
              <motion.polygon
                animate={{ points: matchPoly }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                fill={top.domain.accent}
                fillOpacity="0.16"
                stroke={top.domain.accent}
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Live User Signal Polygon */}
              <motion.polygon
                animate={{ points: userPoly }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                fill={palette.orange}
                fillOpacity="0.28"
                stroke={palette.ink}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Axis Labels */}
              <text x="130" y="24" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9.5" fontWeight="700" fill={palette.ink}>
                CODE
              </text>
              <text x="239" y="133" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9.5" fontWeight="700" fill={palette.ink}>
                VISUAL
              </text>
              <text x="130" y="245" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9.5" fontWeight="700" fill={palette.ink}>
                PEOPLE
              </text>
              <text x="21" y="133" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9.5" fontWeight="700" fill={palette.ink}>
                OPS
              </text>
            </svg>

            <div className="mt-1 flex items-center justify-center gap-4 font-mono text-[9.5px] font-bold text-iste-body">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs border border-iste-ink bg-iste-orange/60" /> You
              </span>
              <span className="inline-flex items-center gap-1">
                <span
                  className="h-2.5 w-2.5 rounded-xs border border-dashed border-iste-ink"
                  style={{ background: top.domain.accent }}
                />
                {top.domain.short}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Live Match Result Card + Top 3 Bars */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          <motion.div
            key={top.domain.id}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[1.5rem] border-[1.5px] border-iste-ink p-5 shadow-hard"
            style={{ background: top.domain.tint }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-iste-ink">
                <Crosshair size={11} /> #1 SIGNAL MATCH
              </span>
              <span
                className="rounded-full border-[1.5px] border-iste-ink px-2.5 py-0.5 font-mono text-xs font-extrabold"
                style={{ background: top.domain.accent, color: top.domain.onAccent }}
              >
                {top.match}% FIT
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-extrabold text-iste-ink">
              {top.domain.name}
            </h3>
            <p className="mt-1.5 text-xs font-medium leading-relaxed text-iste-body">
              {top.domain.about}
            </p>

            <div className="mt-4">
              <MagneticButton
                onClick={() => onJumpToDomain(top.domain.id)}
                variant="navy"
                size="sm"
                className="w-full"
              >
                Open {top.domain.short} Blueprint ↓
              </MagneticButton>
            </div>
          </motion.div>

          {/* Top 3 Live Compatibility Bars */}
          <div className="rounded-2xl border-[1.5px] border-iste-ink bg-iste-canvas p-4">
            <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-iste-body">
              TOP 3 REAL-TIME RANKING
            </p>
            <div className="mt-3 space-y-2.5">
              {top3.map(({ domain, match }, i) => (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => onJumpToDomain(domain.id)}
                  className="block w-full text-left"
                >
                  <div className="flex items-center justify-between font-mono text-xs font-bold text-iste-ink">
                    <span>
                      0{i + 1}. {domain.short}
                    </span>
                    <span>{match}%</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full border border-iste-ink bg-white">
                    <motion.div
                      animate={{ width: `${match}%` }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className="h-full"
                      style={{ background: domain.accent }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════ 2 · BELOVED SPACED KINETIC DOMAIN CARD ═════════════ */
function DomainAccordionCard({ domain, index, isOpen, onToggle, sectionRef }) {
  const [hovered, setHovered] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState('');
  const bandBind = useCursorBind('click', isOpen ? 'CLOSE −' : 'EXPAND +');
  const callBind = useCursorBind('click', 'CALL');
  const copyBind = useCursorBind('click', 'COPY');

  const copyNumber = (phone) => {
    navigator.clipboard?.writeText(phone);
    setCopiedPhone(phone);
    window.setTimeout(() => setCopiedPhone(''), 1800);
  };

  const activeBg = hovered || isOpen;

  return (
    <div
      ref={sectionRef}
      className="overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink shadow-hard transition-colors duration-200"
      style={{
        backgroundColor: activeBg ? domain.accent : palette.paper,
        color: activeBg ? domain.onAccent : palette.ink,
      }}
    >
      <button
        type="button"
        {...bandBind}
        aria-expanded={isOpen}
        onPointerEnter={(e) => {
          bandBind.onPointerEnter(e);
          setHovered(true);
        }}
        onPointerLeave={(e) => {
          bandBind.onPointerLeave(e);
          setHovered(false);
        }}
        onClick={onToggle}
        className="relative w-full overflow-hidden px-6 py-7 text-left sm:px-9 sm:py-9"
      >
        <AnimatePresence>
          {hovered && !isOpen && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.18, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute inset-0 flex items-center overflow-hidden"
            >
              <div className="flex w-max animate-marquee whitespace-nowrap font-display text-6xl font-extrabold uppercase tracking-tight md:text-8xl">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className={`mx-6 ${i % 2 === 1 ? 'text-outline' : ''}`}
                    style={
                      i % 2 === 1
                        ? { WebkitTextStroke: '1.8px currentColor', color: 'transparent' }
                        : undefined
                    }
                  >
                    {domain.marquee} ✦
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 flex items-center justify-between gap-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-[1.5px] border-iste-ink font-mono text-base font-extrabold text-iste-ink shadow-hard-sm"
              style={{ background: activeBg ? palette.paper : domain.accent, color: activeBg ? palette.ink : domain.onAccent }}
            >
              0{index + 1}
            </span>

            <div>
              <h2 className="display-md sm:display-lg">{domain.name}</h2>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {domain.contacts.map((c) => (
                  <span
                    key={c.phone}
                    className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3 py-1 font-mono text-[11px] font-bold text-iste-ink"
                  >
                    {c.name}
                    <span className="opacity-65">· {c.role.includes('Joint') ? 'Joint' : 'Head'}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <motion.span
            animate={{ rotate: isOpen ? 45 : hovered ? 90 : 0, scale: hovered ? 1.08 : 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-paper text-iste-ink shadow-hard-sm sm:h-14 sm:w-14"
          >
            <Plus size={25} strokeWidth={2.8} />
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-7 pt-1 sm:px-9 sm:pb-9">
              <div className="grid gap-6 rounded-[1.75rem] border-[1.5px] border-iste-ink bg-iste-canvas p-6 text-iste-ink shadow-hard-sm lg:grid-cols-12 lg:p-8">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink px-3 py-1 font-mono text-xs font-bold"
                      style={{ background: domain.accent, color: domain.onAccent }}
                    >
                      <SparkIcon size={12} color="currentColor" /> DOMAIN BRIEF
                    </span>
                    <p className="mt-4 text-base font-medium leading-relaxed text-iste-body">
                      {domain.about}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-iste-body">
                      DOMAIN LEADS (2026–27)
                    </p>
                    <div className="mt-3 flex flex-col gap-3">
                      {domain.contacts.map((c) => (
                        <div
                          key={c.phone}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-3 shadow-hard-sm"
                        >
                          <div>
                            <p className="font-display text-base font-extrabold text-iste-ink">
                              {c.name}
                            </p>
                            <p className="font-mono text-[11px] font-bold text-iste-body">
                              {c.role}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <a
                              href={`tel:${c.phone}`}
                              {...callBind}
                              className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-xs font-bold text-iste-ink hover:bg-iste-orange"
                            >
                              <Phone size={12} /> {c.phone}
                            </a>
                            <button
                              type="button"
                              {...copyBind}
                              aria-label={`Copy ${c.name}'s phone`}
                              onClick={() => copyNumber(c.phone)}
                              className="grid h-8 w-8 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-canvas hover:bg-iste-mint"
                            >
                              {copiedPhone === c.phone ? <Check size={14} /> : <Copy size={14} />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-paper p-5">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                      KEY RESPONSIBILITIES
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {domain.responsibilities.map((item, i) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * i }}
                          className="flex items-start gap-2.5 text-sm font-medium text-iste-body"
                        >
                          <span
                            className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-iste-ink"
                            style={{ background: domain.accent, color: domain.onAccent }}
                          >
                            <Check size={10} strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-paper p-5">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-orange">
                      EXPECTED SKILLS
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {domain.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -2, scale: 1.03 }}
                          className="rounded-full border-[1.5px] border-iste-ink px-3.5 py-1.5 text-xs font-bold text-iste-ink shadow-hard-sm"
                          style={{ background: domain.tint }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═════════════ MAIN DOMAINS PAGE ═════════════ */
export default function DomainsPage() {
  const [openId, setOpenId] = useState('technical');
  const rowRefs = useRef({});

  const jumpToDomain = (id) => {
    setOpenId(id);
    window.setTimeout(() => {
      const el = rowRefs.current[id];
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 110;
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1 });
        else window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <main>
      {/* ─── HERO + SIGNAL RADAR ─── */}
      <section className="relative overflow-hidden bg-iste-lavender px-6 pb-16 pt-32 blueprint-grid sm:px-10 md:pt-40">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-9">
            <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
              02 — OUR 7 DOMAINS
            </p>
            <h1 className="display-xl mt-3 text-iste-ink">
              <HeroLine delay={0.2}>SEVEN ENGINES.</HeroLine>
              <HeroLine delay={0.34}>
                ONE{' '}
                <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                  Chapter.
                </span>
              </HeroLine>
            </h1>
            <p className="mt-5 max-w-2xl text-lg font-medium text-iste-body">
              Powered by 150+ Working Committee builders organized across seven focused teams—from
              engineering systems and design campaigns to research editing and live operations.
            </p>
          </div>
          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <GearSeal size={160} />
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl">
          <DomainSignalRadar onJumpToDomain={jumpToDomain} />
        </div>
      </section>

      {/* ─── SPACED KINETIC DOMAIN CARDS ─── */}
      <section
        aria-label="All seven TCET-ISTE domains"
        className="border-y-[1.5px] border-iste-ink bg-iste-canvas px-6 py-16 dot-grid sm:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-orange">
                TAP ANY DOMAIN TO EXPAND
              </p>
              <h2 className="display-md mt-1 text-iste-ink">Domain Blueprints &amp; Leads</h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-4 py-1.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
              <Sparkles size={13} className="text-iste-orange" /> 7 Active Domains · 2026–27
            </span>
          </div>

          <div className="space-y-6 md:space-y-7">
            {domains.map((dom, idx) => (
              <DomainAccordionCard
                key={dom.id}
                domain={dom}
                index={idx}
                isOpen={openId === dom.id}
                onToggle={() => setOpenId((prev) => (prev === dom.id ? '' : dom.id))}
                sectionRef={(el) => {
                  rowRefs.current[dom.id] = el;
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <section className="bg-iste-butter px-6 py-16 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
              MEET THE COMMITTEE
            </p>
            <h2 className="display-md mt-1 text-iste-ink">
              See Faculty, Core Slides, Paired Heads &amp; 150+ Builders.
            </h2>
          </div>
          <MagneticButton to="/team" variant="indigo" size="lg">
            Meet the Committee <ArrowUpRight size={19} />
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}