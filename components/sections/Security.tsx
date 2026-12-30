import { securityLayers } from "@/content/security";
import IconCard from "../ui/IconCard";
import Section from "../ui/Section";

export default function Security() {
  return (
    <Section
      id="security"
      eyebrow="Security"
      title="Layered protection"
      description="Bridges are attractive targets. Rosen limits what any single participant, key or bug can do."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {securityLayers.map((layer) => (
          <IconCard key={layer.title} {...layer} />
        ))}
      </div>
    </Section>
  );
}
