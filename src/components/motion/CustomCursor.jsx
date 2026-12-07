import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';
import { palette } from '../../data/isteData';

const FINE_POINTER = '(hover: hover) and (pointer: fine)';

/**
 * Spring-interpolated morphing cursor.
 * - Auto-disabled on touch / iPad (no fine pointer).
 * - Reads CursorContext: default dot → DRAG ⇄ / EXPLORE ↗ / CLICK! / OPEN pills.
 * Mount ONCE inside <CursorProvider>, e.g. in App.jsx.
 */
export default function CustomCursor() {
  const { active } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const seen = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 650, damping: 40, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 650, damping: 40, mass: 0.35 });

  // Only enable on devices with a real hover-capable fine pointer.
  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER);
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (!seen.current) {
        seen.current = true;
        sx.jump(e.clientX);
        sy.jump(e.clientY);
      }
      setVisible(true);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    root.addEventListener('mouseleave', onLeave);

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, x, y, sx, sy]);

  if (!enabled) return null;

  const hasLabel = Boolean(active.label);
  const width = hasLabel ? active.label.length * 7.6 + 32 : 18;
  const height = hasLabel ? 36 : 18;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ x: sx, y: sy }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={false}
          animate={{
            width,
            height,
            backgroundColor: active.bg,
            color: active.color,
            scale: pressed ? 0.82 : 1,
            opacity: visible ? 1 : 0,
            boxShadow: hasLabel ? `3px 3px 0px ${palette.ink}` : `0px 0px 0px ${palette.ink}`,
          }}
          transition={{ type: 'spring', stiffness: 520, damping: 30, mass: 0.6 }}
          className="flex items-center justify-center overflow-hidden rounded-full border-2 border-iste-ink"
        >
          <AnimatePresence mode="wait" initial={false}>
            {hasLabel && (
              <motion.span
                key={active.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.14 }}
                className="whitespace-nowrap font-mono text-[11px] font-bold tracking-wider"
              >
                {active.label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}