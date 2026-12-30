export interface Chain {
  /** Chain identifier used by the app API. */
  id: string;
  name: string;
  symbol: string;
  color: string;
  note?: string;
}

export const chains: Chain[] = [
  { id: "ergo", name: "Ergo", symbol: "Σ", color: "#ff7a59", note: "Settlement hub" },
  { id: "bitcoin", name: "Bitcoin", symbol: "₿", color: "#f7931a" },
  { id: "bitcoin-runes", name: "Bitcoin Runes", symbol: "ᚱ", color: "#f5b041" },
  { id: "ethereum", name: "Ethereum", symbol: "Ξ", color: "#8c9eff" },
  { id: "binance", name: "BNB Chain", symbol: "B", color: "#f0b90b" },
  { id: "cardano", name: "Cardano", symbol: "₳", color: "#4c8dff" },
  { id: "doge", name: "Dogecoin", symbol: "Ð", color: "#c9a94f" },
  { id: "firo", name: "Firo", symbol: "F", color: "#e0526b" },
  { id: "handshake", name: "Handshake", symbol: "H", color: "#d8d2dd" },
];

// Bitcoin Runes is a token standard on Bitcoin, not a network of its own.
export const networkCount = chains.filter((chain) => chain.id !== "bitcoin-runes").length;

export const chainName = (id: string) => chains.find((chain) => chain.id === id)?.name ?? id;
