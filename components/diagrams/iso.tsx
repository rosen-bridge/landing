import type { ReactNode } from "react";

// Isometric building blocks. Each one is drawn standing on the point (0, 0).

const shade = (color: string, amount: number) => `color-mix(in srgb, ${color} ${amount}%, black)`;
const tint = (color: string, amount: number) => `color-mix(in srgb, ${color} ${amount}%, white)`;

export function At({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y})`}>{children}</g>;
}

/** Gently bobs its content; `delay` keeps neighbours out of step. */
export function Float({ delay = 0, children }: { delay?: number; children: ReactNode }) {
  return (
    <g className="iso-float" style={{ animationDelay: `${-delay}s` }}>
      {children}
    </g>
  );
}

export function Cube({ color, size = 24, height = size }: { color: string; size?: number; height?: number }) {
  const s = size;
  const h = height;
  return (
    <g strokeLinejoin="round">
      <polygon points={`${-s},${-h} 0,${-h + s / 2} 0,${s / 2} ${-s},0`} fill={shade(color, 72)} />
      <polygon points={`${s},${-h} 0,${-h + s / 2} 0,${s / 2} ${s},0`} fill={shade(color, 55)} />
      <polygon points={`0,${-h - s / 2} ${s},${-h} 0,${-h + s / 2} ${-s},${-h}`} fill={color} />
    </g>
  );
}

export function Platform({ color, size = 60 }: { color: string; size?: number }) {
  const s = size;
  return (
    <g>
      <polygon points={`${-s},0 0,${s / 2} 0,${s / 2 + 8} ${-s},8`} fill={shade(color, 60)} />
      <polygon points={`${s},0 0,${s / 2} 0,${s / 2 + 8} ${s},8`} fill={shade(color, 45)} />
      <polygon points={`0,${-s / 2} ${s},0 0,${s / 2} ${-s},0`} fill="var(--color-surface)" stroke={color} strokeWidth="2" />
    </g>
  );
}

export function Ring({ color, size = 40, pulse = false }: { color: string; size?: number; pulse?: boolean }) {
  return (
    <ellipse
      rx={size}
      ry={size / 2}
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeDasharray={pulse ? undefined : "8 6"}
      className={pulse ? "iso-pulse" : "iso-march"}
    />
  );
}

export function Coin({ color = "#e0a13a", size = 16 }: { color?: string; size?: number }) {
  return (
    <g>
      <path d={`M${-size} -5 v5 a${size} ${size / 2} 0 0 0 ${size * 2} 0 v-5 z`} fill={shade(color, 65)} />
      <ellipse cy={-5} rx={size} ry={size / 2} fill={color} />
      <ellipse cy={-5} rx={size * 0.6} ry={size * 0.3} fill="none" stroke={tint(color, 55)} strokeWidth="1.5" />
    </g>
  );
}

export function CoinStack({ count, color, size = 16 }: { count: number; color?: string; size?: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, index) => (
        <At key={index} x={0} y={-index * 6}>
          <Coin color={color} size={size} />
        </At>
      ))}
    </g>
  );
}

export function Safe({ color }: { color: string }) {
  return (
    <g>
      <Cube color={color} size={34} height={40} />
      <g transform="translate(-17 -12) skewY(26.5)">
        <circle r="11" fill={tint(color, 45)} stroke={shade(color, 50)} strokeWidth="2" />
        <g className="iso-dial">
          <path d="M-8 0 H8 M0 -8 V8" stroke={shade(color, 40)} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

export function Gift({ color }: { color: string }) {
  return (
    <g>
      <Cube color={color} size={26} height={24} />
      <path d="M-13 -17 v24 M13 -17 v24" stroke="#f6d0a1" strokeWidth="5" />
      <g className="iso-lid">
        <At x={0} y={-24}>
          <Cube color={color} size={30} height={8} />
          <path d="M0 -20 c-18 -16 -24 8 0 8 c24 0 18 -24 0 -8" fill="none" stroke="#f6d0a1" strokeWidth="4" />
        </At>
      </g>
    </g>
  );
}

/** A dashed line with a packet travelling along it. */
export function Route({ d, color, duration = 3, delay = 0, className = "" }: { d: string; color: string; duration?: number; delay?: number; className?: string }) {
  return (
    <g className={`iso-route ${className}`} fill="none">
      <path d={d} stroke={color} strokeWidth="7" opacity="0.18" />
      <path d={d} stroke={color} strokeWidth="3" strokeDasharray="8 6" className="iso-march" />
      <circle r="5" fill="#f6d0a1" stroke={color} strokeWidth="2" className="motion-reduce:hidden">
        <animateMotion path={d} dur={`${duration}s`} begin={`${-delay}s`} repeatCount="indefinite" />
      </circle>
    </g>
  );
}

export function Label({ y, children }: { y: number; children: ReactNode }) {
  return (
    <text y={y} textAnchor="middle" fill="var(--color-cream)" fontSize="20" fontWeight="700">
      {children}
    </text>
  );
}
