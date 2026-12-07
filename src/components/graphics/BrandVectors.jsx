import { useId, useMemo } from 'react';
import { motion } from 'framer-motion';
import { palette as P } from '../../data/isteData';

const FD = "'Bricolage Grotesque', ui-sans-serif, sans-serif";
const FM = "'JetBrains Mono', ui-monospace, monospace";

/* ───────── GEOMETRY HELPERS ───────── */
const fmt = (pt) => `${pt[0].toFixed(2)} ${pt[1].toFixed(2)}`;

/** Gear outline: trapezoid teeth joined by arcs on the inner radius. */
function gearPath(cx, cy, rOuter, rInner, teeth) {
  const step = (Math.PI * 2) / teeth;
  const baseHalf = step * 0.28;
  const topHalf = step * 0.17;
  const pt = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  let d = '';
  let first = null;
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step - Math.PI / 2;
    const b1 = pt(rInner, a - baseHalf);
    const t1 = pt(rOuter, a - topHalf);
    const t2 = pt(rOuter, a + topHalf);
    const b2 = pt(rInner, a + baseHalf);
    if (i === 0) {
      first = b1;
      d += `M${fmt(b1)}`;
    } else {
      d += `A${rInner} ${rInner} 0 0 1 ${fmt(b1)}`;
    }
    d += `L${fmt(t1)}L${fmt(t2)}L${fmt(b2)}`;
  }
  d += `A${rInner} ${rInner} 0 0 1 ${fmt(first)}Z`;
  return d;
}

/** Starburst polygon points. */
function starPoints(cx, cy, outer, inner, n) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / n - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
}

/** Tiny seeded RNG so confetti is stable between renders. */
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ═══════════════════════════════════════════════════════════════════
   BRAND MARKS
   ═══════════════════════════════════════════════════════════════════ */

/** TCET-ISTE monogram: the shared "T" that bridges TCET and ISTE. */
export function TCETISTEMonogram({ size = 44, className = '', title = 'TCET-ISTE' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      className={className}
    >
      <rect x="6" y="6" width="56" height="56" rx="16" fill={P.ink} />
      <rect x="2" y="2" width="56" height="56" rx="16" fill={P.canvas} stroke={P.ink} strokeWidth="3" />
      <path
        d="M18 11 H42 A4 4 0 0 1 46 15 V18 A4 4 0 0 1 42 22 H36 V37 A4 4 0 0 1 32 41 H28 A4 4 0 0 1 24 37 V22 H18 A4 4 0 0 1 14 18 V15 A4 4 0 0 1 18 11 Z"
        fill={P.orange}
        stroke={P.ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="38" r="4.5" fill={P.yellow} stroke={P.ink} strokeWidth="2.2" />
      <text
        x="30"
        y="53"
        textAnchor="middle"
        fontFamily={FM}
        fontWeight="700"
        fontSize="6.4"
        letterSpacing="0.6"
        fill={P.ink}
      >
        TCET·ISTE
      </text>
    </svg>
  );
}

/** Animated ISTE gear seal with orbiting text ring. */
export function GearSeal({ size = 160, spin = true, className = '' }) {
  const rid = useId().replace(/:/g, '');
  const gear = useMemo(() => gearPath(80, 80, 76, 64, 16), []);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      role="img"
      aria-label="TCET-ISTE seal"
      className={className}
    >
      <g className={spin ? 'animate-spin-slow' : ''} style={{ transformOrigin: '80px 80px' }}>
        <path d={gear} fill={P.ink} stroke={P.ink} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <circle cx="80" cy="80" r="58" fill={P.canvas} stroke={P.ink} strokeWidth="3" />
      <defs>
        <path id={`seal-${rid}`} d="M80,80 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
      </defs>
      <g className={spin ? 'animate-spin-reverse' : ''} style={{ transformOrigin: '80px 80px' }}>
        <text fontFamily={FM} fontWeight="700" fontSize="9" fill={P.ink}>
          <textPath href={`#seal-${rid}`} textLength="262" lengthAdjust="spacing">
            TCET-ISTE • 2026–27 • STUDENT CHAPTER •
          </textPath>
        </text>
      </g>
      <circle cx="80" cy="80" r="27" fill={P.orange} stroke={P.ink} strokeWidth="3" />
      <path
        d="M67 70 H93 V76 H83 V94 H77 V76 H67 Z"
        fill={P.canvas}
        stroke={P.ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   DECORATIVE ATOMS
   ═══════════════════════════════════════════════════════════════════ */

/** 4-point sparkle. */
export function SparkIcon({ size = 24, color = P.orange, stroke = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      style={{ flexShrink: 0 }}
    >
      <path
        d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
        fill={color}
        stroke={stroke ? P.ink : 'none'}
        strokeWidth={stroke ? 1.4 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Bold diagonal arrow (↗). */
export function ArrowUpRight({ size = 20, color = 'currentColor', strokeWidth = 3, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ flexShrink: 0 }}
    >
      <path
        d="M6 18 L18 6 M8 6 H18 V16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Curvy hand-drawn arrow, handy for micro-hints. */
export function CurvyArrow({ width = 90, color = P.ink, className = '' }) {
  return (
    <svg
      width={width}
      height={width * 0.7}
      viewBox="0 0 90 63"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 8 C 30 -2, 70 6, 66 36 C 64 50, 52 52, 48 44 C 44 36, 58 30, 64 42 C 68 50, 72 54, 82 56"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M72 46 L83 57 L69 59" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Wavy underline. */
export function Squiggle({ width = 140, color = P.orange, strokeWidth = 5, className = '' }) {
  return (
    <svg
      width={width}
      height={width * 0.14}
      viewBox="0 0 140 20"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M2 12 Q 14 0, 26 10 T 50 10 T 74 10 T 98 10 T 122 10 T 138 8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Generic starburst shape. */
export function StarBurst({ size = 120, fill = P.yellow, points = 14, className = '', children }) {
  const poly = useMemo(() => starPoints(60, 60, 58, 46, points), [points]);
  return (
    <div className={`relative inline-grid place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 120 120" className="absolute inset-0" aria-hidden="true">
        <polygon points={poly} fill={fill} stroke={P.ink} strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   DRAGGABLE STICKERS (crisp SVG, hard-shadow offset)
   ═══════════════════════════════════════════════════════════════════ */

/** "TCET-ISTE 26–27" circular badge with orbiting text. */
export function StickerYear({ size = 150, className = '' }) {
  const rid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 170 170" className={className} role="img" aria-label="TCET-ISTE 26–27 sticker">
      <circle cx="89" cy="89" r="76" fill={P.ink} />
      <circle cx="82" cy="82" r="76" fill={P.yellow} stroke={P.ink} strokeWidth="3.5" />
      <defs>
        <path id={`yr-${rid}`} d="M82,82 m-59,0 a59,59 0 1,1 118,0 a59,59 0 1,1 -118,0" />
      </defs>
      <g className="animate-spin-slow" style={{ transformOrigin: '82px 82px' }}>
        <text fontFamily={FM} fontWeight="700" fontSize="12" fill={P.ink}>
          <textPath href={`#yr-${rid}`} textLength="352" lengthAdjust="spacing">
            TCET-ISTE • STUDENT CHAPTER •
          </textPath>
        </text>
      </g>
      <circle cx="82" cy="82" r="44" fill={P.canvas} stroke={P.ink} strokeWidth="3" />
      <text x="82" y="88" textAnchor="middle" fontFamily={FD} fontWeight="800" fontSize="29" fill={P.ink} letterSpacing="-1">
        26–27
      </text>
      <text x="82" y="106" textAnchor="middle" fontFamily={FM} fontWeight="700" fontSize="9" fill={P.orange} letterSpacing="1.5">
        SESSION
      </text>
    </svg>
  );
}

/** "AC-STEM 9.0" ticket. */
export function StickerACSTEM({ size = 220, className = '' }) {
  return (
    <svg width={size} height={(size * 96) / 220} viewBox="0 0 220 96" className={className} role="img" aria-label="AC-STEM 9.0 sticker">
      <rect x="8" y="8" width="210" height="86" rx="20" fill={P.ink} />
      <rect x="2" y="2" width="210" height="86" rx="20" fill={P.indigo} stroke={P.ink} strokeWidth="3.5" />
      <line x1="150" y1="12" x2="150" y2="78" stroke={P.canvas} strokeWidth="2.5" strokeDasharray="4 5" />
      <text
        x="16"
        y="50"
        fontFamily={FD}
        fontWeight="800"
        fontSize="33"
        fill={P.white}
        letterSpacing="-1"
        textLength="126"
        lengthAdjust="spacingAndGlyphs"
      >
        AC-STEM
      </text>
      <text x="16" y="72" fontFamily={FM} fontWeight="700" fontSize="11" fill={P.yellow} letterSpacing="1.2">
        DEC 12 · 2026
      </text>
      <circle cx="182" cy="45" r="24" fill={P.yellow} stroke={P.ink} strokeWidth="3" />
      <text x="182" y="53" textAnchor="middle" fontFamily={FD} fontWeight="800" fontSize="22" fill={P.ink}>
        9.0
      </text>
    </svg>
  );
}

/** "2040+ MEMBERS" starburst. */
export function StickerMembers({ size = 170, className = '' }) {
  const shadow = useMemo(() => starPoints(89, 89, 78, 64, 16), []);
  const main = useMemo(() => starPoints(82, 82, 78, 64, 16), []);
  return (
    <svg width={size} height={size} viewBox="0 0 170 170" className={className} role="img" aria-label="2040+ members sticker">
      <polygon points={shadow} fill={P.ink} />
      <polygon points={main} fill={P.orange} stroke={P.ink} strokeWidth="3.5" strokeLinejoin="round" />
      <text x="82" y="85" textAnchor="middle" fontFamily={FD} fontWeight="800" fontSize="33" fill={P.ink} letterSpacing="-1.5">
        2040+
      </text>
      <text x="82" y="106" textAnchor="middle" fontFamily={FM} fontWeight="700" fontSize="11" fill={P.canvas} letterSpacing="2">
        MEMBERS
      </text>
    </svg>
  );
}

/** Spinning ISTE cogwheel. */
export function StickerGear({ size = 130, className = '' }) {
  const gear = useMemo(() => gearPath(62, 62, 58, 47, 12), []);
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" className={className} role="img" aria-label="Cogwheel sticker">
      <circle cx="69" cy="69" r="50" fill={P.ink} />
      <g className="animate-spin-slow" style={{ transformOrigin: '62px 62px' }}>
        <path d={gear} fill={P.mint} stroke={P.ink} strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="62" cy="62" r="18" fill={P.canvas} stroke={P.ink} strokeWidth="3.5" />
        <circle cx="62" cy="62" r="6" fill={P.ink} />
      </g>
    </svg>
  );
}

/** Lightning bolt. */
export function StickerBolt({ size = 110, className = '' }) {
  const pts = '72,4 22,64 50,64 38,116 96,46 66,46 84,4';
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} role="img" aria-label="Lightning bolt sticker">
      <polygon points={pts} fill={P.ink} transform="translate(6 6)" />
      <polygon points={pts} fill={P.yellow} stroke={P.ink} strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Smiley with a spark. */
export function StickerSmiley({ size = 120, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" className={className} role="img" aria-label="Smiley sticker">
      <circle cx="66" cy="70" r="52" fill={P.ink} />
      <circle cx="60" cy="64" r="52" fill={P.yellow} stroke={P.ink} strokeWidth="3.5" />
      <ellipse cx="42" cy="54" rx="6" ry="9" fill={P.ink} />
      <ellipse cx="78" cy="54" rx="6" ry="9" fill={P.ink} />
      <circle cx="32" cy="74" r="7" fill={P.orange} opacity="0.85" />
      <circle cx="88" cy="74" r="7" fill={P.orange} opacity="0.85" />
      <path d="M36 74 Q60 100 84 74" stroke={P.ink} strokeWidth="5" strokeLinecap="round" fill="none" />
      <g transform="translate(92 -2)">
        <SparkIcon size={34} color={P.orange} stroke />
      </g>
    </svg>
  );
}

/** Paper plane with a trail. */
export function StickerPlane({ size = 130, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" className={className} role="img" aria-label="Paper plane sticker">
      <path d="M2 118 C 14 100, 30 114, 46 94" stroke={P.ink} strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" fill="none" />
      <polygon points="14,60 118,10 90,112 66,78 58,106" fill={P.ink} transform="translate(6 6)" />
      <polygon points="14,60 118,10 66,78" fill={P.lavender} stroke={P.ink} strokeWidth="3.5" strokeLinejoin="round" />
      <polygon points="118,10 90,112 66,78" fill={P.white} stroke={P.ink} strokeWidth="3.5" strokeLinejoin="round" />
      <polygon points="66,78 90,112 58,106" fill={P.indigo} stroke={P.ink} strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Lookup table, handy for mapping stickers in the hero. */
export const STICKERS = {
  year: StickerYear,
  acstem: StickerACSTEM,
  members: StickerMembers,
  gear: StickerGear,
  bolt: StickerBolt,
  smiley: StickerSmiley,
  plane: StickerPlane,
};

/* ═══════════════════════════════════════════════════════════════════
   CONFETTI BURST — mount it (change its `key`) to fire.
   ═══════════════════════════════════════════════════════════════════ */
export function ConfettiBurst({ count = 36, className = '' }) {
  const colors = [P.orange, P.indigo, P.yellow, P.mint, P.pink, P.cyan];
  const pieces = useMemo(() => {
    const rnd = mulberry32(2026);
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + rnd() * 0.5;
      const dist = 90 + rnd() * 170;
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 30,
        fall: 40 + rnd() * 90,
        rot: (rnd() - 0.5) * 900,
        w: 8 + rnd() * 8,
        h: 6 + rnd() * 10,
        round: rnd() > 0.65,
        color: colors[i % colors.length],
        dur: 1.1 + rnd() * 0.7,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  return (
    <div className={`pointer-events-none absolute inset-0 grid place-items-center ${className}`} aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: p.x,
            y: p.y + p.fall,
            scale: [0, 1.1, 1, 0.7],
            rotate: p.rot,
            opacity: [1, 1, 1, 0],
          }}
          transition={{ duration: p.dur, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            width: p.w,
            height: p.h,
            background: p.color,
            border: `1.5px solid ${P.ink}`,
            borderRadius: p.round ? 9999 : 3,
          }}
        />
      ))}
    </div>
  );
}