import { allocations, token, tokenUses } from "@/content/tokenomics";
import { formatInteger } from "@/lib/format";
import Card from "../ui/Card";
import Section from "../ui/Section";

export default function Tokenomics() {
  return (
    <Section
      id="tokenomics"
      eyebrow="Tokenomics"
      title={`${token.ticker}, the utility token`}
      description="Rosen is designed to bootstrap liquidity across multiple ecosystems."
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <Card>
          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-muted">Token</dt>
              <dd className="text-xl font-semibold">{token.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Max supply</dt>
              <dd className="text-xl font-semibold tabular-nums">{formatInteger(token.maxSupply)}</dd>
            </div>
          </dl>
          <ul className="mt-6 list-disc space-y-2 pl-4 text-sm text-muted marker:text-accent">
            {tokenUses.map((use) => (
              <li key={use}>{use}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <div aria-hidden className="flex h-4 overflow-hidden rounded-full">
            {allocations.map((item) => (
              <span key={item.name} style={{ width: `${item.percent}%`, background: item.color }} />
            ))}
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="py-2 pr-4 font-normal">Allocation</th>
                  <th className="py-2 pr-4 text-right font-normal">Share</th>
                  <th className="py-2 pr-4 text-right font-normal">Tokens</th>
                  <th className="py-2 font-normal">Distribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {allocations.map((item) => (
                  <tr key={item.name}>
                    <td className="py-3 pr-4">
                      <span aria-hidden className="mr-3 inline-block size-2.5 rounded-full" style={{ background: item.color }} />
                      {item.name}
                    </td>
                    <td className="py-3 pr-4 text-right tabular-nums">{item.percent}%</td>
                    <td className="py-3 pr-4 text-right tabular-nums">{formatInteger((token.maxSupply * item.percent) / 100)}</td>
                    <td className="py-3 text-muted">{item.distribution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Section>
  );
}
