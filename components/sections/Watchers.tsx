import { links } from "@/content/links";
import { watcherSteps } from "@/content/watchers";
import ButtonLink from "../ui/Button";
import Card from "../ui/Card";
import Section from "../ui/Section";

export default function Watchers() {
  return (
    <Section
      id="watchers"
      eyebrow="Watchers"
      title="Anyone can become a Watcher"
      description="Help expand and audit the bridge. Each chain has its own set of Watchers, working together as a cross-chain oracle."
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {watcherSteps.map((step, index) => (
          <li key={step.title}>
            <Card className="h-full">
              <span className="text-4xl font-bold text-accent">{index + 1}</span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </Card>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={links.watcherGuide}>Setup guide</ButtonLink>
        <ButtonLink href={links.watcherRepo} variant="secondary">
          Watcher source
        </ButtonLink>
      </div>
    </Section>
  );
}
