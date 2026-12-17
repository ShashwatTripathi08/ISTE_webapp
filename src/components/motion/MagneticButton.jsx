import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursorBind } from '../../context/CursorContext';

const MotionLink = motion.create(Link);

const TONES = {
  orange: 'bg-iste-orange text-white border-iste-orange hover:bg-[#C2410C]',
  indigo: 'bg-iste-indigo text-white border-iste-indigo hover:bg-[#1E40AF]',
  yellow: 'bg-iste-yellow text-iste-ink border-iste-yellow hover:bg-[#D97706] hover:text-white',
  mint: 'bg-iste-mint text-white border-iste-mint hover:bg-[#0F766E]',
  white: 'bg-white text-iste-ink border-iste-ink/15 hover:border-iste-ink/35 hover:bg-slate-50',
  navy: 'bg-iste-ink text-white border-iste-ink hover:bg-[#162456]',
  pink: 'bg-iste-pink text-white border-iste-pink hover:bg-[#BE123C]',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs sm:text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm sm:text-base gap-2',
  lg: 'px-7 py-3.5 text-base gap-2.5',
};

const SHADOW = {
  rest: '0 8px 20px -8px rgba(11, 21, 56, 0.22)',
  hover: '0 14px 28px -8px rgba(11, 21, 56, 0.30)',
  press: '0 3px 10px -4px rgba(11, 21, 56, 0.20)',
};

const MAGNET_SPRING = { stiffness: 320, damping: 20, mass: 0.45 };
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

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
  pull = 9,
  radius = 22,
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
    'inline-flex select-none items-center justify-center whitespace-nowrap rounded-full border font-sans font-semibold transition-colors',
    TONES[variant] || TONES.orange,
    SIZES[size] || SIZES.md,
    disabled ? 'pointer-events-none opacity-50' : '',
    className,
  ].join(' ');

  const motionProps = {
    ...rest,
    className: classes,
    style: shadow ? { boxShadow: SHADOW.rest } : undefined,
    whileHover: shadow ? { y: -2, boxShadow: SHADOW.hover } : { y: -1 },
    whileTap: shadow ? { y: 1, scale: 0.98, boxShadow: SHADOW.press } : { scale: 0.97 },
    transition: { type: 'spring', stiffness: 450, damping: 24 },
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