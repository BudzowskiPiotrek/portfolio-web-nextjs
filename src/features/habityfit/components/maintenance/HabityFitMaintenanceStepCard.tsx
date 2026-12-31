import type { HabityFitMaintenanceStep } from "../../types/habityfit.types";

export function HabityFitMaintenanceStepCard({
  step,
  index,
}: {
  step: HabityFitMaintenanceStep;
  index: number;
}) {
  const borderClass = step.human
    ? "border-2 border-zinc-400 dark:border-zinc-500"
    : "border border-zinc-200 dark:border-zinc-800";

  return (
    <article
      data-reveal="card"
      className={`flex min-w-0 flex-1 flex-col gap-3 rounded-2xl bg-white/60 p-5 dark:bg-zinc-900/45 ${borderClass}`}
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-chip text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
        >
          {index + 1}
        </span>
        <h3 className="text-title text-balance text-zinc-900 dark:text-zinc-50">
          {step.title}
        </h3>
      </div>

      <p className="hyphens-auto text-pretty text-body text-zinc-600 dark:text-zinc-400">
        {step.description}
      </p>
    </article>
  );
}
