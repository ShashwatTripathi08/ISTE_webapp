import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Instagram, Mail } from 'lucide-react';
import { chapter, navLinks, palette } from '../../data/isteData';
import { ArrowUpRight, SparkIcon } from '../graphics/BrandVectors';
import MagneticButton from '../motion/MagneticButton';
import { useCursorBind } from '../../context/CursorContext';

const LETTERS = ['T', 'C', 'E', 'T', '\u00A0', '×', '\u00A0', 'I', 'S', 'T', 'E'];

const lift = (index, active) => {
  if (active === null) return '0%';
  const d = Math.abs(index - active);
  if (d === 0) return '-18%';
  if (d === 1) return '-8%';
  if (d === 2) return '-3%';
  return '0%';
};

function FooterLink({ to, children }) {
  const bind = useCursorBind('click');
  return (
    <Link
      to={to}
      {...bind}
      className="group inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-white transition-colors hover:text-iste-yellow"
    >
      <motion.span
        whileHover={{ x: 6 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        className="inline-flex items-center gap-2"
      >
        {children}
        <ArrowUpRight size={16} className="opacity-0 transition-opacity group-hover:opacity-100" />
      </motion.span>
    </Link>
  );
}

function ExternalChip({ href, icon: Icon, children }) {
  const bind = useCursorBind('open');
  const external = /^https?:/i.test(href);
  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...bind}
      whileHover={{ x: -1, y: -1, boxShadow: '4px 4px 0px #F26522' }}
      whileTap={{ x: 2, y: 2, boxShadow: '1px 1px 0px #F26522' }}
      style={{ color: '#0B1248', boxShadow: '2px 2px 0px #F26522' }}
      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-4 py-2 font-mono text-xs font-bold text-iste-ink"
    >
      {Icon && <Icon size={14} className="shrink-0 text-iste-orange" />}
      <span>{children}</span>
      <ArrowUpRight size={14} className="shrink-0" />
    </motion.a>
  );
}

export default function Footer() {
  const [active, setActive] = useState(null);
  const releaseTimer = useRef(0);

  const press = (i) => {
    window.clearTimeout(releaseTimer.current);
    setActive(i);
  };
  const releaseSoon = () => {
    window.clearTimeout(releaseTimer.current);
    releaseTimer.current = window.setTimeout(() => setActive(null), 420);
  };

  const backToTop = () => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t-[1.5px] border-iste-ink bg-iste-ink text-white dot-grid-light">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-[0.22em] text-iste-yellow">
              <SparkIcon size={13} color={palette.yellow} /> {chapter.short} · {chapter.term}
            </p>
            <h2 className="display-md max-w-md text-white">
              Let’s build something <span className="serif-italic text-iste-orange">loud.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              {chapter.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <ExternalChip href={chapter.instagramUrl} icon={Instagram}>
                Instagram · {chapter.instagram}
              </ExternalChip>
              <ExternalChip href={`mailto:${chapter.email}`} icon={Mail}>
                {chapter.email}
              </ExternalChip>
              <ExternalChip href={chapter.collegeUrl} icon={Globe}>
                TCET Website
              </ExternalChip>
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="mb-4 font-mono text-xs font-bold tracking-[0.22em] text-iste-yellow">
              PAGES
            </p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <FooterLink to={l.to}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="mb-4 font-mono text-xs font-bold tracking-[0.22em] text-iste-yellow">
              FIND US
            </p>
            <address className="rounded-2xl border-[1.5px] border-white/25 bg-white/8 p-5 not-italic">
              <p className="font-display text-lg font-bold leading-snug text-white">
                {chapter.college}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">{chapter.address}</p>
            </address>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <MagneticButton to="/portal" variant="yellow" size="sm">
                Member Portal <ArrowUpRight size={15} />
              </MagneticButton>
              <MagneticButton onClick={backToTop} variant="white" size="sm" cursor="click" cursorLabel="UP ↑">
                Back to top ↑
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Tactile TCET × ISTE watermark (NO "PLAY" label!) */}
      <div
        className="mt-10 select-none overflow-x-clip px-2 pt-12 text-center md:mt-14"
        onPointerLeave={releaseSoon}
        aria-label="TCET × ISTE"
        role="img"
      >
        <div
          className="flex justify-center whitespace-nowrap font-display font-extrabold leading-[0.82]"
          style={{ fontSize: 'clamp(3rem, 15vw, 16.5rem)', letterSpacing: '-0.05em' }}
          aria-hidden="true"
        >
          {LETTERS.map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              onPointerEnter={() => press(i)}
              onPointerDown={() => press(i)}
              onPointerUp={releaseSoon}
              animate={{
                y: lift(i, active),
                color:
                  active === i
                    ? palette.yellow
                    : ch === '×'
                    ? palette.orange
                    : 'rgba(255,253,248,0.22)',
              }}
              transition={{ type: 'spring', stiffness: 390, damping: 16, mass: 0.6 }}
              className="inline-block pb-[0.06em]"
            >
              {ch}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15 bg-[#070C30] px-5 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 font-mono text-xs text-white/75">
          <span>© {chapter.term} {chapter.name}</span>
          <span className="font-bold text-iste-yellow">{chapter.builderCredit}</span>
          <span>{chapter.location}</span>
        </div>
      </div>
    </footer>
  );
}