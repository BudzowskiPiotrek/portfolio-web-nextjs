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
      <p className="text-eyebrow uppercase text-zinc-500 dark:text-zinc-400">
        {title}
      </p>
      <h2
        id={titleId}
        className="text-heading text-balance text-zinc-900 dark:text-zinc-50"
      >
        {description}
      </h2>
    </div>
  );
}
