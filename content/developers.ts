import { Code2, FileCode2, PlugZap } from "lucide-react";
import { links } from "./links";

export const developerResources = [
  {
    icon: Code2,
    title: "Rosen SDK",
    text: "Add Rosen transfers to your wallet, exchange or application.",
    cta: "View the SDK",
    href: links.sdk,
  },
  {
    icon: FileCode2,
    title: "Contracts and services",
    text: "Read the contracts, Watcher and Guard code that run the bridge.",
    cta: "Browse GitHub",
    href: links.github,
  },
  {
    icon: PlugZap,
    title: "Bring your chain",
    text: "Learn what it takes to integrate a new network with Rosen.",
    cta: "Integration guide",
    href: links.newChain,
  },
];
