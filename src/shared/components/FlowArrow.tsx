interface FlowArrowProps {
  isLast?: boolean;
  className?: string;
}

export function FlowArrow({ isLast = false, className = "" }: FlowArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center py-2 text-xl font-semibold text-zinc-400 dark:text-zinc-600 lg:w-8 lg:py-0 ${
        isLast ? "hidden lg:flex lg:invisible" : ""
      } ${className}`}
    >
      <span className="lg:hidden">↓</span>
      <span className="hidden lg:inline">→</span>
    </span>
  );
}
