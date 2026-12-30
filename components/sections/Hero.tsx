import { links } from "@/content/links";
import { networkCount } from "@/content/chains";
import { formatCompact, formatInteger } from "@/lib/format";
import type { BridgeStats } from "@/lib/stats";
import Bridge from "../diagrams/Bridge";
import ButtonLink from "../ui/Button";

export default function Hero({ stats }: { stats: BridgeStats | null }) {
  const figures = [
    { label: "Connected networks", value: String(networkCount) },
    ...(stats
      ? [
          { label: "Bridged assets", value: formatInteger(stats.assets) },
          { label: "Bridge events", value: formatCompact(stats.events) },
        ]
      : []),
  ];

  return (
    <div className="relative overflow-hidden pt-16">
      <div aria-hidden className="glow" />
      <div aria-hidden className="grid-floor" />
      <div className="shell relative grid items-center gap-10 pb-10 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            <span aria-hidden className="size-2 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
            Open-source cross-chain protocol
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Move assets across chains, <span className="shimmer">verified twice.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Rosen Bridge uses Ergo as its hub. Watchers report every transfer and Guards verify it again before funds are released.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={links.app}>Launch app</ButtonLink>
            <ButtonLink href="#watchers" variant="secondary">
              Run a Watcher
            </ButtonLink>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <Bridge />
          <a href="#chains" className="text-sm text-muted hover:text-accent">
            See all supported chains →
          </a>
        </div>
      </div>
      <dl className="shell relative grid gap-4 pb-16 sm:grid-cols-3">
        {figures.map((figure) => (
          <div key={figure.label} className="flex flex-col-reverse rounded-2xl border border-line bg-surface/80 px-6 py-5 backdrop-blur">
            <dt className="text-sm text-muted">{figure.label}</dt>
            <dd className="text-3xl font-bold tabular-nums">{figure.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
