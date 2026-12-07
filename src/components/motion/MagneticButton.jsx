import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursorBind } from '../../context/CursorContext';

const MotionLink = motion.create(Link);

const TONES = {
  orange: 'bg-iste-orange text-iste-ink',
  indigo: 'bg-iste-indigo text-white',
  yellow: 'bg-iste-yellow text-iste-ink',
  mint: 'bg-iste-mint text-iste-ink',
  white: 'bg-white text-iste-ink',
  navy: 'bg-iste-ink text-iste-canvas',
  pink: 'bg-iste-pink text-iste-ink',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
};

const SHADOW = {
  rest: '5px 5px 0px #0B1248',
  hover: '7px 7px 0px #0B1248',
  press: '2px 2px 0px #0B1248',
};

const MAGNET_SPRING = { stiffness: 350, damping: 15, mass: 0.5 };
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Neo-tactile button:
 *  • Magnetic pull within `radius` px of its edges, spring bounce-back
 *  • Hard offset shadow that physically depresses + squishes on press
 *  • Morphs the custom cursor (default: CLICK!)
 *
 * Props: `to` (router link) | `href` (anchor) | else <button>.
 */
export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'orange',
  size = 'md',
  cursor = 'click',
  cursorLabel,
  className = '',
  pull = 12,
  radius = 25,
  shadow = true,
  disabled = false,
  ...rest
}) {
  const wrapRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, MAGNET_SPRING);
  const sy = useSpring(y, MAGNET_SPRING);
  const bind = useCursorBind(cursor, cursorLabel);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || disabled) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let frame = 0;
    let last = null;

    const update = () => {
      frame = 0;
      if (!last) return;
      // Measure the static wrapper (not the transformed child) to avoid feedback jitter.
      const r = el.getBoundingClientRect();
      const inside =
        last.x > r.left - radius &&
        last.x < r.right + radius &&
        last.y > r.top - radius &&
        last.y < r.bottom + radius;
      if (inside) {
        const dx = last.x - (r.left + r.width / 2);
        const dy = last.y - (r.top + r.height / 2);
        x.set(clamp(dx / (r.width / 2 + radius), -1, 1) * pull);
        y.set(clamp(dy / (r.height / 2 + radius), -1, 1) * pull);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      last = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };
    const release = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', release);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', release);
    };
  }, [disabled, pull, radius, x, y]);

  const classes = [
    'inline-flex select-none items-center justify-center whitespace-nowrap rounded-full border-2 border-iste-ink font-sans font-bold',
    TONES[variant] || TONES.orange,
    SIZES[size] || SIZES.md,
    disabled ? 'pointer-events-none opacity-50' : '',
    className,
  ].join(' ');

  const motionProps = {
    ...rest,
    className: classes,
    style: shadow ? { boxShadow: SHADOW.rest } : undefined,
    whileHover: shadow ? { x: -1, y: -1, boxShadow: SHADOW.hover } : { scale: 1.05 },
    whileTap: shadow
      ? { x: 3, y: 3, scaleX: 1.03, scaleY: 0.94, boxShadow: SHADOW.press }
      : { scale: 0.94 },
    transition: { type: 'spring', stiffness: 500, damping: 22 },
  };

  let content;
  if (to) {
    content = (
      <MotionLink to={to} onClick={onClick} {...motionProps}>
        {children}
      </MotionLink>
    );
  } else if (href) {
    const external = /^https?:/i.test(href);
    content = (
      <motion.a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  } else {
    content = (
      <motion.button type={type} onClick={onClick} disabled={disabled} {...motionProps}>
        {children}
      </motion.button>
    );
  }

  return (
    <div ref={wrapRef} className="inline-block" {...bind}>
      <motion.div style={{ x: sx, y: sy }}>{content}</motion.div>
    </div>
  );
}