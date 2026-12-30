import { palette } from "./colors";
import { At, Cube, Float, Platform, Ring } from "./iso";

// One transfer, in fractions of the loop. The token rests at each checkpoint.
const LOOP = "9s";
const ARCH = "M130 272 C180 92 380 92 430 272";
const GATE = 0.2269; // position of the first checkpoint along the arch, by length

const motion = {
  keyPoints: [0, 0, GATE, GATE, 0.5, 0.5, 1 - GATE, 1 - GATE, 1, 1].join(";"),
  keyTimes: "0;0.12;0.26;0.4;0.5;0.54;0.64;0.78;0.9;1",
};

const stages = [
  { name: "Lock", from: 0, to: 0.2 },
  { name: "Report", from: 0.2, to: 0.52 },
  { name: "Sign", from: 0.52, to: 0.84 },
  { name: "Release", from: 0.84, to: 1 },
];

/** Shows its content only between two moments of the loop. */
function During({ from, to, children }: { from: number; to: number; children: React.ReactNode }) {
  const values = [0, 1, 0];
  const times = [0, from, to];
  // A window that opens or closes with the loop needs no step there.
  const first = from === 0 ? 1 : 0;
  const last = to === 1 ? 2 : 3;

  return (
    <g className="motion-reduce:hidden" opacity="0">
      <animate
        attributeName="opacity"
        values={values.slice(first, last).join(";")}
        keyTimes={times.slice(first, last).join(";")}
        calcMode="discrete"
        dur={LOOP}
        repeatCount="indefinite"
      />
      {children}
    </g>
  );
}

/** A chain seen as a run of linked blocks, ending at the foot of the bridge. */
function Chain({ x, direction, color, label }: { x: number; direction: 1 | -1; color: string; label: string }) {
  const blocks = [3, 2, 1, 0].map((step) => ({ step, x: x - direction * step * 34, y: 300 + step * 17 }));

  return (
    <g>
      <path d={`M${blocks[0].x} ${blocks[0].y} L${x} 300`} stroke={color} strokeWidth="3" strokeDasharray="8 6" className="iso-march" />
      {blocks.map((block) => (
        <At key={block.step} x={block.x} y={block.y}>
          <g opacity={1 - block.step * 0.2}>
            <Float delay={block.step * 0.45}>
              <Cube color={color} size={18} />
            </Float>
          </g>
        </At>
      ))}
      <text x={x - direction * 40} y="370" textAnchor="middle" fontSize="15" fill="var(--color-muted)">
        {label}
      </text>
    </g>
  );
}

/** A checkpoint the token passes through; it is ticked off once verified. */
function Gate({ x, angle, color, label, checkedFrom }: { x: number; angle: number; color: string; label: string; checkedFrom: number }) {
  return (
    <At x={x} y={186}>
      <g transform={`rotate(${angle})`}>
        <ellipse rx="17" ry="48" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="3" />
        <ellipse rx="26" ry="60" fill="none" stroke={color} strokeWidth="2" strokeDasharray="8 6" className="iso-march" />
      </g>
      {[-1, 1].map((side) => (
        <At key={side} x={side * 46} y={side * angle > 0 ? -34 : 44}>
          <Float delay={side}>
            <Cube color={color} size={11} />
          </Float>
        </At>
      ))}
      <During from={checkedFrom} to={1}>
        <At x={0} y={-76}>
          <circle r="14" fill={color} />
          <path d="M-6 0 l4 5 l8 -10" fill="none" stroke="#fff" strokeWidth="3.5" />
        </At>
      </During>
      <text x={angle < 0 ? 16 : -16} y="86" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--color-cream)">
        {label}
      </text>
    </At>
  );
}

export default function Bridge() {
  return (
    <svg viewBox="0 0 560 450" role="img" aria-label="A token crosses a bridge from one chain to another. Watchers verify it, then Guards verify it again." className="w-full max-w-xl">
      <path d={ARCH} fill="none" stroke={palette.route} strokeWidth="16" opacity="0.14" />
      <path d={ARCH} fill="none" stroke={palette.route} strokeWidth="3" strokeDasharray="8 6" className="iso-march" />

      <Chain x={130} direction={1} color={palette.source} label="Source chain" />
      <Chain x={430} direction={-1} color={palette.target} label="Target chain" />

      <At x={280} y={137}>
        <Ring color={palette.rewards} size={66} pulse />
        <At x={0} y={12}>
          <Platform color={palette.rewards} size={50} />
        </At>
        <Float>
          <At x={0} y={0}>
            <Cube color={palette.rewards} size={28} />
            <text y="-22" textAnchor="middle" fontSize="19" fontWeight="700" fill="#2a1420">
              Σ
            </text>
          </At>
        </Float>
        <text y="84" textAnchor="middle" fontSize="15" fill="var(--color-muted)">
          Ergo hub
        </text>
      </At>

      <Gate x={176} angle={-44} color={palette.watchers} label="Watchers" checkedFrom={0.4} />
      <Gate x={384} angle={44} color={palette.guards} label="Guards" checkedFrom={0.78} />

      <g className="motion-reduce:hidden">
        <animateMotion path={ARCH} calcMode="linear" dur={LOOP} repeatCount="indefinite" {...motion} />
        <circle r="19" fill="#f6d0a1" opacity="0.3" />
        <circle r="11" fill="#f6d0a1" stroke="#c98a2b" strokeWidth="3" />
        <circle r="4" fill="none" stroke="#c98a2b" strokeWidth="2" />
      </g>

      {stages.map((stage, index) => (
        <At key={stage.name} x={70 + index * 140} y={424}>
          <rect x="-62" y="-20" width="124" height="34" rx="17" fill="var(--color-surface)" stroke="var(--color-line)" />
          <During from={stage.from} to={stage.to}>
            <rect x="-62" y="-20" width="124" height="34" rx="17" fill="var(--color-accent)" fillOpacity="0.2" stroke="var(--color-accent)" strokeWidth="2" />
          </During>
          <text y="2" textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--color-cream)">
            {index + 1}. {stage.name}
          </text>
        </At>
      ))}
    </svg>
  );
}
