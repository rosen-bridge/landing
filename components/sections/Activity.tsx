import { ArrowRight } from "lucide-react";
import { chainName } from "@/content/chains";
import { links } from "@/content/links";
import { formatCompact, formatDate } from "@/lib/format";
import type { BridgeStats } from "@/lib/stats";
import ButtonLink from "../ui/Button";
import Section from "../ui/Section";

export default function Activity({ stats }: { stats: BridgeStats | null }) {
  if (!stats?.transfers.length) return null;

  return (
    <Section id="activity" eyebrow="Activity" title="Recent completed transfers" description={`As of ${formatDate(stats.updatedAt)}.`}>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {stats.transfers.map((transfer) => (
          <li key={transfer.id}>
            <a
              href={`${links.events}/${transfer.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="grid gap-1 px-6 py-4 text-sm hover:bg-line/30 sm:grid-cols-[1fr_1.5fr_auto] sm:items-center sm:gap-6"
            >
              <span className="font-semibold tabular-nums">
                {formatCompact(transfer.amount)} {transfer.token}
              </span>
              <span className="flex items-center gap-2 text-muted">
                {chainName(transfer.from)}
                <ArrowRight aria-label="to" className="size-4 text-accent" />
                {chainName(transfer.to)}
              </span>
              <span className="text-muted">{formatDate(transfer.date)}</span>
            </a>
          </li>
        ))}
      </ul>
      <ButtonLink href={links.events} variant="secondary" className="mt-8">
        All events
      </ButtonLink>
    </Section>
  );
}
