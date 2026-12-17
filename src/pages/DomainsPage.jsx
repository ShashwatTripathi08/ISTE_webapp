import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Phone, Plus, Sparkles } from 'lucide-react';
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

/* ═════════════ SPACED KINETIC DOMAIN CARD ═════════════ */
function DomainAccordionCard({ domain, index, isOpen, onToggle }) {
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
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-[1.5px] border-iste-ink font-mono text-base font-extrabold shadow-hard-sm"
              style={{
                background: activeBg ? palette.paper : domain.accent,
                color: activeBg ? palette.ink : domain.onAccent,
              }}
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
                    <span className="opacity-65">
                      · {c.role.includes('Joint') ? 'Joint' : 'Head'}
                    </span>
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

  return (
    <main>
      {/* ─── HERO ─── */}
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