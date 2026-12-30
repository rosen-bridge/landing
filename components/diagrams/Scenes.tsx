import type { ReactNode } from "react";
import type { ComponentId } from "@/content/architecture";
import { palette } from "./colors";
import { At, Coin, CoinStack, Cube, Float, Gift, Platform, Ring, Route, Safe } from "./iso";

function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 280 180" role="img" aria-label={label} className="w-full">
      {children}
    </svg>
  );
}

const guardSpots = [
  { x: 140, y: 80 },
  { x: 92, y: 114 },
  { x: 188, y: 114 },
];

/** Guards approve one after another until the quorum is reached. */
function GuardScene() {
  return (
    <Scene label="Three Guards sign one after another">
      <At x={140} y={112}>
        <Platform color={palette.guards} size={112} />
        <Ring color={palette.guards} size={84} />
      </At>
      {guardSpots.map((spot, index) => (
        <At key={spot.x} x={spot.x} y={spot.y}>
          <Float delay={index * 0.6}>
            <Cube color={palette.guards} />
            <At x={0} y={-50}>
              <g className="iso-sign" style={{ animationDelay: `${index * 0.8}s` }}>
                <circle r="11" fill="#f6d0a1" />
                <path d="M-5 0 l4 4 l7 -8" fill="none" stroke="#14543d" strokeWidth="3" />
              </g>
            </At>
          </Float>
        </At>
      ))}
    </Scene>
  );
}

const watcherSpots = [
  { x: 140, y: 62 },
  { x: 62, y: 104 },
  { x: 218, y: 104 },
  { x: 140, y: 146 },
];

/** Independent Watchers send their reports to one shared record. */
function WatcherScene() {
  return (
    <Scene label="Four Watchers report to a shared record">
      <At x={140} y={104}>
        <Platform color={palette.watchers} size={120} />
        <Ring color={palette.rewards} size={28} pulse />
      </At>
      {watcherSpots.map((spot, index) => (
        <Route key={`${spot.x}-${spot.y}`} d={`M${spot.x} ${spot.y} L140 104`} color={palette.route} duration={2.4} delay={index * 0.6} />
      ))}
      {watcherSpots.map((spot, index) => (
        <At key={`${spot.x}-${spot.y}`} x={spot.x} y={spot.y}>
          <Float delay={index * 0.5}>
            <Cube color={palette.watchers} size={20} />
            <At x={0} y={-20}>
              <ellipse rx="9" ry="5" fill="#f6d0a1" />
              <circle r="2.5" fill="#3b2038" className="iso-look" />
            </At>
          </Float>
        </At>
      ))}
    </Scene>
  );
}

/** RSN is locked as collateral: coins drop onto the stake. */
function RsnScene() {
  return (
    <Scene label="RSN coins drop onto a locked stake">
      <At x={140} y={118}>
        <Platform color={palette.rsn} size={104} />
        <Ring color={palette.rsn} size={66} />
      </At>
      <At x={112} y={124}>
        <CoinStack count={5} size={22} />
        <g className="iso-drop">
          <At x={0} y={-30}>
            <Coin size={22} />
          </At>
        </g>
      </At>
      <At x={178} y={122}>
        <Float>
          <Cube color={palette.watchers} size={20} height={14} />
          <path d="M-7 -30 v-7 a7 7 0 0 1 14 0 v7" fill="none" stroke="#f6d0a1" strokeWidth="3.5" />
          <rect x="-11" y="-31" width="22" height="16" rx="3" fill="#f6d0a1" />
        </Float>
      </At>
    </Scene>
  );
}

const rewardRoutes = ["M140 96 Q80 40 48 108", "M140 96 Q200 40 232 108"];

/** A settled transfer releases rewards to both roles. */
function RewardScene() {
  return (
    <Scene label="Rewards flow to Guards and Watchers">
      <At x={140} y={126}>
        <Platform color={palette.rewards} size={64} />
      </At>
      {rewardRoutes.map((d, index) => (
        <Route key={d} d={d} color={palette.rsn} duration={2.2} delay={index * 1.1} />
      ))}
      <At x={140} y={120}>
        <Gift color={palette.rewards} />
      </At>
      <At x={48} y={130}>
        <Float>
          <Cube color={palette.guards} size={22} />
        </Float>
      </At>
      <At x={232} y={130}>
        <Float delay={1.2}>
          <Cube color={palette.watchers} size={22} />
        </Float>
      </At>
    </Scene>
  );
}

const incomes = ["M24 40 Q90 30 140 108", "M256 40 Q190 30 140 108", "M140 12 V108"];

/** Several kinds of revenue collect in the fund. */
function FundScene() {
  return (
    <Scene label="Revenue from several sources collects in the fund">
      <At x={140} y={126}>
        <Platform color={palette.funds} size={96} />
        <Ring color={palette.funds} size={60} pulse />
      </At>
      {incomes.map((d, index) => (
        <Route key={d} d={d} color={palette.funds} delay={index} />
      ))}
      <At x={114} y={128}>
        <CoinStack count={4} />
      </At>
      <At x={144} y={140}>
        <CoinStack count={7} />
      </At>
      <At x={172} y={124}>
        <CoinStack count={3} />
      </At>
    </Scene>
  );
}

/** Most funds rest offline; only a small part stays in the hot wallet. */
function ColdScene() {
  return (
    <Scene label="Most funds move to cold storage and a small part stays in the hot wallet">
      <At x={84} y={124}>
        <Platform color={palette.cold} size={74} />
        <Ring color="#7fc4dc" size={56} />
      </At>
      <At x={226} y={130}>
        <Platform color={palette.rewards} size={42} />
      </At>
      <Route d="M222 122 Q160 30 92 76" color={palette.cold} duration={2} />
      <Route d="M222 126 Q160 40 92 82" color={palette.cold} duration={2} delay={1} />
      <At x={84} y={116}>
        <Safe color={palette.cold} />
      </At>
      <At x={226} y={130}>
        <CoinStack count={2} size={13} />
      </At>
    </Scene>
  );
}

export const scenes: Record<ComponentId, () => ReactNode> = {
  guards: GuardScene,
  watchers: WatcherScene,
  rsn: RsnScene,
  rewards: RewardScene,
  funds: FundScene,
  cold: ColdScene,
};
