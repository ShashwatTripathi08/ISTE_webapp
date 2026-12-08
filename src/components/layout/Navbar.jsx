import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { chapter, navLinks, palette } from '../../data/isteData';
import { ArrowUpRight, SparkIcon, TCETISTEMonogram } from '../graphics/BrandVectors';
import MagneticButton from '../motion/MagneticButton';
import { useCursorBind } from '../../context/CursorContext';

const DRAWER_ROWS = [
  { bg: palette.indigo, fg: '#FFFFFF' },
  { bg: palette.yellow, fg: palette.ink },
  { bg: palette.mint, fg: palette.ink },
  { bg: palette.orange, fg: palette.ink },
  { bg: palette.pink, fg: palette.ink },
  { bg: palette.cyan, fg: palette.ink },
];

const isActivePath = (pathname, to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

/* ───────── Desktop tab with shared-layout sliding pill ───────── */
function NavTab({ to, label, active, hovered, onHover }) {
  const bind = useCursorBind('click');
  return (
    <li>
      <Link
        to={to}
        {...bind}
        onPointerEnter={(e) => {
          bind.onPointerEnter(e);
          onHover(to);
        }}
        onFocus={() => onHover(to)}
        aria-current={active ? 'page' : undefined}
        className="relative block rounded-full px-4 py-2 font-sans text-sm font-bold"
      >
        {hovered === to && !active && (
          <motion.span
            layoutId="hoverNavPill"
            className="absolute inset-0 rounded-full bg-iste-lavender"
            transition={{ type: 'spring', stiffness: 500, damping: 34 }}
          />
        )}
        {active && (
          <motion.span
            layoutId="activeNavPill"
            className="absolute inset-0 rounded-full border-2 border-iste-ink bg-iste-ink"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          />
        )}
        <motion.span
          whileHover={{ y: -2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className={`relative z-10 inline-block transition-colors ${active ? 'text-iste-canvas' : 'text-iste-ink'}`}
        >
          {label}
        </motion.span>
      </Link>
    </li>
  );
}

/* ───────── Mobile / iPad full-screen drawer ───────── */
function Drawer({ open, pathname, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[7990] lg:hidden"
          initial={{ clipPath: 'circle(0% at 90% 6%)' }}
          animate={{ clipPath: 'circle(150% at 90% 6%)' }}
          exit={{ clipPath: 'circle(0% at 90% 6%)' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <nav className="flex h-full flex-col bg-iste-ink pt-[5.5rem] sm:pt-24">
            <ul className="flex min-h-0 flex-1 flex-col">
              {navLinks.map((link, i) => {
                const row = DRAWER_ROWS[i % DRAWER_ROWS.length];
                const active = isActivePath(pathname, link.to);
                return (
                  <motion.li
                    key={link.to}
                    className="min-h-0 flex-1 border-t-2 border-iste-ink"
                    style={{ background: row.bg, color: row.fg }}
                    initial={{ x: -80, opacity: 0 }}
                    animate={{
                      x: 0,
                      opacity: 1,
                      transition: { delay: 0.25 + i * 0.06, type: 'spring', stiffness: 260, damping: 20 },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  >
                    <Link to={link.to} onClick={onClose} className="block h-full px-6">
                      <motion.span
                        whileHover={{ x: 14 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                        className="flex h-full items-center justify-between gap-4"
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-sm font-bold opacity-70">0{i + 1}</span>
                          <span
                            className="font-display font-extrabold uppercase leading-none"
                            style={{ fontSize: 'clamp(2.2rem, 11vw, 4.8rem)', letterSpacing: '-0.04em' }}
                          >
                            {link.label}
                          </span>
                        </span>
                        {active ? <SparkIcon size={28} color={row.fg} /> : <ArrowUpRight size={30} />}
                      </motion.span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-iste-canvas/20 px-6 py-4 font-mono text-xs font-bold text-iste-canvas">
              <a href={`mailto:${chapter.email}`}>{chapter.email}</a>
              <a href={chapter.instagramUrl} target="_blank" rel="noopener noreferrer">
                {chapter.instagram}
              </a>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────── The floating Menu Pill ───────── */
export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const logoBind = useCursorBind('click', 'HOME');
  const menuBind = useCursorBind('click', 'MENU');

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll (Lenis + native) while the drawer is open; ESC closes it.
  useEffect(() => {
    if (!open) return undefined;
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <Drawer open={open} pathname={pathname} onClose={() => setOpen(false)} />

      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-[8000] flex justify-center px-3"
        style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
      >
        <motion.nav
          aria-label="Primary"
          initial={{ y: -90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.5 }}
          className="pointer-events-auto flex items-center gap-1 rounded-full border-2 border-iste-ink bg-white/85 p-1.5 shadow-hard backdrop-blur-md sm:gap-2"
        >
          {/* Monogram */}
          <Link to="/" aria-label="TCET-ISTE home" {...logoBind} className="block">
            <motion.div
              whileHover={{ rotate: [0, -12, 10, -6, 0], scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <TCETISTEMonogram size={40} />
            </motion.div>
          </Link>

          {/* Wordmark (below lg, where tabs are hidden) */}
          <span className="px-1 font-display text-lg font-extrabold tracking-tight lg:hidden">
            TCET<span className="text-iste-orange">·</span>ISTE
          </span>

          {/* Desktop tabs */}
          <ul className="hidden items-center gap-0.5 lg:flex" onPointerLeave={() => setHovered(null)}>
            {navLinks.map((link) => (
              <NavTab
                key={link.to}
                to={link.to}
                label={link.label}
                active={isActivePath(pathname, link.to)}
                hovered={hovered}
                onHover={setHovered}
              />
            ))}
          </ul>

          {/* Magnetic CTA */}
          <div className="hidden sm:block">
            <MagneticButton to="/portal" variant="orange" size="sm" shadow={false} cursor="click">
              JOIN ₹{chapter.feeINR}
            </MagneticButton>
          </div>

          {/* Hamburger (below lg) */}
          <motion.button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            whileTap={{ scale: 0.88, rotate: -8 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-iste-ink bg-iste-yellow lg:hidden"
            {...menuBind}
          >
            <span className="relative block h-4 w-5">
              <motion.span
                className="absolute left-0 top-0 block h-[3px] w-5 rounded bg-iste-ink"
                animate={open ? { y: 6.5, rotate: 45 } : { y: 0, rotate: 0 }}
              />
              <motion.span
                className="absolute left-0 top-[6.5px] block h-[3px] w-5 rounded bg-iste-ink"
                animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.2 : 1 }}
              />
              <motion.span
                className="absolute bottom-0 left-0 block h-[3px] w-5 rounded bg-iste-ink"
                animate={open ? { y: -6.5, rotate: -45 } : { y: 0, rotate: 0 }}
              />
            </span>
          </motion.button>
        </motion.nav>
      </header>
    </>
  );
}