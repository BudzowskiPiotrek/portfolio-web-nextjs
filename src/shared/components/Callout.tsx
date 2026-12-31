import { ComponentProps } from "react";

type CalloutProps = ComponentProps<"p">;

export function Callout({ className = "", children, ...props }: CalloutProps) {
  return (
    <p
      className={`rounded-2xl border-l-4 border-zinc-400 bg-white/60 px-5 py-4 text-pretty text-lead font-medium text-zinc-900 dark:border-zinc-500 dark:bg-zinc-900/45 dark:text-zinc-50 ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}
