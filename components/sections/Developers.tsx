import { developerResources } from "@/content/developers";
import IconCard from "../ui/IconCard";
import Section from "../ui/Section";

export default function Developers() {
  return (
    <Section id="developers" eyebrow="Developers" title="Build with Rosen">
      <div className="grid gap-4 md:grid-cols-3">
        {developerResources.map(({ cta, href, ...resource }) => (
          <IconCard key={resource.title} {...resource}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="mt-6 text-sm font-semibold text-accent hover:text-sand">
              {cta} →
            </a>
          </IconCard>
        ))}
      </div>
    </Section>
  );
}
