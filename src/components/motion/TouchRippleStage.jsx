import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const BURST_COLORS = ['#F26522', '#2E4BFF', '#F5A623', '#0FA981', '#E04365'];

export default function TouchRippleStage() {
  const [bursts, setBursts] = useState([]);
  const idRef = useRef(0);
  const timersRef = useRef([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const onPointerDown = (e) => {
      const id = ++idRef.current;
      const color = BURST_COLORS[id % BURST_COLORS.length];
      setBursts((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY, color }]);

      const t = window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 620);
      timersRef.current.push(t);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9980] overflow-hidden">
      <AnimatePresence>
        {bursts.map((b) => (
          <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
            {/* Expanding crisp geometric ring */}
            <motion.span
              initial={{ scale: 0.25, opacity: 0.9 }}
              animate={{ scale: 2.35, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-5 -top-5 h-10 w-10 rounded-full border-2"
              style={{ borderColor: b.color }}
            />

            {/* 4 crisp radial registration ticks */}
            {[0, 90, 180, 270].map((deg) => (
              <motion.span
                key={deg}
                initial={{ opacity: 1, rotate: deg, x: 0, y: 0, scaleY: 1 }}
                animate={{
                  opacity: 0,
                  rotate: deg,
                  x: Math.cos((deg * Math.PI) / 180) * 26,
                  y: Math.sin((deg * Math.PI) / 180) * 26,
                  scaleY: 0.4,
                }}
                transition={{ duration: 0.44, ease: 'easeOut' }}
                className="absolute -left-[1.5px] -top-1.5 h-3 w-[3px] rounded-full"
                style={{ backgroundColor: b.color }}
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}