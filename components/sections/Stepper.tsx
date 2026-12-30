"use client";

import { useState, type KeyboardEvent } from "react";
import { steps } from "@/content/steps";
import Card from "../ui/Card";

export default function Stepper() {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (selected + move + steps.length) % steps.length;
    setSelected(next);
    (event.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div role="tablist" aria-label="Verification steps" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex flex-col gap-2">
        {steps.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            id={`step-${index}`}
            aria-selected={index === selected}
            aria-controls="step-panel"
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
            className="flex items-center gap-4 rounded-xl border border-line px-4 py-3 text-left transition-colors hover:border-muted aria-selected:border-accent aria-selected:bg-surface"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-plum text-sm font-bold">{index + 1}</span>
            <span className="grow font-semibold">{item.title}</span>
            <span className="text-xs text-muted">{item.actor}</span>
          </button>
        ))}
      </div>
      <Card className="flex flex-col justify-center lg:p-10">
        <div role="tabpanel" id="step-panel" aria-labelledby={`step-${selected}`}>
          <p className="text-sm text-accent">
            Step {selected + 1} of {steps.length} · {step.actor}
          </p>
          <h3 className="mt-3 text-2xl font-bold">{step.title}</h3>
          <p className="mt-4 text-lg leading-relaxed">{step.summary}</p>
          <p className="mt-4 leading-relaxed text-muted">{step.detail}</p>
        </div>
      </Card>
    </div>
  );
}
