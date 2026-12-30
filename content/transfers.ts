import { links } from "./links";

export const transferGuides = [
  {
    title: "Into Ergo",
    example: "For example, BTC becomes rBTC",
    steps: [
      "Send your tokens to the bridge wallet, with your Ergo address. The app builds this transaction for you.",
      "Watchers wait for enough confirmations and report the transfer.",
      "Guards verify it on the source chain and sign.",
      "You receive the matching rTokens on Ergo.",
    ],
    href: `${links.docs}/token-transfer-from-chainx-to-ergo-a-step-by-step-guide`,
  },
  {
    title: "Out of Ergo",
    example: "For example, rBTC becomes BTC",
    steps: [
      "Send your rTokens to the bridge contract on Ergo, with your destination address.",
      "Watchers wait for enough confirmations and report the transfer.",
      "Guards verify it on Ergo and sign the payment.",
      "You receive the original tokens on the destination chain.",
    ],
    href: `${links.docs}/transferring-rtokens-from-ergo-to-chainx`,
  },
];
