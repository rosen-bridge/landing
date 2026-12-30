import type { ReactNode } from "react";
import type { ComponentId } from "@/content/architecture";
import { palette } from "./colors";
import { At, CoinStack, Cube, Float, Gift, Label, Platform, Ring, Route, Safe } from "./iso";

// Each route names the parts it belongs to, so hovering a part can highlight them.
const routes: { d: string; color: string; parts: ComponentId[] }[] = [
  { d: "M80 410 L250 370", color: palette.source, parts: ["watchers"] },
  { d: "M700 180 L820 100", color: palette.target, parts: ["watchers"] },
  { d: "M250 370 Q330 260 450 265", color: palette.route, parts: ["watchers", "guards"] },
  { d: "M450 265 Q580 275 700 180", color: palette.route, parts: ["watchers", "guards"] },
  { d: "M450 265 Q320 245 170 170", color: palette.cold, parts: ["cold", "guards"] },
  { d: "M450 265 Q380 185 390 90", color: palette.funds, parts: ["funds", "guards"] },
  { d: "M450 265 Q560 270 580 345", color: palette.rewards, parts: ["rewards", "guards"] },
  { d: "M580 345 Q430 440 250 370", color: palette.rewards, parts: ["rewards", "watchers"] },
  { d: "M805 385 Q580 560 250 380", color: palette.rsn, parts: ["rsn", "watchers"] },
  { d: "M805 385 Q830 280 700 180", color: palette.rsn, parts: ["rsn", "watchers"] },
];

const squad = [
  [0, -22],
  [-40, 0],
  [40, 0],
  [0, 22],
];

function Squad({ color, spots, size = 18 }: { color: string; spots: number[][]; size?: number }) {
  return spots.map(([x, y], index) => (
    <At key={`${x}-${y}`} x={x} y={y}>
      <Float delay={index * 0.7}>
        <Cube color={color} size={size} />
      </Float>
    </At>
  ));
}

function Part({ id, x, y, label, children }: { id: ComponentId; x: number; y: number; label: string; children: ReactNode }) {
  return (
    <At x={x} y={y}>
      <a href={`#arch-${id}`} data-part={id} className="iso-part cursor-pointer">
        <g className="iso-lift">{children}</g>
        <Label y={70}>{label}</Label>
      </a>
    </At>
  );
}

function Chain({ x, y, color, label, labelY = 54 }: { x: number; y: number; color: string; label: string; labelY?: number }) {
  return (
    <At x={x} y={y}>
      <Ring color={color} size={56} />
      <Float>
        <Cube color={color} size={28} />
      </Float>
      <Label y={labelY}>{label}</Label>
    </At>
  );
}

export default function Overview() {
  return (
    <svg viewBox="0 0 900 500" role="group" aria-label="Rosen architecture. Select a part to read about it." className="iso-map w-full">
      {routes.map((route, index) => (
        <Route key={route.d} d={route.d} color={route.color} duration={3.5} delay={index * 0.45} className={route.parts.join(" ")} />
      ))}
      <Chain x={80} y={410} color={palette.source} label="Source chain" />
      <Chain x={820} y={90} color={palette.target} label="Target chain" labelY={-52} />
      <Part id="watchers" x={250} y={370} label="Watchers">
        <Platform color={palette.watchers} size={84} />
        <Squad color={palette.watchers} spots={squad} />
      </Part>
      <Part id="watchers" x={700} y={180} label="Watchers">
        <Platform color={palette.watchers} size={84} />
        <Squad color={palette.watchers} spots={squad} />
      </Part>
      <Part id="guards" x={450} y={265} label="Guard Set">
        <Platform color={palette.guards} size={100} />
        <Ring color={palette.guards} size={76} />
        <Squad color={palette.guards} spots={[[0, -20], [-34, 10], [34, 10]]} size={24} />
      </Part>
      <Part id="cold" x={170} y={170} label="Cold storage">
        <Platform color={palette.cold} />
        <Safe color={palette.cold} />
      </Part>
      <Part id="funds" x={390} y={90} label="Funds">
        <Platform color={palette.funds} />
        <At x={-12} y={2}>
          <CoinStack count={6} />
        </At>
        <At x={20} y={10}>
          <CoinStack count={3} />
        </At>
      </Part>
      <Part id="rewards" x={580} y={345} label="Rewards">
        <Platform color={palette.rewards} />
        <Gift color={palette.rewards} />
      </Part>
      <Part id="rsn" x={805} y={385} label="RSN">
        <Platform color={palette.rsn} />
        <At x={0} y={6}>
          <CoinStack count={5} size={20} />
        </At>
      </Part>
    </svg>
  );
}
