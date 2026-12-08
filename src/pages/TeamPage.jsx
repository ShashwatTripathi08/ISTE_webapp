import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Phone, Search, Users, X } from 'lucide-react';
import {
  chapter,
  committee,
  getDomainById,
  hierarchy,
  palette,
  teamTabs,
} from '../data/isteData';
import {
  ArrowUpRight,
  SparkIcon,
  StarBurst,
  StickerMembers,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';
import DraggableSticker from '../components/motion/DraggableSticker';
import { useCursorBind } from '../context/CursorContext';

const TIER_LABELS = {
  faculty: 'FACULTY',
  core: 'ISTE CORE',
  head: 'HEAD',
  joint: 'JOINT',
};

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

/* Custom rich geometric SVG avatar card portrait per member */
function GeometricPortrait({ initials, shape, accent }) {
  return (
    <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-iste-ink bg-iste-canvas">
      {/* Subtle geometric backdrop per shape */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 100"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        {shape === 'circle' && (
          <>
            <circle cx="100" cy="50" r="36" fill="none" stroke="#0B1248" strokeWidth="2" />
            <circle cx="100" cy="50" r="56" fill="none" stroke="#0B1248" strokeWidth="2" strokeDasharray="5 5" />
          </>
        )}
        {shape === 'squircle' && (
          <path d="M0 20 H200 M0 50 H200 M0 80 H200 M50 0 V100 M150 0 V100" stroke="#0B1248" strokeWidth="1.5" />
        )}
        {shape === 'diamond' && (
          <path d="M-20 100 L80 0 M40 100 L140 0 M100 100 L200 0 M160 100 L240 20" stroke="#0B1248" strokeWidth="2" />
        )}
        {shape === 'blob' && (
          <>
            <circle cx="30" cy="25" r="14" fill={accent} />
            <circle cx="170" cy="75" r="18" fill={accent} />
          </>
        )}
      </svg>

      {/* Monogram Emblem */}
      <div
        className={`relative z-10 grid h-16 w-16 place-items-center border-2 border-iste-ink shadow-hard-sm ${
          shape === 'circle'
            ? 'rounded-full'
            : shape === 'diamond'
            ? 'rotate-45 rounded-xl'
            : shape === 'blob'
            ? 'rounded-[38%_62%_55%_45%/45%_42%_58%_55%]'
            : 'rounded-2xl'
        }`}
        style={{ background: accent }}
      >
        <span
          className={`font-display text-2xl font-extrabold tracking-tight text-iste-ink ${
            shape === 'diamond' ? '-rotate-45' : ''
          }`}
        >
          {initials}
        </span>
      </div>
    </div>
  );
}

/* ═════════════ HIERARCHY SVG TREE INFOGRAPHIC ═════════════ */
function HierarchyTree({ activeTier, onSelectTier }) {
  const bind = useCursorBind('click');

  return (
    <div className="rounded-[2.25rem] border-2 border-iste-ink bg-white p-6 shadow-hard-lg sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
          CHAPTER ARCHITECTURE · TAP ANY TIER TO FILTER
        </p>
        <span className="rounded-full border border-iste-ink bg-iste-yellow px-3 py-0.5 font-mono text-[11px] font-bold text-iste-ink">
          20 LEADS + 20+ WORKING COMMITTEE
        </span>
      </div>

      {/* Animated SVG Connector Line (Desktop) */}
      <div className="relative mt-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 36"
          className="hidden h-9 w-full md:block"
          preserveAspectRatio="none"
        >
          <line
            x1="100"
            y1="18"
            x2="900"
            y2="18"
            stroke="#0B1248"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          {[100, 300, 500, 700, 900].map((cx, idx) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy="18"
                r="7"
                fill={idx === 1 ? palette.orange : palette.yellow}
                stroke="#0B1248"
                strokeWidth="2.5"
              />
            </g>
          ))}
        </svg>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-5">
          {hierarchy.map((node, i) => {
            const selected = activeTier === node.id;
            return (
              <motion.button
                key={node.id}
                type="button"
                {...bind}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectTier(node.id)}
                className={`flex flex-col justify-between rounded-2xl border-2 border-iste-ink p-4 text-left shadow-hard-sm transition-colors ${
                  selected
                    ? 'bg-iste-ink text-iste-canvas'
                    : 'bg-iste-canvas text-iste-ink hover:bg-iste-yellow'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold opacity-75">TIER 0{i + 1}</span>
                  <span
                    className={`rounded-full border border-iste-ink px-2 py-0.5 font-mono text-xs font-bold ${
                      selected ? 'bg-iste-orange text-iste-ink' : 'bg-white text-iste-ink'
                    }`}
                  >
                    {node.count}
                  </span>
                </div>
                <p className="mt-3 font-display text-base font-extrabold leading-tight">
                  {node.label}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═════════════ MAIN TEAM PAGE ═════════════ */
export default function TeamPage() {
  const stageRef = useRef(null);
  const gridRef = useRef(null);
  const [tier, setTier] = useState('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const tabBind = useCursorBind('click');

  const visibleMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return committee.filter((m) => {
      if (tier !== 'all' && m.tier !== tier) return false;
      if (!q) return true;
      const dom = m.domainId ? getDomainById(m.domainId)?.name.toLowerCase() || '' : '';
      return (
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        dom.includes(q)
      );
    });
  }, [tier, query]);

  const selectTierAndScroll = (nextTier) => {
    setTier(nextTier);
    if (gridRef.current) {
      const y = gridRef.current.getBoundingClientRect().top + window.scrollY - 110;
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.8 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleCopy = (id, phone) => {
    navigator.clipboard?.writeText(phone);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(''), 1800);
  };

  return (
    <main>
      {/* ─── HERO ─── */}
      <section
        ref={stageRef}
        className="relative isolate overflow-hidden bg-iste-mint/35 px-5 pb-16 pt-32 dot-grid md:px-8 md:pt-40"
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
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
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
                Five faculty mentors, three Core leads, six Heads, six Joints, and a 20+ strong
                Working Committee building TCET-ISTE.
              </p>
            </div>

            <div className="hidden md:block lg:hidden">
              <StarBurst size={115} fill={palette.yellow}>
                <div className="text-center">
                  <p className="font-display text-2xl font-extrabold leading-none text-iste-ink">
                    20+
                  </p>
                  <p className="font-mono text-[9px] font-bold text-iste-ink">BUILDERS</p>
                </div>
              </StarBurst>
            </div>
          </div>

          <div className="mt-10">
            <HierarchyTree activeTier={tier} onSelectTier={selectTierAndScroll} />
          </div>
        </div>
      </section>

      {/* ─── ROSTER GRID ─── */}
      <section
        ref={gridRef}
        className="border-t-2 border-iste-ink bg-iste-canvas px-5 py-16 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          {/* Controls: Sliding Tabs + Instant Search */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 rounded-full border-2 border-iste-ink bg-white p-1.5 shadow-hard-sm">
              {teamTabs.map((tab) => {
                const active = tier === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    {...tabBind}
                    onClick={() => setTier(tab.id)}
                    className="relative rounded-full px-4 py-1.5 font-mono text-xs font-bold"
                  >
                    {active && (
                      <motion.span
                        layoutId="teamTabPill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-iste-ink"
                      />
                    )}
                    <span className={`relative z-10 ${active ? 'text-iste-canvas' : 'text-iste-ink'}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-iste-body"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, role, domain..."
                  aria-label="Search committee members"
                  className="w-60 rounded-full border-2 border-iste-ink bg-white py-2 pl-9 pr-8 text-xs font-bold text-iste-ink shadow-hard-sm focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-iste-ink"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-yellow px-4 py-2 font-mono text-xs font-bold text-iste-ink">
                <Users size={14} /> {visibleMembers.length}
              </div>
            </div>
          </div>

          {/* 3D Collectible Trading Cards */}
          {visibleMembers.length === 0 ? (
            <div className="rounded-[2rem] border-2 border-iste-ink bg-white p-12 text-center shadow-hard">
              <p className="font-display text-2xl font-extrabold text-iste-ink">
                No committee members match “{query}”.
              </p>
              <div className="mt-5">
                <MagneticButton
                  onClick={() => {
                    setQuery('');
                    setTier('all');
                  }}
                  variant="orange"
                  size="sm"
                >
                  Reset Filters
                </MagneticButton>
              </div>
            </div>
          ) : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {visibleMembers.map((person) => {
                  const serial = committee.findIndex((c) => c.id === person.id) + 1;
                  const domainObj = person.domainId ? getDomainById(person.domainId) : null;
                  return (
                    <motion.div
                      key={person.id}
                      layout
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    >
                      <TiltCard maxTilt={9} scale={1.03} cursor="explore" cursorLabel="TILT" className="h-full">
                        <article className="flex h-full flex-col overflow-hidden rounded-[2rem] border-2 border-iste-ink bg-white shadow-hard">
                          {/* Top color stripe */}
                          <div
                            className="flex items-center justify-between border-b-2 border-iste-ink px-4 py-2.5"
                            style={{ background: person.accent }}
                          >
                            <span className="rounded-full border border-iste-ink bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-iste-ink">
                              {TIER_LABELS[person.tier]}
                            </span>
                            <span className="flex items-center gap-1 font-mono text-[11px] font-extrabold text-iste-ink">
                              #{String(serial).padStart(2, '0')}
                              <SparkIcon size={12} color="#0B1248" />
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col p-5">
                            <GeometricPortrait
                              initials={person.initials}
                              shape={person.shape}
                              accent={person.accent}
                            />

                            <h2 className="mt-4 font-display text-xl font-extrabold leading-tight text-iste-ink">
                              {person.name}
                            </h2>
                            <p className="mt-1 text-sm font-semibold text-iste-body">
                              {person.role}
                            </p>

                            {domainObj && (
                              <Link
                                to="/domains"
                                className="mt-3 inline-flex w-fit items-center gap-1 rounded-full border border-iste-ink px-3 py-0.5 font-mono text-[10px] font-bold text-iste-ink transition-transform hover:-translate-y-0.5"
                                style={{ background: domainObj.tint }}
                              >
                                {domainObj.short} Domain <ArrowUpRight size={10} />
                              </Link>
                            )}

                            {person.phone && (
                              <div className="mt-auto flex items-center gap-2 pt-5">
                                <a
                                  href={`tel:${person.phone}`}
                                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-iste-ink bg-iste-canvas px-3 py-1.5 font-mono text-xs font-bold text-iste-ink hover:bg-iste-yellow"
                                >
                                  <Phone size={13} /> {person.phone}
                                </a>
                                <button
                                  type="button"
                                  aria-label={`Copy ${person.name}'s phone`}
                                  onClick={() => handleCopy(person.id, person.phone)}
                                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-iste-ink bg-white hover:bg-iste-mint"
                                >
                                  {copiedId === person.id ? (
                                    <Check size={14} />
                                  ) : (
                                    <Copy size={14} />
                                  )}
                                </button>
                              </div>
                            )}
                          </div>
                        </article>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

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