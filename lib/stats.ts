import { links } from "@/content/links";

const API = `${links.app}/api/v1`;

interface Page<T> {
  total: number | string;
  items: T[];
}

interface ApiEvent {
  eventId: string;
  fromChain: string;
  toChain: string;
  amount: string;
  timestamp: number;
  // Halted events carry an object here instead of a string.
  status: string | object;
  lockToken: { name: string; decimal: number; significantDecimal?: number };
}

export interface Transfer {
  id: string;
  from: string;
  to: string;
  amount: number;
  token: string;
  date: Date;
}

export interface BridgeStats {
  events: number;
  assets: number;
  transfers: Transfer[];
  updatedAt: Date;
}

async function get<T>(path: string): Promise<Page<T>> {
  const response = await fetch(`${API}/${path}`, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
}

function toTransfer(event: ApiEvent): Transfer {
  const { name, decimal, significantDecimal } = event.lockToken;
  return {
    id: event.eventId,
    from: event.fromChain,
    to: event.toChain,
    amount: Number(event.amount) / 10 ** (significantDecimal ?? decimal),
    token: name,
    date: new Date(event.timestamp * 1000),
  };
}

/** Read once at build time: the API sends no CORS headers, so browsers cannot call it. */
export async function getBridgeStats(): Promise<BridgeStats | null> {
  try {
    const [events, assets] = await Promise.all([
      get<ApiEvent>("events?limit=25&sorts=timestamp-DESC"),
      get<unknown>("assets?limit=1"),
    ]);
    return {
      events: Number(events.total),
      assets: Number(assets.total),
      transfers: events.items.filter((event) => event.status === "COMPLETED").slice(0, 6).map(toTransfer),
      updatedAt: new Date(),
    };
  } catch (error) {
    console.warn("Bridge stats unavailable, building without them.", error);
    return null;
  }
}
