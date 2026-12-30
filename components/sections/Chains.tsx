import type { CSSProperties } from "react";
import { chains } from "@/content/chains";
import Card from "../ui/Card";
import Section from "../ui/Section";

export default function Chains() {
  return (
    <Section id="chains" eyebrow="Supported chains" title="One bridge, many ecosystems">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {chains.map((chain) => (
          <li key={chain.name}>
            <Card className="flex h-full items-center gap-4 !p-4">
              <span
                aria-hidden
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-current text-lg font-bold text-[color-mix(in_srgb,var(--chain)_var(--chain-strength),var(--color-cream))]"
                style={{ "--chain": chain.color } as CSSProperties}
              >
                {chain.symbol}
              </span>
              <span>
                <span className="block font-semibold">{chain.name}</span>
                {chain.note && <span className="block text-xs text-muted">{chain.note}</span>}
              </span>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
