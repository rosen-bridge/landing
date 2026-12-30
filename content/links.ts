const GITHUB = "https://github.com/rosen-bridge";
const DOCS = "https://docs.rosen.tech/rosen";
const APP = "https://app.rosen.tech";

export const links = {
  site: "https://rosen.tech",
  app: APP,
  events: `${APP}/events`,
  assets: `${APP}/assets`,
  docs: DOCS,
  introVideo: "https://www.youtube.com/watch?v=Xsiy-yPJQ6w",
  watcherGuide: `${DOCS}/readme-1/watcher/deploy-docker`,
  newChain: `${DOCS}/new-chain-integration`,
  github: GITHUB,
  sdk: `${GITHUB}/rosen-sdk`,
  contracts: `${GITHUB}/contract`,
  watcherRepo: `${GITHUB}/watcher`,
  x: "https://twitter.com/RosenBridge_erg",
  telegram: "https://t.me/rosenbridge_erg",
  discord: "https://discord.gg/AHgsxhDKrQ",
  email: "mailto:team@rosen.tech",
} as const;
