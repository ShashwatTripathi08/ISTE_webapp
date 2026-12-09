import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useCursorBind } from '../../context/CursorContext';

const SPRING = { stiffness: 220, damping: 18, mass: 0.6 };
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/**
 * 3D perspective tilt card:
 *  • Hover glow renders BEHIND card contents (z-0) so it never washes out text/buttons.
 *  • `holographic` adds a subtle foil shimmer for the 3D digital member ID card.
 *  • Resets cleanly on touch release so iPad taps never get stuck hovered.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  scale = 1.02,
  glare = true,
  holographic = false,
  cursor = 'explore',
  cursorLabel,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const bind = useCursorBind(cursor, cursorLabel);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), SPRING);

  const gx = useTransform(px, (v) => v * 100);
  const gy = useTransform(py, (v) => v * 100);
  const behindGlow = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(85,70,255,0.22), rgba(242,101,34,0.12) 45%, transparent 72%)`;

  const hA = useTransform(px, (v) => 10 + v * 20);
  const hB = useTransform(px, (v) => 28 + v * 22);
  const hC = useTransform(px, (v) => 46 + v * 22);
  const hD = useTransform(px, (v) => 64 + v * 20);
  const holoBg = useMotionTemplate`linear-gradient(115deg, rgba(255,255,255,0) ${hA}%, rgba(85,70,255,0.28) ${hB}%, rgba(0,214,143,0.24) ${hC}%, rgba(255,225,53,0.28) ${hD}%, rgba(255,255,255,0) 100%)`;

  const handleMove = (e) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    px.set(clamp01((e.clientX - r.left) / r.width));
    py.set(clamp01((e.clientY - r.top) / r.height));
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      {...rest}
      {...bind}
      onPointerEnter={(e) => {
        bind.onPointerEnter(e);
        if (e.pointerType !== 'touch') setHovered(true);
      }}
      onPointerMove={handleMove}
      onPointerLeave={(e) => {
        bind.onPointerLeave(e);
        reset();
      }}
      onPointerCancel={(e) => {
        bind.onPointerCancel(e);
        reset();
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'touch') reset();
      }}
      whileHover={{ scale }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`relative ${className}`}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
        touchAction: 'pan-y',
      }}
    >
      {/* Ambient hover highlight sits BEHIND card content */}
      {glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 z-0 rounded-[2.25rem] blur-md"
          style={{ backgroundImage: behindGlow }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        />
      )}

      {/* Actual Card Content sits cleanly above */}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>

      {/* Subtle holographic foil ONLY for the 3D Member ID Card */}
      {holographic && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[2rem] mix-blend-screen"
          style={{ backgroundImage: holoBg, opacity: hovered ? 0.9 : 0.4, transition: 'opacity 0.3s' }}
        />
      )}
    </motion.div>
  );
}