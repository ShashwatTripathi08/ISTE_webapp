import { useId, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { palette as P } from '../../data/isteData';

const FD = "'Bricolage Grotesque', ui-sans-serif, sans-serif";
const FM = "'JetBrains Mono', ui-monospace, monospace";

const ISTE_LOGO_PATHS = [
  '/iste-logo.png',
  '/iste-logo.jpg',
  '/iste-logo.jpeg',
  '/iste-logo.webp',
  '/tcet-iste-logo.png',
  '/tcet-iste-logo.jpg',
  '/tcet-iste-logo.jpeg',
  '/ISTE-logo.png',
  '/ISTE-logo.jpg',
];

const TCET_LOGO_PATHS = [
  '/tcet-logo.png',
  '/tcet-logo.jpg',
  '/tcet-logo.jpeg',
  '/tcet-logo.webp',
  '/TCET-logo.png',
  '/TCET-logo.jpg',
  '/TCET-logo.jpeg',
];

function useAutoImage(paths) {
  const [idx, setIdx] = useState(0);
  return {
    src: idx < paths.length ? paths[idx] : null,
    onError: () => setIdx((i) => i + 1),
  };
}

const fmt = (pt) => `${pt[0].toFixed(2)} ${pt[1].toFixed(2)}`;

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

function starPoints(cx, cy, outer, inner, n) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / n - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
}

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
   OFFICIAL LOGOS (Auto-tries .png / .jpg / .jpeg / .webp in public/)
   ═══════════════════════════════════════════════════════════════════ */

/** Official TCET-ISTE Logo — LEFT of Header */
export function ISTELogo({ height = 40, className = '', title = 'TCET-ISTE' }) {
  const { src, onError } = useAutoImage(ISTE_LOGO_PATHS);

  if (src) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-iste-ink/20 bg-white px-2.5 py-1 ${className}`}
        style={{ height }}
      >
        <img
          src={src}
          alt={title}
          onError={onError}
          className="h-full w-auto max-w-[120px] object-contain"
        />
      </span>
    );
  }

  return <TCETISTEMonogram size={height} className={className} title={title} />;
}

/** Official TCET Shield Logo — RIGHT of Header */
export function TCETLogo({ height = 40, className = '', title = 'TCET Mumbai' }) {
  const { src, onError } = useAutoImage(TCET_LOGO_PATHS);

  if (src) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-iste-ink/20 bg-white px-2 py-1 ${className}`}
        style={{ height }}
      >
        <img
          src={src}
          alt={title}
          onError={onError}
          className="h-full w-auto max-w-[82px] object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-iste-ink bg-iste-ink px-3 font-mono text-[11px] font-bold tracking-wider text-white ${className}`}
      style={{ height }}
    >
      TCET
    </span>
  );
}

/** Square TCET-ISTE Monogram (ID Card & Certificate) */
export function TCETISTEMonogram({ size = 44, className = '', title = 'TCET-ISTE' }) {
  const { src, onError } = useAutoImage(ISTE_LOGO_PATHS);

  if (src) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border-[1.5px] border-iste-ink bg-white p-1 ${className}`}
        style={{ width: size, height: size }}
      >
        <img src={src} alt={title} onError={onError} className="h-full w-full object-contain" />
      </span>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={title} className={className}>
      <rect x="2" y="2" width="60" height="60" rx="14" fill={P.ink} />
      <path d="M18 15 H46 V23 H36 V49 H28 V23 H18 Z" fill={P.orange} />
      <circle cx="46" cy="44" r="4" fill={P.yellow} />
    </svg>
  );
}

/** Precision ISTE gear seal */
export function GearSeal({ size = 150, spin = true, className = '' }) {
  const rid = useId().replace(/:/g, '');
  const gear = useMemo(() => gearPath(80, 80, 74, 65, 16), []);
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" role="img" aria-label="TCET-ISTE seal" className={className}>
      <g className={spin ? 'animate-spin-slow' : ''} style={{ transformOrigin: '80px 80px' }}>
        <path d={gear} fill={P.ink} />
      </g>
      <circle cx="80" cy="80" r="59" fill={P.paper} stroke={P.ink} strokeWidth="2" />
      <defs>
        <path id={`seal-${rid}`} d="M80,80 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
      </defs>
      <g className={spin ? 'animate-spin-reverse' : ''} style={{ transformOrigin: '80px 80px' }}>
        <text fontFamily={FM} fontWeight="700" fontSize="8.8" fill={P.ink}>
          <textPath href={`#seal-${rid}`} textLength="262" lengthAdjust="spacing">
            TCET-ISTE • 2026–27 • STUDENT CHAPTER •
          </textPath>
        </text>
      </g>
      <circle cx="80" cy="80" r="26" fill={P.orange} stroke={P.ink} strokeWidth="2" />
      <path d="M68 71 H92 V77 H83 V93 H77 V77 H68 Z" fill={P.paper} />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   DECORATIVE ATOMS
   ═══════════════════════════════════════════════════════════════════ */
export function SparkIcon({ size = 24, color = P.orange, stroke = false, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} style={{ flexShrink: 0 }}>
      <path
        d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
        fill={color}
        stroke={stroke ? P.ink : 'none'}
        strokeWidth={stroke ? 1.2 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ size = 20, color = 'currentColor', strokeWidth = 2.6, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} style={{ flexShrink: 0 }}>
      <path d="M6 18 L18 6 M8 6 H18 V16" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CurvyArrow({ width = 90, color = P.ink, className = '' }) {
  return (
    <svg width={width} height={width * 0.7} viewBox="0 0 90 63" fill="none" aria-hidden="true" className={className}>
      <path d="M4 8 C 30 -2, 70 6, 66 36 C 64 50, 52 52, 48 44 C 44 36, 58 30, 64 42 C 68 50, 72 54, 82 56" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M72 46 L83 57 L69 59" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Squiggle({ width = 140, color = P.orange, strokeWidth = 4, className = '' }) {
  return (
    <svg width={width} height={width * 0.14} viewBox="0 0 140 20" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
      <path d="M2 12 Q 14 2, 26 10 T 50 10 T 74 10 T 98 10 T 122 10 T 138 8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function StarBurst({ size = 120, fill = P.yellow, points = 14, className = '', children }) {
  const poly = useMemo(() => starPoints(60, 60, 58, 47, points), [points]);
  return (
    <div className={`relative inline-grid place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 120 120" className="absolute inset-0" aria-hidden="true">
        <polygon points={poly} fill={fill} stroke={P.ink} strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TACTILE EDITORIAL BADGES (Bottom CTA & Accents)
   ═══════════════════════════════════════════════════════════════════ */
export function StickerYear({ size = 140, className = '' }) {
  const rid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 170 170" className={className} role="img" aria-label="TCET-ISTE 26–27 badge">
      <circle cx="88" cy="88" r="74" fill={P.ink} />
      <circle cx="83" cy="83" r="74" fill={P.yellow} stroke={P.ink} strokeWidth="2.5" />
      <defs>
        <path id={`yr-${rid}`} d="M83,83 m-57,0 a57,57 0 1,1 114,0 a57,57 0 1,1 -114,0" />
      </defs>
      <g className="animate-spin-slow" style={{ transformOrigin: '83px 83px' }}>
        <text fontFamily={FM} fontWeight="700" fontSize="11.5" fill={P.ink}>
          <textPath href={`#yr-${rid}`} textLength="340" lengthAdjust="spacing">
            TCET-ISTE • STUDENT CHAPTER •
          </textPath>
        </text>
      </g>
      <circle cx="83" cy="83" r="41" fill={P.paper} stroke={P.ink} strokeWidth="2" />
      <text x="83" y="88" textAnchor="middle" fontFamily={FD} fontWeight="800" fontSize="26" fill={P.ink} letterSpacing="-1">
        26–27
      </text>
      <text x="83" y="106" textAnchor="middle" fontFamily={FM} fontWeight="700" fontSize="8.5" fill={P.orange} letterSpacing="1.5">
        SESSION
      </text>
    </svg>
  );
}

export function StickerACSTEM({ size = 210, className = '' }) {
  return (
    <svg width={size} height={(size * 90) / 210} viewBox="0 0 210 90" className={className} role="img" aria-label="MULTICON-W badge">
      <rect x="6" y="6" width="200" height="80" rx="16" fill={P.ink} />
      <rect x="2" y="2" width="200" height="80" rx="16" fill={P.indigo} stroke={P.ink} strokeWidth="2.5" />
      <text x="18" y="42" fontFamily={FD} fontWeight="800" fontSize="24" fill={P.white} letterSpacing="-0.5">
        MULTICON-W
      </text>
      <text x="18" y="64" fontFamily={FM} fontWeight="700" fontSize="10" fill={P.yellow} letterSpacing="1.5">
        UP NEXT · TCET-ISTE
      </text>
    </svg>
  );
}

export function StickerMembers({ size = 150, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" className={className} role="img" aria-label="150+ WC Builders badge">
      <circle cx="83" cy="83" r="69" fill={P.ink} />
      <circle cx="78" cy="78" r="69" fill={P.orange} stroke={P.ink} strokeWidth="2.5" />
      <text x="78" y="80" textAnchor="middle" fontFamily={FD} fontWeight="800" fontSize="34" fill={P.paper} letterSpacing="-1.5">
        150+
      </text>
      <text x="78" y="102" textAnchor="middle" fontFamily={FM} fontWeight="700" fontSize="10.5" fill={P.ink} letterSpacing="1.6">
        WC BUILDERS
      </text>
    </svg>
  );
}

export function StickerGear({ size = 120, className = '' }) {
  const gear = useMemo(() => gearPath(58, 58, 52, 42, 12), []);
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} role="img" aria-label="Engineering cogwheel">
      <g className="animate-spin-slow" style={{ transformOrigin: '58px 58px' }}>
        <path d={gear} fill={P.mint} stroke={P.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="58" cy="58" r="18" fill={P.paper} stroke={P.ink} strokeWidth="2.5" />
        <circle cx="58" cy="58" r="6" fill={P.ink} />
      </g>
    </svg>
  );
}

export function StickerBolt({ size = 100, className = '' }) {
  const pts = '68,6 24,62 50,62 40,112 94,48 66,48 80,6';
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} role="img" aria-label="Spark badge">
      <polygon points={pts} fill={P.ink} transform="translate(4 4)" />
      <polygon points={pts} fill={P.yellow} stroke={P.ink} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function StickerSmiley({ size = 110, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" className={className} role="img" aria-label="Chapter spark badge">
      <circle cx="67" cy="67" r="52" fill={P.ink} />
      <circle cx="63" cy="63" r="52" fill={P.paper} stroke={P.ink} strokeWidth="2.5" />
      <circle cx="63" cy="63" r="41" fill={P.lavender} stroke={P.ink} strokeWidth="1.5" />
      <path d="M63 29 L71 55 L97 63 L71 71 L63 97 L55 71 L29 63 L55 55 Z" fill={P.orange} stroke={P.ink} strokeWidth="1.5" />
    </svg>
  );
}

export function StickerPlane({ size = 120, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" className={className} role="img" aria-label="Paper plane badge">
      <path d="M4 116 C 16 98, 32 112, 48 92" stroke={P.white} strokeOpacity="0.65" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round" fill="none" />
      <polygon points="16,60 116,12 88,110 66,78" fill={P.ink} transform="translate(4 4)" />
      <polygon points="16,60 116,12 88,110 66,78" fill={P.paper} stroke={P.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="66,78 88,110 58,104" fill={P.orange} stroke={P.ink} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export const STICKERS = {
  year: StickerYear,
  acstem: StickerACSTEM,
  members: StickerMembers,
  gear: StickerGear,
  bolt: StickerBolt,
  smiley: StickerSmiley,
  plane: StickerPlane,
};

export function ConfettiBurst({ count = 34, className = '' }) {
  const colors = [P.orange, P.indigo, P.yellow, P.mint, P.pink, P.cyan];
  const pieces = useMemo(() => {
    const rnd = mulberry32(2026);
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + rnd() * 0.5;
      const dist = 85 + rnd() * 165;
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 25,
        fall: 35 + rnd() * 85,
        rot: (rnd() - 0.5) * 720,
        w: 7 + rnd() * 7,
        h: 5 + rnd() * 8,
        round: rnd() > 0.65,
        color: colors[i % colors.length],
        dur: 1.05 + rnd() * 0.6,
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
            scale: [0, 1.08, 1, 0.7],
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
            borderRadius: p.round ? 9999 : 2,
          }}
        />
      ))}
    </div>
  );
}