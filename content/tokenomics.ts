export const token = {
  name: "Rosen Bridge Token",
  ticker: "RSN",
  maxSupply: 1_000_000_000,
};

export const tokenUses = [
  "Sybil resistance for Watchers and collateral for Guards",
  "Distribution of fees and event rewards",
  "Access to Rosen Bridge services",
];

export const allocations = [
  { name: "Future liquidity bootstrapping (new chains)", percent: 38.5, distribution: "Liquidity on new chains", color: "#dd704f" },
  { name: "Event-based emission (rewards)", percent: 25, distribution: "Event-based", color: "#f6d0a1" },
  { name: "Team budget", percent: 10.5, distribution: "48 months vested", color: "#90314f" },
  { name: "Treasury", percent: 10.5, distribution: "48 months vested", color: "#c65b7c" },
  { name: "Initial liquidity (Ergo and Cardano)", percent: 10, distribution: "Liquidity pool and ISPO", color: "#5b8090" },
  { name: "Ergo Foundation", percent: 3, distribution: "48 months vested", color: "#8fb8c9" },
  { name: "Passive staking", percent: 2.5, distribution: "Staking rewards", color: "#8a6f9b" },
];
