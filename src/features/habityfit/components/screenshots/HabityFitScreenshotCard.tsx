import type { HabityFitScreenshot } from "../../types/habityfit.types";

export function HabityFitScreenshotCard({
  screenshot,
}: {
  screenshot: HabityFitScreenshot;
}) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/45">
      <div className="w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800/60">
        <img
          src={screenshot.imageUrl}
          alt={screenshot.title}
          className="w-full h-auto object-contain"
          loading="lazy"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          {screenshot.title}
        </h2>
        <p className="text-justify text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {screenshot.description}
        </p>
      </div>
    </article>
  );
}
