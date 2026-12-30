import { components } from "@/content/architecture";
import Overview from "../diagrams/Overview";
import { scenes } from "../diagrams/Scenes";
import Card from "../ui/Card";
import Section from "../ui/Section";

export default function Architecture() {
  return (
    <Section
      id="architecture"
      eyebrow="Architecture"
      title="An Ergo-centric bridge in layers"
      description="Watchers monitor each network and report valid bridge events. Guards process those reports and execute the required actions. Select a part of the map to read about it."
    >
      <Card className="!p-2 sm:!p-6">
        <Overview />
      </Card>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {components.map((item) => {
          const Scene = scenes[item.id];
          return (
            <div key={item.id} id={`arch-${item.id}`} className="group scroll-mt-20">
              <Card className="h-full transition-colors group-target:border-accent hover:border-muted">
                <Scene />
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </Card>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
