import { transferGuides } from "@/content/transfers";
import ButtonLink from "../ui/Button";
import Card from "../ui/Card";
import Section from "../ui/Section";

export default function Transfers() {
  return (
    <Section
      id="transfers"
      eyebrow="Using the bridge"
      title="How a transfer works for you"
      description="Ergo is the hub: assets arrive there as rTokens and can be sent back out to their own chain."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {transferGuides.map((guide) => (
          <Card key={guide.title} className="flex flex-col items-start">
            <h3 className="text-lg font-bold">{guide.title}</h3>
            <p className="text-sm text-accent">{guide.example}</p>
            <ol className="mt-5 grow list-decimal space-y-3 pl-5 text-sm leading-relaxed marker:text-muted">
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <ButtonLink href={guide.href} variant="secondary" className="mt-6">
              Full guide
            </ButtonLink>
          </Card>
        ))}
      </div>
    </Section>
  );
}
