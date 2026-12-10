interface HabityFitSectionContentProps {
  title: string;
  description: string;
  titleId?: string;
}

export function HabityFitSectionContent({
  title,
  description,
  titleId,
}: HabityFitSectionContentProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        {title}
      </p>
      <h2
        id={titleId}
        className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl"
      >
        {description}
      </h2>
    </div>
  );
}
