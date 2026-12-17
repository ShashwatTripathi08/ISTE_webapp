import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { chapter, navLinks, palette } from '../../data/isteData';
import { ArrowUpRight, ISTELogo, SparkIcon, TCETLogo } from '../graphics/BrandVectors';
import { useCursorBind } from '../../context/CursorContext';

const DRAWER_ROWS = [
  { bg: '#0B1538', fg: '#FFFFFF' },
  { bg: '#132252', fg: '#FFFFFF' },
  { bg: '#1D4ED8', fg: '#FFFFFF' },
  { bg: '#0F766E', fg: '#FFFFFF' },
  { bg: '#EA580C', fg: '#FFFFFF' },
  { bg: '#F8FAFC', fg: '#0B1538' },
];

const isActivePath = (pathname, to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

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
        className="relative block rounded-full px-4 py-2 font-sans text-sm font-semibold"
      >
        {hovered === to && !active && (
          <motion.span
            layoutId="hoverNavPill"
            className="absolute inset-0 rounded-full bg-slate-100"
            transition={{ type: 'spring', stiffness: 480, damping: 34 }}
          />
        )}
        {active && (
          <motion.span
            layoutId="activeNavPill"
            className="absolute inset-0 rounded-full bg-iste-ink"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          />
        )}
        <span className={`relative z-10 inline-block transition-colors ${active ? 'text-white' : 'text-iste-ink'}`}>
          {label}
        </span>
      </Link>
    </li>
  );
}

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
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <nav className="flex h-full flex-col bg-iste-ink pt-[5.5rem] sm:pt-24">
            <ul className="flex min-h-0 flex-1 flex-col">
              {navLinks.map((link, i) => {
                const row = DRAWER_ROWS[i % DRAWER_ROWS.length];
                const active = isActivePath(pathname, link.to);
                return (
                  <motion.li
                    key={link.to}
                    className="min-h-0 flex-1 border-t border-white/10"
                    style={{ background: row.bg, color: row.fg }}
                    initial={{ x: -60, opacity: 0 }}
                    animate={{
                      x: 0,
                      opacity: 1,
                      transition: { delay: 0.2 + i * 0.05, type: 'spring', stiffness: 260, damping: 22 },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.14 } }}
                  >
                    <Link to={link.to} onClick={onClose} className="block h-full px-6">
                      <span className="flex h-full items-center justify-between gap-4">
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-xs font-bold opacity-65">0{i + 1}</span>
                          <span
                            className="font-display font-extrabold uppercase leading-none"
                            style={{ fontSize: 'clamp(2rem, 10vw, 4.2rem)', letterSpacing: '-0.03em' }}
                          >
                            {link.label}
                          </span>
                        </span>
                        {active ? <SparkIcon size={24} color={palette.orange} /> : <ArrowUpRight size={26} />}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-iste-ink px-6 py-4 font-mono text-xs font-bold text-white/80">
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

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const isteBind = useCursorBind('click', 'HOME');
  const tcetBind = useCursorBind('open', 'TCET');
  const menuBind = useCursorBind('click', 'MENU');

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
        className="pointer-events-none fixed inset-x-0 top-0 z-[8000] flex justify-center px-3 sm:px-6"
        style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
      >
        <motion.nav
          aria-label="Primary"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.35 }}
          className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-2 rounded-full border border-iste-ink/12 bg-white/90 px-2.5 py-1.5 shadow-hard backdrop-blur-md sm:px-3"
        >
          {/* LEFT: Official TCET-ISTE Logo */}
          <Link to="/" aria-label="TCET-ISTE home" {...isteBind} className="flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <ISTELogo height={40} />
            </motion.div>
          </Link>

          {/* CENTER: Desktop Navigation Pill Tabs */}
          <ul className="hidden items-center gap-1 lg:flex" onPointerLeave={() => setHovered(null)}>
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

          {/* RIGHT: Official TCET Logo + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={chapter.collegeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Thakur College of Engineering & Technology website"
              {...tcetBind}
              className="flex items-center"
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <TCETLogo height={40} />
              </motion.div>
            </a>

            <motion.button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              whileTap={{ scale: 0.9 }}
              className="grid h-10 w-10 place-items-center rounded-full border border-iste-ink/15 bg-iste-ink text-white lg:hidden"
              {...menuBind}
            >
              <span className="relative block h-3.5 w-4.5">
                <motion.span
                  className="absolute left-0 top-0 block h-[2px] w-full rounded bg-white"
                  animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                />
                <motion.span
                  className="absolute left-0 top-[6px] block h-[2px] w-full rounded bg-white"
                  animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.2 : 1 }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 block h-[2px] w-full rounded bg-white"
                  animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                />
              </span>
            </motion.button>
          </div>
        </motion.nav>
      </header>
    </>
  );
}