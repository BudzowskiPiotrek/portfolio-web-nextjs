import type { HabityFitMaintenanceTimelineItem } from "../../types/habityfit.types";

export function HabityFitMaintenanceTimeline({
  timeline,
}: {
  timeline: HabityFitMaintenanceTimelineItem[];
}) {
  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {timeline.map((item, index) => (
        <li
          key={item.id}
          data-reveal="card"
          className="relative flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white/60 p-5 pl-12 dark:border-zinc-800 dark:bg-zinc-900/45"
        >
          <span
            aria-hidden="true"
            className="absolute left-5 top-6 h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-500"
          />

          {index < timeline.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -right-4 top-1/2 hidden h-px w-4 -translate-y-1/2 bg-zinc-300 dark:bg-zinc-700 sm:block"
            />
          )}

          <h3 className="text-eyebrow uppercase text-zinc-500 dark:text-zinc-400">
            {item.period}
          </h3>
          <p className="text-pretty text-lead font-medium text-zinc-900 dark:text-zinc-50">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
