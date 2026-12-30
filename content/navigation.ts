import { links } from "./links";

// Kept short on purpose: the other sections are reached by scrolling.
export const navigation = [
  { id: "architecture", label: "Architecture" },
  { id: "security", label: "Security" },
  { id: "watchers", label: "Watchers" },
  { id: "tokenomics", label: "Tokenomics" },
];

export const footerColumns = [
  {
    title: "Product",
    items: [
      { label: "Launch app", href: links.app },
      { label: "Events", href: links.events },
      { label: "Assets", href: links.assets },
    ],
  },
  {
    title: "Developers",
    items: [
      { label: "Documentation", href: links.docs },
      { label: "Intro video", href: links.introVideo },
      { label: "GitHub", href: links.github },
      { label: "Rosen SDK", href: links.sdk },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "X", href: links.x },
      { label: "Telegram", href: links.telegram },
      { label: "Discord", href: links.discord },
      { label: "Email", href: links.email },
    ],
  },
];
