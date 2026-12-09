import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Phone, Plus, RotateCcw, Sparkles } from 'lucide-react';
import {
  domainQuiz,
  domains,
  getDomainById,
  palette,
} from '../data/isteData';
import {
  ArrowUpRight,
  ConfettiBurst,
  GearSeal,
  SparkIcon,
  StickerGear,
  StickerSmiley,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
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

/* ═════════════ 1 · INTERACTIVE DOMAIN MATCHER QUIZ ═════════════ */
function DomainMatcher({ onJumpToDomain }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [burstKey, setBurstKey] = useState(0);
  const optBind = useCursorBind('click');

  const currentQ = domainQuiz[step];
  const isComplete = Object.keys(answers).length === domainQuiz.length;

  const chooseOption = (qId, option) => {
    const next = { ...answers, [qId]: option };
    setAnswers(next);
    if (step < domainQuiz.length - 1) {
      setStep(step + 1);
    } else {
      setBurstKey((k) => k + 1);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setStep(0);
  };

  let ranked = [];
  if (isComplete) {
    const totals = {};
    Object.values(answers).forEach((opt) => {
      Object.entries(opt.scores).forEach(([domId, pts]) => {
        totals[domId] = (totals[domId] || 0) + pts;
      });
    });
    const maxPts = Math.max(1, ...Object.values(totals));
    ranked = Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id, pts]) => ({
        domain: getDomainById(id),
        pct: Math.min(99, Math.max(42, Math.round((pts / maxPts) * 98))),
      }))
      .filter((r) => Boolean(r.domain));
  }

  const topMatch = ranked[0]?.domain || null;

  return (
    <div className="relative overflow-hidden rounded-[2.25rem] border-2 border-iste-ink bg-white p-6 shadow-hard-lg sm:p-8">
      {isComplete && <ConfettiBurst key={burstKey} count={36} />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
          <Sparkles size={14} /> 3-CLICK DOMAIN MATCHER
        </div>
        <div className="flex items-center gap-1.5">
          {domainQuiz.map((q, idx) => {
            const done = Boolean(answers[q.id]);
            const active = !isComplete && idx === step;
            return (
              <button
                key={q.id}
                type="button"
                aria-label={`Question ${idx + 1}`}
                onClick={() => setStep(idx)}
                className={`h-3 rounded-full border-2 border-iste-ink transition-all ${
                  active
                    ? 'w-10 bg-iste-orange'
                    : done
                    ? 'w-6 bg-iste-mint'
                    : 'w-6 bg-iste-canvas'
                }`}
              />
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isComplete && topMatch ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="mt-6 grid gap-6 rounded-[1.75rem] border-2 border-iste-ink p-6 lg:grid-cols-12 lg:items-center"
            style={{ background: topMatch.tint }}
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-ink/70">
                #1 COMPATIBILITY MATCH
              </p>
              <h3 className="display-md mt-1 text-iste-ink">{topMatch.name}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-iste-body">
                {topMatch.about}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <MagneticButton
                  onClick={() => onJumpToDomain(topMatch.id)}
                  variant="navy"
                  size="md"
                >
                  Open Blueprint ↓
                </MagneticButton>
                <MagneticButton onClick={resetQuiz} variant="white" size="sm">
                  <RotateCcw size={15} /> Retake Quiz
                </MagneticButton>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-iste-ink bg-white p-4 shadow-hard-sm lg:col-span-5">
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-iste-indigo">
                YOUR TOP 3 FIT SCORES
              </p>
              <div className="mt-3 space-y-3">
                {ranked.map(({ domain, pct }, i) => (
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
                      <span>{pct}%</span>
                    </div>
                    <div className="mt-1 h-3.5 overflow-hidden rounded-full border-2 border-iste-ink bg-iste-canvas">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.65, delay: i * 0.12, ease: 'easeOut' }}
                        className="h-full"
                        style={{ background: domain.accent }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
            className="mt-6"
          >
            <p className="font-mono text-xs font-bold text-iste-indigo">
              QUESTION 0{step + 1} OF 0{domainQuiz.length}
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-iste-ink sm:text-3xl">
              {currentQ.question}
            </h3>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {currentQ.options.map((opt) => {
                const picked = answers[currentQ.id]?.id === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    {...optBind}
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => chooseOption(currentQ.id, opt)}
                    className={`flex items-center gap-3 rounded-2xl border-2 border-iste-ink p-4 text-left shadow-hard-sm transition-colors ${
                      picked
                        ? 'bg-iste-yellow text-iste-ink'
                        : 'bg-iste-canvas hover:bg-iste-lavender'
                    }`}
                  >
                    <span className="text-2xl" aria-hidden="true">
                      {opt.emoji}
                    </span>
                    <span className="text-sm font-bold leading-snug text-iste-ink">
                      {opt.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═════════════ 2 · SPACED FLOATING KINETIC DOMAIN CARD ═════════════ */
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
      className="overflow-hidden rounded-[2rem] border-2 border-iste-ink shadow-hard transition-colors duration-200"
      style={{
        backgroundColor: activeBg ? domain.accent : palette.white,
        color: activeBg ? domain.onAccent : palette.ink,
      }}
    >
      {/* Clickable Header */}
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
        {/* Signature Flow-Party Hover Marquee */}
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
                        ? { WebkitTextStroke: '2px currentColor', color: 'transparent' }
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
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-iste-ink font-mono text-base font-extrabold text-iste-ink shadow-hard-sm"
              style={{ background: activeBg ? '#FFFFFF' : domain.accent }}
            >
              0{index + 1}
            </span>

            <div>
              <h2 className="display-md sm:display-lg">{domain.name}</h2>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {domain.contacts.map((c) => (
                  <span
                    key={c.phone}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-white px-3 py-1 font-mono text-[11px] font-bold text-iste-ink"
                  >
                    {c.name}
                    <span className="opacity-60">· {c.role.includes('Joint') ? 'Joint' : 'Head'}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <motion.span
            animate={{ rotate: isOpen ? 45 : hovered ? 90 : 0, scale: hovered ? 1.08 : 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-iste-ink bg-white text-iste-ink shadow-hard-sm sm:h-14 sm:w-14"
          >
            <Plus size={26} strokeWidth={3} />
          </motion.span>
        </div>
      </button>

      {/* Expanded Blueprint */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-7 pt-1 sm:px-9 sm:pb-9">
              <div className="grid gap-6 rounded-[1.75rem] border-2 border-iste-ink bg-iste-canvas p-6 text-iste-ink shadow-hard-sm lg:grid-cols-12 lg:p-8">
                {/* About & Leads */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink px-3 py-1 font-mono text-xs font-bold"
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
                      DIRECT CONTACTS (2026–27)
                    </p>
                    <div className="mt-3 flex flex-col gap-3">
                      {domain.contacts.map((c) => (
                        <div
                          key={c.phone}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-iste-ink bg-white px-4 py-3 shadow-hard-sm"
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
                              className="inline-flex items-center gap-1 rounded-full border-2 border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-xs font-bold text-iste-ink hover:bg-iste-orange"
                            >
                              <Phone size={12} /> {c.phone}
                            </a>
                            <button
                              type="button"
                              {...copyBind}
                              aria-label={`Copy ${c.name}'s phone number`}
                              onClick={() => copyNumber(c.phone)}
                              className="grid h-8 w-8 place-items-center rounded-full border-2 border-iste-ink bg-iste-canvas hover:bg-iste-mint"
                            >
                              {copiedPhone === c.phone ? <Check size={14} /> : <Copy size={14} />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Responsibilities & Expected Skills */}
                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-[1.5rem] border-2 border-iste-ink bg-white p-5">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                      KEY RESPONSIBILITIES
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {domain.responsibilities.map((item, i) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -10 }}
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

                  <div className="rounded-[1.5rem] border-2 border-iste-ink bg-white p-5">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-orange">
                      EXPECTED SKILLS
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {domain.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -3, rotate: -1.5, scale: 1.04 }}
                          className="rounded-full border-2 border-iste-ink px-3.5 py-1.5 text-xs font-bold text-iste-ink shadow-hard-sm"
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
  const stageRef = useRef(null);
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
    }, 120);
  };

  return (
    <main>
      {/* ─── HERO ─── */}
      <section
        ref={stageRef}
        className="relative isolate overflow-hidden bg-iste-lavender px-6 pb-16 pt-32 dot-grid sm:px-10 md:pt-40"
      >
        <DraggableSticker
          constraintsRef={stageRef}
          className="right-[6%] top-[13%] hidden xl:block"
          rotate={10}
          delay={0.4}
        >
          <StickerGear className="h-auto w-28" />
        </DraggableSticker>
        <DraggableSticker
          constraintsRef={stageRef}
          className="left-[3%] top-[16%] hidden 2xl:block"
          rotate={-10}
          delay={0.55}
        >
          <StickerSmiley className="h-auto w-24" />
        </DraggableSticker>

        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-9">
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-iste-indigo">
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
              Every flagship event, publication, sponsor pitch, and web portal is powered by seven
              specialized domains working in sync.
            </p>
          </div>
          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <GearSeal size={170} />
          </div>
        </div>

        {/* Quiz Widget */}
        <div className="mx-auto mt-12 max-w-7xl">
          <DomainMatcher onJumpToDomain={jumpToDomain} />
        </div>
      </section>

      {/* ─── GENEROUSLY SPACED 7 DOMAIN CARDS ─── */}
      <section
        aria-label="All seven TCET-ISTE domains"
        className="border-y-2 border-iste-ink bg-iste-canvas px-6 py-16 dot-grid sm:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-orange">
                TAP ANY DOMAIN TO EXPAND
              </p>
              <h2 className="display-md mt-1 text-iste-ink">
                Domain Blueprints &amp; Leads
              </h2>
            </div>
            <span className="rounded-full border-2 border-iste-ink bg-white px-4 py-1.5 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
              7 Active Domains · 2026–27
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
      <section className="bg-iste-lavender px-6 py-16 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
              MEET THE LEADS
            </p>
            <h2 className="display-md mt-1 text-iste-ink">
              See the Faculty, Core Slides, Heads &amp; Joints.
            </h2>
          </div>
          <MagneticButton to="/team" variant="indigo" size="lg">
            Meet the Committee <ArrowUpRight size={20} />
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}