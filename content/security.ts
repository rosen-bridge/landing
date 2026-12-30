import { Eye, Landmark, Lock, Scale, Snowflake, Users } from "lucide-react";

export const securityLayers = [
  {
    icon: Users,
    title: "Two independent layers",
    text: "Watchers report events and Guards verify them again before any funds move.",
  },
  {
    icon: Scale,
    title: "Majority of Guards",
    text: "Multisignature contracts restrict Guard authority. Failures or collusion are tolerated while the majority of Guards are healthy.",
  },
  {
    icon: Lock,
    title: "Locked collateral",
    text: "Guards and Watchers lock collateral that can be taken from them for malicious behaviour.",
  },
  {
    icon: Snowflake,
    title: "Cold storage",
    text: "Multisignature cold wallets are designed to keep only a fraction of funds exposed to a bug or hack.",
  },
  {
    icon: Eye,
    title: "Public trail",
    text: "Bridge events are recorded on Ergo and can be followed by anyone in the app.",
  },
  {
    icon: Landmark,
    title: "Open source",
    text: "Contracts, Watcher and Guard services are public for review and inspection.",
  },
];
