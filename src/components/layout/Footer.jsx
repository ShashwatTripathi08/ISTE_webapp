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
  if (d === 0) return '-22%';
  if (d === 1) return '-9%';
  if (d === 2) return '-3%';
  return '0%';
};

function FooterLink({ to, children }) {
  const bind = useCursorBind('click');
  return (
    <Link
      to={to}
      {...bind}
      className="group inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-white"
    >
      <motion.span
        whileHover={{ x: 8 }}
        transition={{ type: 'spring', stiffness: 400, damping: 16 }}
        className="inline-flex items-center gap-2"
      >
        {children}
        <ArrowUpRight size={18} className="opacity-0 transition-opacity group-hover:opacity-100" />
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
      whileHover={{ x: -1, y: -1, boxShadow: '6px 6px 0px #0B1248' }}
      whileTap={{ x: 3, y: 3, boxShadow: '2px 2px 0px #0B1248' }}
      style={{ boxShadow: '4px 4px 0px #0B1248', color: '#0B1248' }}
      className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-white px-4 py-2 font-mono text-xs font-bold text-iste-ink sm:text-sm"
    >
      {Icon && <Icon size={15} className="shrink-0 text-iste-orange" />}
      <span>{children}</span>
      <ArrowUpRight size={15} className="shrink-0" />
    </motion.a>
  );
}

export default function Footer() {
  const [active, setActive] = useState(null);
  const releaseTimer = useRef(0);
  const keysBind = useCursorBind('click', 'PLAY ♪');

  const press = (i) => {
    window.clearTimeout(releaseTimer.current);
    setActive(i);
  };
  const releaseSoon = () => {
    window.clearTimeout(releaseTimer.current);
    releaseTimer.current = window.setTimeout(() => setActive(null), 450);
  };

  const backToTop = () => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t-2 border-iste-ink bg-iste-indigo text-white dot-grid-light">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Pitch + visible social/college links */}
          <div className="md:col-span-5">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs font-bold tracking-[0.25em] text-iste-yellow">
              <SparkIcon size={14} color={palette.yellow} /> {chapter.short} · {chapter.term}
            </p>
            <h2 className="display-md max-w-md text-white">
              Let’s build something <span className="serif-italic text-iste-yellow">loud.</span>
            </h2>
            <p className="mt-4 max-w-sm text-white/85">{chapter.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ExternalChip href={chapter.instagramUrl} icon={Instagram}>
                Instagram · {chapter.instagram}
              </ExternalChip>
              <ExternalChip href={`mailto:${chapter.email}`} icon={Mail}>
                {chapter.email}
              </ExternalChip>
              <ExternalChip href="https://www.tcetmumbai.in/" icon={Globe}>
                TCET Website
              </ExternalChip>
            </div>
          </div>

          {/* Quick links */}
          <nav className="md:col-span-3" aria-label="Footer">
            <p className="mb-4 font-mono text-xs font-bold tracking-[0.25em] text-iste-yellow">PAGES</p>
            <ul className="flex flex-col gap-2">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <FooterLink to={l.to}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Address + CTA */}
          <div className="md:col-span-4">
            <p className="mb-4 font-mono text-xs font-bold tracking-[0.25em] text-iste-yellow">FIND US</p>
            <address className="rounded-[1.5rem] border-2 border-iste-ink bg-white p-5 not-italic text-iste-ink shadow-hard">
              <p className="font-display text-lg font-bold leading-snug">{chapter.college}</p>
              <p className="mt-1 text-sm text-iste-body">{chapter.address}</p>
            </address>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton to="/portal" variant="yellow" size="md">
                Join ₹{chapter.feeINR} <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton onClick={backToTop} variant="white" size="sm" cursor="click" cursorLabel="UP ↑">
                Back to top ↑
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Piano-key watermark */}
      <div
        className="mt-10 select-none overflow-x-clip px-2 pt-14 text-center md:mt-14"
        onPointerLeave={releaseSoon}
        {...keysBind}
        onPointerEnter={(e) => {
          keysBind.onPointerEnter(e);
          window.clearTimeout(releaseTimer.current);
        }}
        aria-label="TCET × ISTE"
        role="img"
      >
        <div
          className="flex justify-center whitespace-nowrap font-display font-extrabold leading-[0.8]"
          style={{ fontSize: 'clamp(3rem, 15.2vw, 17rem)', letterSpacing: '-0.05em' }}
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
                color: active === i ? '#FFFFFF' : ch === '×' ? palette.orange : palette.yellow,
                rotate: active === i ? (i % 2 === 0 ? -4 : 4) : 0,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 13, mass: 0.6 }}
              className="inline-block pb-[0.06em]"
              style={{ textShadow: '0.035em 0.035em 0 #0B1248' }}
            >
              {ch}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="border-t-2 border-iste-ink bg-iste-ink px-5 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold text-iste-canvas/80">
          <span>© {chapter.term} {chapter.name}</span>
          <span>{chapter.location} · {chapter.society}</span>
        </div>
      </div>
    </footer>
  );
}