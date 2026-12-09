import { useId, useState } from "react";
import { demos } from "@/data/tutorial-demos";

export function TutorialDemo({ kind }: { kind: keyof typeof demos }): React.ReactElement {
  const [choice, setChoice] = useState<number | null>(null);
  const id = useId();
  const [question, options, outcomes] = demos[kind];
  return (
    <fieldset className="surface-card my-7 rounded-2xl p-5">
      <legend className="px-2 font-display font-semibold text-ink">Try it · {question}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option, index) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-ink"
          >
            <input
              type="radio"
              name={id}
              checked={choice === index}
              onChange={() => setChoice(index)}
            />
            {option}
          </label>
        ))}
      </div>
      <p className="mt-4 min-h-12 text-ink-muted" aria-live="polite">
        {choice === null ? "Pick a scenario to see the result." : outcomes[choice]}
      </p>
    </fieldset>
  );
}
