import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  BookOpenCheck,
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
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ═════════════ 1 · REGISTRATION DRAWER WITH LIVE PASS PREVIEW ═════════════ */
function RegistrationDrawer({ open, eventTitle, onClose }) {
  const flagship = events[0];
  const tracks = flagship.tracks || ['Call for Papers', 'Technical Panels'];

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
      setError('Fill in your name, email, and branch/year to reserve your slot.');
      return;
    }
    const rand = Math.floor(1000 + Math.random() * 9000);
    setPassCode(`ISTE27-${rand}`);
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
            className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l-[1.5px] border-iste-ink bg-iste-canvas p-6 shadow-hard-lg sm:p-8"
          >
            {submitted && <ConfettiBurst key={burstKey} count={40} />}

            <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-iste-ink pb-4">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-iste-orange">
                  EVENT PRE-REGISTRATION
                </p>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-iste-ink">
                  {eventTitle}
                </h2>
              </div>
              <motion.button
                type="button"
                aria-label="Close registration drawer"
                whileTap={{ scale: 0.88, rotate: -10 }}
                onClick={resetAndClose}
                className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-paper shadow-hard-sm"
              >
                <X size={19} strokeWidth={2.6} />
              </motion.button>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="my-auto py-8 text-center"
              >
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-mint shadow-hard">
                  <Check size={36} strokeWidth={3} />
                </div>
                <p className="mt-6 font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                  INTEREST &amp; SLOT LOGGED
                </p>
                <h3 className="display-md mt-2 text-iste-ink">
                  You’re on the list,{' '}
                  <span className="serif-italic text-iste-orange">{form.name}!</span>
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm font-medium text-iste-body">
                  Save your reference code below. Updates and official schedules will route to your
                  registered email and member portal.
                </p>

                <div className="mt-6 rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-butter p-5 text-left shadow-hard">
                  <div className="flex items-center justify-between gap-2 border-b-[1.5px] border-dashed border-iste-ink/35 pb-3">
                    <span className="font-mono text-[10px] font-bold tracking-widest text-iste-ink/75">
                      PASS REFERENCE
                    </span>
                    <button
                      type="button"
                      onClick={copyPassCode}
                      className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3 py-1 font-mono text-xs font-bold text-iste-ink"
                    >
                      {copiedCode ? <Check size={12} /> : <Copy size={12} />}
                      {copiedCode ? 'Copied' : passCode}
                    </button>
                  </div>
                  <p className="mt-3 font-display text-xl font-extrabold text-iste-ink">{form.name}</p>
                  <p className="font-mono text-xs font-bold text-iste-ink/80">
                    {form.branchYear} · {form.track}
                  </p>
                  {form.memberId && (
                    <p className="mt-1 font-mono text-[11px] font-bold text-iste-indigo">
                      Portal ID: {form.memberId}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex justify-center">
                  <MagneticButton onClick={resetAndClose} variant="navy" size="md">
                    Done · Back to Events
                  </MagneticButton>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4">
                <div className="rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-ink p-4 text-white shadow-hard-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-iste-yellow">
                      <Ticket size={13} /> LIVE PASS PREVIEW
                    </span>
                    <span className="rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 font-mono text-[10px] font-bold">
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
                  <div className="rounded-xl border-[1.5px] border-iste-ink bg-iste-rose px-4 py-2.5 text-xs font-bold text-iste-ink">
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
                    className="rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2.5 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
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
                    className="rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2.5 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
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
                      className="rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2.5 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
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
                      className="rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2.5 font-mono text-sm font-bold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                    Preferred Track
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {tracks.map((tr) => {
                      const active = form.track === tr;
                      return (
                        <button
                          key={tr}
                          type="button"
                          onClick={() => setForm({ ...form, track: tr })}
                          className={`rounded-full border-[1.5px] border-iste-ink px-3.5 py-1.5 text-xs font-bold transition-all ${
                            active
                              ? 'bg-iste-yellow text-iste-ink shadow-hard-sm'
                              : 'bg-iste-paper text-iste-body hover:bg-iste-lavender'
                          }`}
                        >
                          {tr}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-auto pt-4">
                  <MagneticButton type="submit" variant="orange" size="lg" className="w-full">
                    Confirm Registration <ArrowUpRight size={18} />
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
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="relative z-10 w-full max-w-xl rounded-[2rem] border-[1.5px] border-iste-ink p-6 shadow-hard-lg sm:p-8"
            style={{ background: ev.tint }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border-[1.5px] border-iste-ink bg-iste-ink px-3 py-1 font-mono text-xs font-bold text-iste-paper">
                  {ev.category}
                </span>
                <span
                  className="rounded-full border-[1.5px] border-iste-ink px-3 py-1 font-mono text-xs font-bold"
                  style={{ background: ev.accent, color: ev.onAccent }}
                >
                  {ev.tentative ? 'DATES TBA' : 'CONCLUDED'}
                </span>
              </div>
              <motion.button
                type="button"
                aria-label="Close event details"
                whileTap={{ scale: 0.88, rotate: -10 }}
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-paper shadow-hard-sm"
              >
                <X size={19} strokeWidth={2.6} />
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
                TRACKS &amp; HIGHLIGHTS
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ev.tracks.map((tr) => (
                  <span
                    key={tr}
                    className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-1 text-xs font-bold text-iste-ink"
                  >
                    <SparkIcon size={11} color={palette.orange} /> {tr}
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
                variant="orange"
                size="md"
              >
                Register / Notify Me <ArrowUpRight size={17} />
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

/* ═════════════ 3 · PHOTO-READY EVENT GRID CARD ═════════════ */
function EventPhotoCard({ ev, onSelect }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <TiltCard
      maxTilt={6}
      scale={1.015}
      cursor="explore"
      cursorLabel="EXPLORE ↗"
      onClick={() => onSelect(ev)}
      className="h-full cursor-pointer"
    >
      <article
        className="group relative flex h-full min-h-[25rem] flex-col overflow-hidden rounded-[1.85rem] border-[1.5px] border-iste-ink p-6 text-white shadow-hard"
        style={{ background: ev.fallbackGradient }}
      >
        {ev.image && !imgErr && (
          <img
            src={ev.image}
            alt=""
            aria-hidden="true"
            onError={() => setImgErr(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1248] via-[#0B1248]/74 to-[#0B1248]/32"
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-iste-ink">
            {ev.category}
          </span>
          <span
            className="rounded-full border-[1.5px] border-iste-ink px-3 py-1 font-mono text-[10px] font-bold"
            style={{ background: ev.accent, color: ev.onAccent }}
          >
            {ev.tentative ? 'Upcoming' : 'Concluded'}
          </span>
        </div>

        <div className="relative z-10 mt-auto pt-12">
          <p className="flex items-center gap-1.5 font-mono text-xs font-bold text-iste-yellow">
            <CalendarDays size={14} /> {ev.dateLabel}
          </p>
          <h3 className="display-md mt-2 text-white">{ev.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/85">{ev.blurb}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {ev.tracks.slice(0, 3).map((tr) => (
              <span
                key={tr}
                className="rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-white"
              >
                {tr}
              </span>
            ))}
          </div>

          <div className="mt-5">
            <span className="inline-flex w-full items-center justify-between rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm transition-colors group-hover:bg-iste-yellow">
              <span>Explore Event</span>
              <span className="grid h-6 w-6 place-items-center rounded-full border border-iste-ink bg-iste-orange text-iste-ink">
                <ArrowUpRight size={13} />
              </span>
            </span>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

/* ═════════════ 4 · SCROLL-DRAWN ROADMAP WITH LARGE 01–08 BADGES ═════════════ */
function YearTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%'],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section className="border-t-[1.5px] border-iste-ink bg-iste-canvas px-5 py-20 dot-grid md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div {...rise} className="mb-14 text-center">
          <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
            03 — ACADEMIC ROADMAP
          </p>
          <h2 className="display-lg mt-2 text-iste-ink">
            THE 2026–27 <span className="serif-italic text-iste-orange">Calendar.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm font-medium text-iste-body">
            Scroll to trace all eight chapter milestones—from onboarding and AC-STEM 9.0 to
            MULTICON-W, ISTE FIESTA, and EDU-FAIR.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative py-6">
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
              stroke="#F26522"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 12 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-7 h-full w-3 md:hidden"
          >
            <line x1="6" y1="0" x2="6" y2="1000" stroke="#0B1248" strokeOpacity="0.14" strokeWidth="6" />
            <motion.line x1="6" y1="0" x2="6" y2="1000" stroke="#F26522" strokeWidth="6" style={{ pathLength }} />
          </svg>

          <div className="flex flex-col gap-9 md:gap-12">
            {timeline.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isDone = !item.tentative;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 26, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className={`relative flex items-center md:justify-between ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Large Prominent 01–08 Badge */}
                  <div
                    className="absolute left-[34px] z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-2xl border-[1.5px] border-iste-ink shadow-hard md:left-1/2 md:h-16 md:w-16"
                    style={{ background: item.accent }}
                  >
                    <span className="font-display text-2xl font-extrabold leading-none tracking-tight text-iste-ink md:text-3xl">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="ml-20 w-full md:ml-0 md:w-[41%]">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                      className={`rounded-[1.6rem] border-[1.5px] border-iste-ink p-5 shadow-hard ${
                        isDone ? 'bg-iste-butter' : 'bg-iste-paper'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full border-[1.5px] border-iste-ink px-3 py-0.5 font-mono text-xs font-bold text-iste-ink"
                          style={{ background: item.accent }}
                        >
                          {item.month}
                        </span>
                        <span className="font-mono text-[10px] font-bold tracking-widest text-iste-body">
                          {isDone ? '✓ COMPLETED' : 'UPCOMING'}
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
  const flagship = events[0]; // MULTICON-W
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

      {/* ─── DISTINCT SAGE-TEAL HERO ─── */}
      <section
        ref={stageRef}
        className="relative isolate overflow-hidden bg-iste-sage px-5 pb-16 pt-32 blueprint-grid md:px-8 md:pt-40"
      >
        <DraggableSticker
          constraintsRef={stageRef}
          className="right-[4%] top-[16%] hidden sm:block md:right-[7%]"
          rotate={6}
          delay={0.35}
        >
          <StickerACSTEM className="h-auto w-44 lg:w-56" />
        </DraggableSticker>
        <DraggableSticker
          constraintsRef={stageRef}
          className="bottom-[10%] right-[16%] hidden lg:block"
          rotate={-8}
          delay={0.5}
        >
          <StickerYear className="h-auto w-28" />
        </DraggableSticker>

        <div className="pointer-events-none relative z-[5] mx-auto max-w-7xl">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-4 py-1.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-iste-indigo" />
            UP NEXT: MULTICON-W · AC-STEM 9.0 CONCLUDED ✓
          </div>

          <h1 className="display-xl max-w-4xl text-iste-ink">
            <HeroLine delay={0.2}>CONFERENCES,</HeroLine>
            <HeroLine delay={0.34}>
              FESTS &amp;{' '}
              <span className="serif-italic font-normal normal-case tracking-normal text-iste-indigo">
                Arenas.
              </span>
            </HeroLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-5 max-w-2xl text-lg font-medium text-iste-body"
          >
            From peer-reviewed research at <strong>MULTICON-W</strong> to campus-wide builds and
            annual expos—every chapter initiative is archived cleanly inside your portal.
          </motion.p>
        </div>
      </section>

      <KineticMarquee
        items={[
          'MULTICON-W · UP NEXT',
          'AC-STEM 9.0 CONCLUDED',
          'ISTE FIESTA',
          'EDU-FAIR',
          'PEER-REVIEWED RESEARCH',
        ]}
        tone="indigo"
        size="sm"
        speed={2.1}
      />

      {/* ─── MULTICON-W FLAGSHIP SPOTLIGHT ─── */}
      <section className="bg-iste-canvas px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...rise}
            className="overflow-hidden rounded-[2.25rem] border-[1.5px] border-iste-ink bg-iste-paper shadow-hard-lg"
          >
            <div className="grid lg:grid-cols-12">
              {/* Left Deep Indigo/Navy Panel */}
              <div className="flex flex-col justify-between bg-iste-indigo p-7 text-white dot-grid-light sm:p-10 lg:col-span-5 lg:border-r-[1.5px] lg:border-iste-ink">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm">
                    <Sparkles size={14} /> UP NEXT · FLAGSHIP
                  </div>
                  <h2 className="display-lg mt-5 text-white">{flagship.title}</h2>
                  <Squiggle width={140} color={palette.yellow} className="mt-2" />
                  <p className="mt-4 text-base font-medium leading-relaxed text-white/90">
                    {flagship.blurb}
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <div className="flex items-center gap-2.5 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
                    <CalendarDays size={16} className="text-iste-indigo" />
                    {flagship.dateLabel}
                  </div>
                  <div className="flex items-center gap-2.5 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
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
                      Pre-Register / Notify Me <ArrowUpRight size={19} />
                    </MagneticButton>
                  </div>
                </div>
              </div>

              {/* Right Interactive Conference Phases */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                      CONFERENCE LIFECYCLE · PHASE 0{currentIdx + 1} / 0{flagship.schedule.length}
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-iste-butter px-3 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                      <BookOpenCheck size={12} /> DATES ANNOUNCING SOON
                    </span>
                  </div>

                  <div className="mt-3 h-2.5 overflow-hidden rounded-full border-[1.5px] border-iste-ink bg-iste-stone">
                    <motion.div
                      className="h-full bg-iste-mint"
                      animate={{
                        width: `${((currentIdx + 1) / flagship.schedule.length) * 100}%`,
                      }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  </div>

                  {/* Crisp Bordered Segmented Phase Bar */}
                  <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border-[1.5px] border-iste-ink bg-iste-stone p-2 shadow-hard-sm sm:grid-cols-4">
                    {flagship.schedule.map((slot, idx) => {
                      const active = slot.id === activeTab;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          {...filterBind}
                          onClick={() => setActiveTab(slot.id)}
                          className={`relative rounded-xl border-[1.5px] px-3 py-2.5 font-mono text-xs font-bold transition-colors ${
                            active
                              ? 'border-iste-ink text-white'
                              : 'border-iste-ink/25 bg-iste-paper text-iste-ink hover:border-iste-ink'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="multiconPhaseTab"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-[10px] bg-iste-ink"
                            />
                          )}
                          <span className="relative z-10">
                            0{idx + 1}. {slot.tab}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlot.id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.18 }}
                      className="mt-5 rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-lavender p-6 shadow-hard-sm"
                    >
                      <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-bold text-iste-ink">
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

                <div className="mt-8 border-t-[1.5px] border-iste-ink/15 pt-6">
                  <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-body">
                    CONFERENCE TRACKS
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {flagship.tracks.map((track) => (
                      <motion.span
                        key={track}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-canvas px-4 py-1.5 text-xs font-bold text-iste-ink"
                      >
                        <SparkIcon size={12} color={palette.orange} /> {track}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FILTERABLE PHOTO-READY EVENT DECK ─── */}
      <section className="border-t-[1.5px] border-iste-ink bg-iste-sky px-5 py-20 dot-grid md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
                02 — ALL CHAPTER EVENTS
              </p>
              <h2 className="display-lg mt-2 text-iste-ink">
                PICK YOUR <span className="serif-italic text-iste-orange">Arena.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper p-2 shadow-hard-sm">
              {eventFilters.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    {...filterBind}
                    onClick={() => setFilter(f.id)}
                    className={`relative rounded-xl border-[1.5px] px-4 py-2 font-mono text-xs font-bold transition-colors ${
                      active
                        ? 'border-iste-ink text-iste-paper'
                        : 'border-iste-ink/25 bg-iste-canvas text-iste-ink hover:border-iste-ink'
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
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                >
                  <EventPhotoCard ev={ev} onSelect={setSelectedEvent} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── SCROLL-DRAWN ROADMAP ─── */}
      <YearTimeline />

      {/* ─── BOTTOM CTA (NO ₹354) ─── */}
      <section className="border-t-[1.5px] border-iste-ink bg-iste-butter px-5 py-16 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-orange">
              CHAPTER VAULT · SESSION {chapter.term}
            </p>
            <h2 className="display-md mt-1 text-iste-ink">
              Track participation, AICTE records &amp; verified certificates.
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