import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { SparkIcon } from '../graphics/BrandVectors';

const COPIES = 4;

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

const TONES = {
  orange: 'bg-iste-orange text-iste-ink',
  indigo: 'bg-iste-indigo text-white',
  yellow: 'bg-iste-yellow text-iste-ink',
  mint: 'bg-iste-mint text-iste-ink',
  navy: 'bg-iste-ink text-iste-canvas',
  white: 'bg-white text-iste-ink',
};

const SIZES = {
  sm: 'py-2 text-xl md:text-2xl',
  md: 'py-3 text-3xl md:text-5xl',
  lg: 'py-4 text-5xl md:text-7xl',
};

/**
 * Infinite ribbon whose speed AND direction react to scroll velocity.
 *  • speed: % of one full row per second (default 2.2)
 *  • direction: 1 = moves left when scrolling down, -1 = opposite
 *  • rotate: tilt in degrees (use ±2…4 for crossing ribbons)
 *  • alternate: every other item is outlined text
 */
export default function KineticMarquee({
  items,
  speed = 2.2,
  direction = 1,
  rotate = 0,
  tone = 'orange',
  size = 'md',
  alternate = true,
  separator,
  className = '',
}) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });
  const dirFactor = useRef(1);

  const base = -Math.abs(speed) * (direction >= 0 ? 1 : -1);

  const x = useTransform(baseX, (v) => `${wrap(-100 / COPIES, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const vf = velocityFactor.get();
    if (vf < -0.05) dirFactor.current = -1;
    else if (vf > 0.05) dirFactor.current = 1;

    let moveBy = dirFactor.current * base * (delta / 1000);
    moveBy += dirFactor.current * moveBy * vf;
    baseX.set(baseX.get() + moveBy);
  });

  const sep = separator ?? <SparkIcon size="0.7em" color="currentColor" />;
  const row = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden border-y-2 border-iste-ink ${TONES[tone] || TONES.orange} ${className}`}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
      role="marquee"
      aria-label={items.join(', ')}
    >
      <motion.div className="flex w-max whitespace-nowrap will-change-transform" style={{ x }}>
        {Array.from({ length: COPIES }).map((_, c) => (
          <div key={c} className="flex shrink-0 items-center" aria-hidden={c > 0 ? 'true' : undefined}>
            {row.map((item, i) => (
              <span
                key={`${c}-${i}`}
                className={`flex items-center gap-6 px-6 font-display font-extrabold uppercase leading-none tracking-tight ${SIZES[size] || SIZES.md}`}
              >
                <span
                  className={alternate && i % 2 === 1 ? 'text-outline' : ''}
                  style={alternate && i % 2 === 1 ? { WebkitTextStroke: '2px currentColor', color: 'transparent' } : undefined}
                >
                  {item}
                </span>
                {sep}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}