export type ComponentId = "guards" | "watchers" | "rsn" | "rewards" | "funds" | "cold";

export const components: { id: ComponentId; title: string; text: string }[] = [
  {
    id: "guards",
    title: "Guard Set",
    text: "A federated group of entities managing the Rosen core. Their authority is restricted through multisignature contracts and wallets. Failure or collusion of Guards is tolerated while the majority of them are healthy. Each Guard locks a reasonable amount of funds as collateral and loses all of it at once in case of malicious behaviour.",
  },
  {
    id: "watchers",
    title: "Watchers",
    text: "Each blockchain has its own dedicated set of Watchers, working together as a cross-chain oracle that reports bridge events on Ergo. Watchers are rewarded for settled transfers and may face penalties for fraud. Anyone can take part after allocating enough RSN and ERG.",
  },
  {
    id: "rsn",
    title: "RSN",
    text: "The utility token of Rosen. Watchers stake RSN and ERG as collateral to acquire reporting permits, and Guards lock RSN as collateral. Funds are emitted to the Guard Set and involved Watchers for successful transfers and slashed for malicious behaviour. When RSN emission ends, all bridge fees will be collected in RSN. Holding RSN will bring special fee benefits for projects.",
  },
  {
    id: "rewards",
    title: "Rewards",
    text: "Guards oversee the fee structure so that every participant has a sufficient incentive. On each successful transfer they collect the bridge fee, and a near equivalent amount of RSN is emitted to the Guard Set and involved Watchers. Guards add these fees to RSN liquidity pools.",
  },
  {
    id: "funds",
    title: "Funds",
    text: "The Rosen Fund is a multisig fund controlled by the Guard Set, with other entities possibly added later. It collects active and passive revenue such as bridge fees, listing fees, portions of token sale revenue and future income. Rosen can use it to provide liquidity and to bridge into more chains.",
  },
  {
    id: "cold",
    title: "Cold storage",
    text: "Bridges are appealing targets because of the funds they accumulate. Rosen employs multisignature cold wallets to reduce that incentive: in the event of a bug or hack, only a fraction of the funds is at risk.",
  },
];
