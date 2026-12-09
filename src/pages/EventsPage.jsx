import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  CalendarDays,
  Check,
  Clock,
  Copy,
  MapPin,
  Sparkles,
  Ticket,
  Trophy,
  X,
} from 'lucide-react';
import {
  chapter,
  eventFilters,
  events,
  palette,
  timeline,
} from '../data/isteData';
import {
  ArrowUpRight,
  ConfettiBurst,
  SparkIcon,
  Squiggle,
  StickerACSTEM,
  StickerBolt,
  StickerYear,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';
import DraggableSticker from '../components/motion/DraggableSticker';
import KineticMarquee from '../components/motion/KineticMarquee';
import { useCursorBind } from '../context/CursorContext';

const rise = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

function useOverlayLock(open, onClose) {
  useEffect(() => {
    if (!open) return undefined;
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
  }, [open, onClose]);
}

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

function useMiniCountdown(iso) {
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

/* ═════════════ 1 · REGISTRATION DRAWER ═════════════ */
function RegistrationDrawer({ open, eventTitle, onClose }) {
  const flagship = events[0];
  const tracks = flagship.tracks || ['Technical Talks', 'Competitions'];

  const [form, setForm] = useState({
    name: '',
    email: '',
    branchYear: '',
    memberId: '',
    track: tracks[0],
  });
  const [submitted, setSubmitted] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [passCode, setPassCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [error, setError] = useState('');

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setCopiedCode(false);
    onClose();
  };

  useOverlayLock(open, resetAndClose);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.branchYear.trim()) {
      setError('Fill in your name, email, and branch/year to mint your pass.');
      return;
    }
    const rand = Math.floor(1000 + Math.random() * 9000);
    setPassCode(`ISTE26-${rand}`);
    setError('');
    setSubmitted(true);
    setBurstKey((k) => k + 1);
  };

  const copyPassCode = () => {
    navigator.clipboard?.writeText(passCode);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[8500] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-iste-ink/60 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`Register for ${eventTitle}`}
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l-2 border-iste-ink bg-iste-canvas p-6 shadow-hard-lg sm:p-8"
          >
            {submitted && <ConfettiBurst key={burstKey} count={44} />}

            <div className="flex items-center justify-between gap-4 border-b-2 border-iste-ink pb-4">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-iste-indigo">
                  INSTANT EVENT PASS
                </p>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-iste-ink">
                  {eventTitle}
                </h2>
              </div>
              <motion.button
                type="button"
                aria-label="Close registration drawer"
                whileTap={{ scale: 0.88, rotate: -12 }}
                onClick={resetAndClose}
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-iste-ink bg-white shadow-hard-sm"
              >
                <X size={20} strokeWidth={2.75} />
              </motion.button>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                className="my-auto py-8 text-center"
              >
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-iste-ink bg-iste-mint shadow-hard">
                  <Check size={38} strokeWidth={3} />
                </div>
                <p className="mt-6 font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
                  PASS MINTED · SPOT LOCKED
                </p>
                <h3 className="display-md mt-2 text-iste-ink">
                  See you there,{' '}
                  <span className="serif-italic text-iste-orange">{form.name}!</span>
                </h3>
                <div className="mt-6 rounded-[1.75rem] border-2 border-iste-ink bg-iste-yellow p-5 text-left shadow-hard">
                  <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-iste-ink/40 pb-3">
                    <span className="font-mono text-[10px] font-bold tracking-widest text-iste-ink/75">
                      PASS CODE
                    </span>
                    <button
                      type="button"
                      onClick={copyPassCode}
                      className="inline-flex items-center gap-1 rounded-full border-2 border-iste-ink bg-white px-3 py-1 font-mono text-xs font-bold text-iste-ink"
                    >
                      {copiedCode ? <Check size={12} /> : <Copy size={12} />}
                      {copiedCode ? 'Copied' : passCode}
                    </button>
                  </div>
                  <p className="mt-3 font-display text-xl font-extrabold text-iste-ink">{form.name}</p>
                  <p className="font-mono text-xs font-bold text-iste-ink/80">
                    {form.branchYear} · {form.track}
                  </p>
                </div>
                <div className="mt-8 flex justify-center">
                  <MagneticButton onClick={resetAndClose} variant="navy" size="md">
                    Done · Back to Events
                  </MagneticButton>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4">
                <div className="relative overflow-hidden rounded-[1.5rem] border-2 border-iste-ink bg-iste-indigo p-4 text-white shadow-hard-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-iste-yellow">
                      <Ticket size={13} /> LIVE PASS PREVIEW
                    </span>
                    <span className="rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold">
                      {form.track}
                    </span>
                  </div>
                  <p className="mt-2 truncate font-display text-xl font-extrabold">
                    {form.name.trim() || 'Your Name Here'}
                  </p>
                  <p className="font-mono text-[11px] font-bold text-white/75">
                    {form.branchYear.trim() || 'FE · CSE (AIML)'}
                    {form.memberId.trim() ? ` · ${form.memberId.trim()}` : ' · TCET-ISTE 26–27'}
                  </p>
                </div>

                {error && (
                  <div className="rounded-2xl border-2 border-iste-ink bg-iste-pink/35 px-4 py-2.5 text-xs font-bold text-iste-ink">
                    {error}
                  </div>
                )}

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Shashwat Tripathi"
                    className="rounded-2xl border-2 border-iste-ink bg-white px-4 py-3 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                    Email Address *
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@tcetmumbai.in"
                    className="rounded-2xl border-2 border-iste-ink bg-white px-4 py-3 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                      Year &amp; Branch *
                    </span>
                    <input
                      type="text"
                      value={form.branchYear}
                      onChange={(e) => setForm({ ...form, branchYear: e.target.value })}
                      placeholder="FE · AIML · Div D"
                      className="rounded-2xl border-2 border-iste-ink bg-white px-4 py-3 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                      Portal ID (Optional)
                    </span>
                    <input
                      type="text"
                      value={form.memberId}
                      onChange={(e) => setForm({ ...form, memberId: e.target.value })}
                      placeholder="TCET-ISTE-26-0042"
                      className="rounded-2xl border-2 border-iste-ink bg-white px-4 py-3 font-mono text-sm font-bold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                    Select Track
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {tracks.map((tr) => {
                      const active = form.track === tr;
                      return (
                        <button
                          key={tr}
                          type="button"
                          onClick={() => setForm({ ...form, track: tr })}
                          className={`rounded-full border-2 border-iste-ink px-3.5 py-1.5 text-xs font-bold transition-all ${
                            active
                              ? 'bg-iste-yellow text-iste-ink shadow-hard-sm'
                              : 'bg-white text-iste-body hover:bg-iste-lavender'
                          }`}
                        >
                          {tr}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-auto pt-4">
                  <MagneticButton type="submit" variant="mint" size="lg" className="w-full">
                    Mint My Event Pass <ArrowUpRight size={18} />
                  </MagneticButton>
                </div>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ═════════════ 2 · EVENT DETAIL MODAL ═════════════ */
function EventDetailModal({ ev, onClose, onRegister }) {
  useOverlayLock(Boolean(ev), onClose);

  return (
    <AnimatePresence>
      {ev && (
        <div className="fixed inset-0 z-[8400] grid place-items-center p-4">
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
            aria-label={ev.title}
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="relative z-10 w-full max-w-xl rounded-[2rem] border-2 border-iste-ink p-6 shadow-hard-lg sm:p-8"
            style={{ background: ev.tint }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border-2 border-iste-ink bg-iste-ink px-3 py-1 font-mono text-xs font-bold text-iste-canvas">
                  {ev.category}
                </span>
                <span
                  className="rounded-full border-2 border-iste-ink px-3 py-1 font-mono text-xs font-bold"
                  style={{ background: ev.accent, color: ev.onAccent }}
                >
                  {ev.tentative ? 'SLOT TENTATIVE' : 'CONFIRMED DATE'}
                </span>
              </div>
              <motion.button
                type="button"
                aria-label="Close event details"
                whileTap={{ scale: 0.88, rotate: -10 }}
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-iste-ink bg-white shadow-hard-sm"
              >
                <X size={20} strokeWidth={2.75} />
              </motion.button>
            </div>

            <h3 className="display-md mt-5 text-iste-ink">{ev.title}</h3>

            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs font-bold text-iste-body">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={15} /> {ev.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} /> {ev.venue}
              </span>
            </div>

            <p className="mt-4 text-base font-medium leading-relaxed text-iste-body">{ev.blurb}</p>

            <div className="mt-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-iste-ink">
                ARENAS &amp; TRACKS
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ev.tracks.map((tr) => (
                  <span
                    key={tr}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-white px-3.5 py-1 text-xs font-bold text-iste-ink"
                  >
                    <SparkIcon size={11} color={palette.indigo} /> {tr}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => {
                  onClose();
                  onRegister(ev.title);
                }}
                variant="indigo"
                size="md"
              >
                Register / Reserve Spot <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton onClick={onClose} variant="white" size="md">
                Close
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ═════════════ 3 · SCROLL-DRAWN ROADMAP (LARGE 01–08 BADGES) ═════════════ */
function YearTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%'],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section className="border-t-2 border-iste-ink bg-[#F2FFF9] px-5 py-20 dot-grid md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div {...rise} className="mb-14 text-center">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-indigo">
            03 — SCROLL-DRAWN ROADMAP
          </p>
          <h2 className="display-lg mt-2 text-iste-ink">
            THE 2026–27 <span className="serif-italic text-iste-indigo">Calendar.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm font-medium text-iste-body">
            Scroll down to trace all 8 milestones across the TCET-ISTE academic year.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative py-6">
          {/* Desktop Winding S-Curve SVG Path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden h-full w-24 -translate-x-1/2 md:block"
          >
            <path
              d="M50 0 C 82 70, 18 140, 50 250 C 82 360, 18 440, 50 550 C 82 660, 18 760, 50 860 C 70 930, 50 970, 50 1000"
              fill="none"
              stroke="#0B1248"
              strokeOpacity="0.14"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <motion.path
              d="M50 0 C 82 70, 18 140, 50 250 C 82 360, 18 440, 50 550 C 82 660, 18 760, 50 860 C 70 930, 50 970, 50 1000"
              fill="none"
              stroke="#5546FF"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>

          {/* Mobile Vertical SVG Path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 12 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-7 h-full w-3 md:hidden"
          >
            <line x1="6" y1="0" x2="6" y2="1000" stroke="#0B1248" strokeOpacity="0.14" strokeWidth="6" />
            <motion.line
              x1="6"
              y1="0"
              x2="6"
              y2="1000"
              stroke="#5546FF"
              strokeWidth="6"
              style={{ pathLength }}
            />
          </svg>

          <div className="flex flex-col gap-9 md:gap-12">
            {timeline.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isConfirmed = !item.tentative;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className={`relative flex items-center md:justify-between ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Large Prominent Number Badge (01–08) */}
                  <div
                    className="absolute left-[34px] z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-2xl border-2 border-iste-ink shadow-hard md:left-1/2 md:h-16 md:w-16"
                    style={{ background: item.accent }}
                  >
                    {isConfirmed && (
                      <span className="absolute inset-0 animate-radar rounded-2xl border-2 border-iste-orange" />
                    )}
                    <span className="font-display text-2xl font-extrabold leading-none tracking-tight text-iste-ink md:text-3xl">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Card */}
                  <div className="ml-20 w-full md:ml-0 md:w-[41%]">
                    <motion.div
                      whileHover={{ y: -4, rotate: isLeft ? -0.6 : 0.6 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                      className={`rounded-[1.75rem] border-2 border-iste-ink p-5 shadow-hard ${
                        isConfirmed ? 'bg-iste-yellow/60' : 'bg-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full border-2 border-iste-ink px-3 py-0.5 font-mono text-xs font-bold text-iste-ink"
                          style={{ background: item.accent }}
                        >
                          {item.month}
                        </span>
                        <span className="font-mono text-[10px] font-bold tracking-widest text-iste-body">
                          {isConfirmed ? '★ CONFIRMED' : 'TENTATIVE SLOT'}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-iste-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-iste-body">{item.desc}</p>
                    </motion.div>
                  </div>

                  <div className="hidden md:block md:w-[41%]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════════ MAIN EVENTS PAGE ═════════════ */
export default function EventsPage() {
  const stageRef = useRef(null);
  const flagship = events[0];
  const countdown = useMiniCountdown(flagship.startsAtISO);
  const [activeTab, setActiveTab] = useState(flagship.schedule[0].id);
  const [filter, setFilter] = useState('all');
  const [drawerEvent, setDrawerEvent] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const filterBind = useCursorBind('click');

  const currentIdx = Math.max(
    0,
    flagship.schedule.findIndex((s) => s.id === activeTab),
  );
  const currentSlot = flagship.schedule[currentIdx] || flagship.schedule[0];

  const filteredEvents = useMemo(() => {
    if (filter === 'all') return events;
    return events.filter((e) => e.tags.includes(filter));
  }, [filter]);

  return (
    <main>
      <RegistrationDrawer
        open={Boolean(drawerEvent)}
        eventTitle={drawerEvent}
        onClose={() => setDrawerEvent('')}
      />
      <EventDetailModal
        ev={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onRegister={(title) => setDrawerEvent(title)}
      />

      {/* ─── DISTINCT ELECTRIC MINT-TEAL HERO ─── */}
      <section
        ref={stageRef}
        className="relative isolate overflow-hidden bg-[#D9FBEE] px-5 pb-16 pt-32 dot-grid md:px-8 md:pt-40"
      >
        <DraggableSticker
          constraintsRef={stageRef}
          className="right-[4%] top-[16%] hidden sm:block md:right-[7%]"
          rotate={7}
          delay={0.35}
        >
          <StickerACSTEM className="h-auto w-44 lg:w-60" />
        </DraggableSticker>
        <DraggableSticker
          constraintsRef={stageRef}
          className="bottom-[10%] right-[16%] hidden md:block"
          rotate={-12}
          delay={0.5}
        >
          <StickerBolt className="h-auto w-20 lg:w-24" />
        </DraggableSticker>
        <DraggableSticker
          constraintsRef={stageRef}
          className="right-[28%] top-[12%] hidden xl:block"
          rotate={-8}
          delay={0.65}
        >
          <StickerYear className="h-auto w-28" />
        </DraggableSticker>

        <div className="pointer-events-none relative z-[5] mx-auto max-w-7xl">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-iste-ink bg-white px-4 py-1.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 animate-radar rounded-full bg-iste-mint" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-iste-indigo" />
            </span>
            {countdown.done
              ? 'AC-STEM 9.0 IS LIVE!'
              : `AC-STEM 9.0 IN ${countdown.d}D : ${String(countdown.h).padStart(2, '0')}H : ${String(countdown.m).padStart(2, '0')}M : ${String(countdown.s).padStart(2, '0')}S`}
          </div>

          <h1 className="display-xl max-w-4xl text-iste-ink">
            <HeroLine delay={0.2}>STAGE, CODE &amp;</HeroLine>
            <HeroLine delay={0.34}>
              <span className="serif-italic font-normal normal-case tracking-normal text-iste-indigo">
                Spectacle.
              </span>
            </HeroLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-5 max-w-2xl text-lg font-medium text-iste-body"
          >
            From our flagship <strong>AC-STEM 9.0</strong> showcase to international research
            conferences and campus buildathons—every event syncs directly with your TCET-ISTE member
            vault.
          </motion.p>
        </div>
      </section>

      <KineticMarquee
        items={[
          'AC-STEM 9.0 · DEC 12',
          'MULTICON-W',
          'ISTE FIESTA',
          'EDU-FAIR',
          'AUTO-CERTIFICATES',
          'PRIORITY ACCESS',
        ]}
        tone="indigo"
        size="sm"
        speed={2.2}
      />

      {/* ─── AC-STEM 9.0 FLAGSHIP SPOTLIGHT (DISTINCT INDIGO + MINT PALETTE) ─── */}
      <section className="bg-[#F2FFF9] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...rise}
            className="overflow-hidden rounded-[2.25rem] border-2 border-iste-ink bg-white shadow-hard-lg"
          >
            <div className="grid lg:grid-cols-12">
              {/* Left vibrant Electric Indigo panel */}
              <div className="flex flex-col justify-between bg-iste-indigo p-7 text-white dot-grid-light sm:p-10 lg:col-span-5 lg:border-r-2 lg:border-iste-ink">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-mint px-3.5 py-1 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm">
                    <Sparkles size={14} /> FLAGSHIP SPOTLIGHT
                  </div>
                  <h2 className="display-lg mt-5 text-white">{flagship.title}</h2>
                  <Squiggle width={140} color={palette.yellow} className="mt-2" />
                  <p className="mt-4 text-base font-medium leading-relaxed text-white/90">
                    {flagship.blurb}
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <div className="flex items-center gap-2.5 rounded-2xl border-2 border-iste-ink bg-white px-4 py-2.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
                    <CalendarDays size={16} className="text-iste-indigo" />
                    {flagship.dateLabel} · Confirmed Date
                  </div>
                  <div className="flex items-center gap-2.5 rounded-2xl border-2 border-iste-ink bg-white px-4 py-2.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
                    <MapPin size={16} className="text-iste-orange" />
                    {flagship.venue}
                  </div>

                  <div className="pt-3">
                    <MagneticButton
                      onClick={() => setDrawerEvent(flagship.title)}
                      variant="yellow"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      Register for AC-STEM 9.0 <ArrowUpRight size={20} />
                    </MagneticButton>
                  </div>
                </div>
              </div>

              {/* Right interactive schedule with PROPER bordered segmented nav bar */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                      DAY FLOW · STEP 0{currentIdx + 1} / 0{flagship.schedule.length}
                    </p>
                    {flagship.scheduleTentative && (
                      <span className="rounded-full border-2 border-iste-ink bg-iste-yellow px-3 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                        TIMINGS TENTATIVE
                      </span>
                    )}
                  </div>

                  {/* Stepper Progress Bar */}
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full border-2 border-iste-ink bg-iste-canvas">
                    <motion.div
                      className="h-full bg-iste-mint"
                      animate={{
                        width: `${((currentIdx + 1) / flagship.schedule.length) * 100}%`,
                      }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  </div>

                  {/* Proper Segmented Schedule Nav Bar */}
                  <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border-2 border-iste-ink bg-iste-canvas p-2 shadow-hard-sm sm:grid-cols-4">
                    {flagship.schedule.map((slot, idx) => {
                      const active = slot.id === activeTab;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          {...filterBind}
                          onClick={() => setActiveTab(slot.id)}
                          className={`relative rounded-xl border-2 px-3 py-2.5 font-mono text-xs font-bold transition-colors ${
                            active
                              ? 'border-iste-ink text-white'
                              : 'border-iste-ink/20 bg-white text-iste-ink hover:border-iste-ink'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="acstemScheduleTab"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-[10px] bg-iste-indigo"
                            />
                          )}
                          <span className="relative z-10">
                            0{idx + 1}. {slot.tab}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Schedule Card */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlot.id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.2 }}
                      className="mt-5 rounded-[1.75rem] border-2 border-iste-ink bg-[#E7FFF5] p-6 shadow-hard-sm"
                    >
                      <div className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-bold text-iste-ink">
                        <Clock size={14} /> {currentSlot.time}
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-extrabold text-iste-ink">
                        {currentSlot.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-iste-body">
                        {currentSlot.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Featured Tracks */}
                <div className="mt-8 border-t-2 border-iste-ink/15 pt-6">
                  <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-body">
                    INCLUDED TRACKS
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {flagship.tracks.map((track) => (
                      <motion.span
                        key={track}
                        whileHover={{ y: -2, scale: 1.04 }}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-iste-canvas px-4 py-1.5 text-xs font-bold text-iste-ink"
                      >
                        <SparkIcon size={12} color={palette.indigo} /> {track}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FILTERABLE EVENT DECK ─── */}
      <section className="border-t-2 border-iste-ink bg-[#E0F7FF] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-indigo">
                02 — ALL CHAPTER EVENTS
              </p>
              <h2 className="display-lg mt-2 text-iste-ink">
                PICK YOUR <span className="serif-italic text-iste-indigo">Arena.</span>
              </h2>
            </div>

            {/* Proper Segmented Filter Bar with Clear Spacing & Borders */}
            <div className="flex flex-wrap gap-2 rounded-2xl border-2 border-iste-ink bg-white p-2 shadow-hard-sm">
              {eventFilters.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    {...filterBind}
                    onClick={() => setFilter(f.id)}
                    className={`relative rounded-xl border-2 px-4 py-2 font-mono text-xs font-bold transition-colors ${
                      active
                        ? 'border-iste-ink text-iste-canvas'
                        : 'border-iste-ink/20 bg-iste-canvas text-iste-ink hover:border-iste-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="eventFilterPill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-[10px] bg-iste-ink"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((ev) => (
                <motion.div
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                >
                  <TiltCard
                    maxTilt={6}
                    scale={1.02}
                    cursor="explore"
                    cursorLabel="VIEW ↗"
                    onClick={() => setSelectedEvent(ev)}
                    className="h-full cursor-pointer"
                  >
                    <article
                      className="flex h-full flex-col rounded-[2rem] border-2 border-iste-ink p-6 shadow-hard"
                      style={{ background: ev.tint }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border-2 border-iste-ink bg-iste-ink px-3 py-1 font-mono text-[11px] font-bold text-iste-canvas">
                          {ev.category}
                        </span>
                        <span
                          className="rounded-full border-2 border-iste-ink px-3 py-1 font-mono text-[11px] font-bold"
                          style={{ background: ev.accent, color: ev.onAccent }}
                        >
                          {ev.tentative ? 'Tentative' : 'Confirmed'}
                        </span>
                      </div>

                      <div
                        className="mt-5 grid h-14 w-14 place-items-center rounded-2xl border-2 border-iste-ink font-display text-xl font-extrabold shadow-hard-sm"
                        style={{ background: ev.accent, color: ev.onAccent }}
                      >
                        {ev.title
                          .split(/[\s-]+/)
                          .map((w) => w[0])
                          .join('')
                          .slice(0, 2)}
                      </div>

                      <h3 className="display-md mt-4 text-iste-ink">{ev.title}</h3>
                      <p className="mt-2 flex items-center gap-1.5 font-mono text-xs font-bold text-iste-body">
                        <CalendarDays size={14} /> {ev.dateLabel}
                      </p>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-iste-body">
                        {ev.blurb}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {ev.tracks.map((tr) => (
                          <span
                            key={tr}
                            className="rounded-full border border-iste-ink/40 bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-iste-ink"
                          >
                            {tr}
                          </span>
                        ))}
                      </div>

                      {/* Upgraded Tactile Action Pill */}
                      <div className="mt-auto pt-6">
                        <span className="inline-flex w-full items-center justify-between rounded-full border-2 border-iste-ink bg-white px-4 py-2.5 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm transition-colors hover:bg-iste-yellow">
                          <span>Explore Event</span>
                          <span className="grid h-6 w-6 place-items-center rounded-full border border-iste-ink bg-iste-yellow">
                            <ArrowUpRight size={13} />
                          </span>
                        </span>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── SCROLL-DRAWN TIMELINE ─── */}
      <YearTimeline />

      {/* ─── BOTTOM CTA ─── */}
      <section className="border-t-2 border-iste-ink bg-iste-mint px-5 py-16 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-ink">
              MEMBER PERK · ₹{chapter.feeINR}
            </p>
            <h2 className="display-md mt-1 text-iste-ink">
              Every event earns AICTE points &amp; portal badges.
            </h2>
          </div>
          <MagneticButton to="/portal" variant="navy" size="lg">
            Open Member Portal <Trophy size={18} />
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}