import { Callout, FlowArrow } from "@/shared/components";
import type { HabityFitMaintenance as HabityFitMaintenanceContent } from "../../types/habityfit.types";
import { HabityFitSectionContent } from "../common/HabityFitSectionContent";
import { HabityFitMaintenanceStepCard } from "./HabityFitMaintenanceStepCard";
import { HabityFitMaintenanceTimeline } from "./HabityFitMaintenanceTimeline";

export function HabityFitMaintenance({
  maintenance,
}: {
  maintenance: HabityFitMaintenanceContent;
}) {
  if (maintenance.steps.length === 0) return null;

  return (
    <section
      aria-labelledby="habityfit-maintenance-title"
      className="flex flex-col gap-6"
    >
      <HabityFitSectionContent
        title={maintenance.eyebrow}
        description={maintenance.title}
        titleId="habityfit-maintenance-title"
      />

      {maintenance.timeline.length > 0 && (
        <HabityFitMaintenanceTimeline timeline={maintenance.timeline} />
      )}

      <ol className="flex flex-col lg:flex-row lg:items-stretch">
        {maintenance.steps.map((step, index) => {
          const isLast = index === maintenance.steps.length - 1;

          return (
            <li
              key={step.id}
              className="flex min-w-0 flex-col items-stretch lg:flex-1 lg:flex-row lg:items-stretch"
            >
              <HabityFitMaintenanceStepCard step={step} index={index} />

              <FlowArrow isLast={isLast} />
            </li>
          );
        })}
      </ol>

      <Callout>{maintenance.closing}</Callout>
    </section>
  );
}
