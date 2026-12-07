import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SparkIcon } from '../graphics/BrandVectors';
import { palette } from '../../data/isteData';

const EASE = [0.76, 0, 0.24, 1];
const EXIT_DUR = 0.27; // curtain rises & covers the old page
const ENTER_DUR = 0.28; // curtain lifts & reveals the new page

/** Pretty label for the giant word on the curtain. */
export const labelForPath = (pathname) => {
  const seg = pathname.split('/').filter(Boolean)[0];
  return (seg ? seg : 'home').toUpperCase();
};

/** One curved layer (130dvh tall so the curved edges sit off-screen). */
function Layer({ color, children, delayEnter, delayExit, z }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 w-full"
      style={{ top: '-15dvh', height: '130dvh', zIndex: z }}
      initial={{ y: '0%' }}
      animate={{ y: '-100%', transition: { duration: ENTER_DUR, ease: EASE, delay: delayEnter } }}
      exit={{ y: ['100%', '0%'], transition: { duration: EXIT_DUR, ease: EASE, delay: delayExit } }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 9 Q50 -1 100 9 L100 91 Q50 101 0 91 Z" fill={color} stroke={palette.ink} strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {children}
    </motion.div>
  );
}

/**
 * Wrap each route's page:
 *   <PageTransition label="EVENTS"> …page… </PageTransition>
 * Render routes inside <AnimatePresence mode="wait"> keyed by pathname.
 * Total wipe ≈ 0.55s. Scrolls to top (Lenis-aware) on mount.
 */
export default function PageTransition({ label = 'TCET-ISTE', children }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const lenis = window.__lenis;
    if (lenis && typeof lenis.scrollTo === 'function') lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, []);

  if (reduce) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
        {children}
      </motion.div>
    );
  }

  return (
    <>
      {/* Exit: orange leads, indigo follows · Enter: indigo leads, orange follows */}
      <Layer color={palette.orange} z={9000} delayEnter={0.05} delayExit={0} />
      <Layer color={palette.indigo} z={9001} delayEnter={0} delayExit={0.06}>
        <div className="absolute inset-0 grid place-items-center overflow-hidden">
          <div className="flex flex-col items-center gap-3 px-4 text-center">
            <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-[0.3em] text-iste-yellow md:text-sm">
              <SparkIcon size={16} color={palette.yellow} />
              TCET-ISTE · 2026–27
              <SparkIcon size={16} color={palette.yellow} />
            </div>
            <div
              className="font-display font-extrabold leading-[0.85] text-iste-canvas"
              style={{ fontSize: 'clamp(3.5rem, 16vw, 13rem)', letterSpacing: '-0.05em' }}
            >
              {label}
            </div>
          </div>
        </div>
      </Layer>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.2, duration: 0.4 } }}
      >
        {children}
      </motion.div>
    </>
  );
}