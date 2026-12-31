import type { CvProfile } from "../../types/cv.types";

export function CvIdentity({ profile }: { profile: CvProfile }) {
  return (
    <div className="flex max-w-4xl flex-col gap-5">
      <p className="text-eyebrow uppercase text-zinc-500 dark:text-zinc-400">
        Cv &amp; Experiencia
      </p>

      <div className="flex flex-col gap-3">
        <h1
          id="cv-hero-title"
          className="text-display text-balance text-zinc-900 dark:text-zinc-50"
        >
          {profile.fullName}
        </h1>
        <p className="text-subtitle uppercase text-zinc-500 dark:text-zinc-400">
          {profile.role}
        </p>
      </div>

      <p className="max-w-3xl text-pretty text-lead text-zinc-600 dark:text-zinc-400">
        {profile.summary}
      </p>
    </div>
  );
}
