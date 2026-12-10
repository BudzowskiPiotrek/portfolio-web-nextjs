import type { HabityFitSolution } from "../../types/habityfit.types";
import { HabityFitSectionContent } from "../common/HabityFitSectionContent";
import { HabityFitSolutionCard } from "./HabityFitSolutionCard";

export function HabityFitSolutions({
  solutions,
}: {
  solutions: HabityFitSolution[];
}) {
  if (solutions.length === 0) return null;

  return (
    <section
      aria-labelledby="habityfit-solutions"
      className="flex flex-col gap-6"
    >
      <HabityFitSectionContent
        title={"Propuesta de valor"}
        description={"¿Qué problema resuelve?"}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {solutions.map((solution) => (
          <HabityFitSolutionCard key={solution.id} solution={solution} />
        ))}
      </div>
    </section>
  );
}
