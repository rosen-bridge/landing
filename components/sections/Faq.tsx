import { Plus } from "lucide-react";
import { faq } from "@/content/faq";
import Section from "../ui/Section";

export default function Faq() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Common questions">
      <div className="max-w-3xl divide-y divide-line border-y border-line">
        {faq.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus aria-hidden className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
