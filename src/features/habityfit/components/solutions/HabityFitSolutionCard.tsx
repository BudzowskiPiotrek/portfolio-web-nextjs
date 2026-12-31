import type { HabityFitSolution } from "../../types/habityfit.types";

export function HabityFitSolutionCard({
  solution,
}: {
  solution: HabityFitSolution;
}) {
  return (
    <article
      data-reveal="card"
      className="card-interactive flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white/60 p-5 dark:border-zinc-800 dark:bg-zinc-900/45"
    >
      <h3 className="text-title text-balance text-zinc-900 dark:text-zinc-50">
        {solution.title}
      </h3>
      <p className="text-pretty text-body text-zinc-600 dark:text-zinc-400">
        {solution.description}
      </p>
    </article>
  );
}
