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
 * 3D perspective tilt card with a dynamic glare sheen.
 *  • `holographic` adds a rainbow foil sweep (used by the member ID card)
 *  • Works with mouse AND touch (pointer events); resets on release
 *  • Children can use `[transform:translateZ(30px)]` for parallax depth
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 10,
  scale = 1.03,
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
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.72), rgba(255,255,255,0) 55%)`;

  const hA = useTransform(px, (v) => 10 + v * 20);
  const hB = useTransform(px, (v) => 28 + v * 22);
  const hC = useTransform(px, (v) => 46 + v * 22);
  const hD = useTransform(px, (v) => 64 + v * 20);
  const holoBg = useMotionTemplate`linear-gradient(115deg, rgba(255,255,255,0) ${hA}%, rgba(85,70,255,0.40) ${hB}%, rgba(0,214,143,0.36) ${hC}%, rgba(255,225,53,0.42) ${hD}%, rgba(255,255,255,0) 100%)`;

  const handleMove = (e) => {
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
        setHovered(true);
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
      whileTap={{ scale: scale * 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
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
      {children}

      {holographic && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ backgroundImage: holoBg, opacity: hovered ? 1 : 0.55, transition: 'opacity 0.3s' }}
        />
      )}

      {glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ backgroundImage: glareBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        />
      )}
    </motion.div>
  );
}