import { Check, Circle, LoaderCircle } from "lucide-react";
import { roadmap } from "@/content/roadmap";
import Card from "../ui/Card";
import Section from "../ui/Section";

const icons = { Shipped: Check, Building: LoaderCircle, Next: Circle } as const;

export default function Roadmap() {
  return (
    <Section id="roadmap" eyebrow="Roadmap" title="Where the bridge is going">
      <div className="grid gap-4 lg:grid-cols-3">
        {roadmap.map((column) => {
          const Icon = icons[column.title as keyof typeof icons];
          return (
            <Card key={column.title}>
              <h3 className="text-lg font-bold">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
