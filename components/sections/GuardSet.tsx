import { guards } from "@/content/guards";
import Section from "../ui/Section";

export default function GuardSet() {
  return (
    <Section
      id="guard-set"
      eyebrow="Guard Set"
      title="Who secures the bridge"
      description="A federated group of entities manages the Rosen core through multisignature contracts and wallets."
    >
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {guards.map((guard) => (
          <li key={guard.name} className="text-center">
            <div className="flex h-28 items-center justify-center rounded-2xl border border-line bg-white p-5">
              <img src={`/assets/guardset/${guard.logo}`} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
            </div>
            <p className="mt-3 text-sm text-muted">{guard.name}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
