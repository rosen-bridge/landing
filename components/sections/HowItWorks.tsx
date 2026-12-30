import { features } from "@/content/features";
import IconCard from "../ui/IconCard";
import Section from "../ui/Section";
import Stepper from "./Stepper";

export default function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="How it works"
      title="Six checks between lock and release"
      description="Watchers focus on monitoring and transparent reporting. Guards focus on security and executing payments."
    >
      <Stepper />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <IconCard key={feature.title} {...feature} />
        ))}
      </div>
    </Section>
  );
}
