import type { HabityFitHero as HabityFitHeroContent } from "../../types/habityfit.types";
import { HabityFitHeroActions } from "./HabityFitHeroActions";

export function HabityFitHero({ hero }: { hero: HabityFitHeroContent }) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-5">
        <p className="text-eyebrow uppercase text-zinc-500 dark:text-zinc-400">
          {hero.eyebrow}
        </p>
        <h1
          id="habityfit-hero-title"
          className="text-display text-balance text-zinc-900 dark:text-zinc-50"
        >
          {hero.title}
        </h1>
        <p className="max-w-3xl text-pretty text-lead text-zinc-600 dark:text-zinc-400">
          {hero.subtitle}
        </p>

        {hero.badges.length > 0 && (
          <ul
            aria-label="Características de HabityFit"
            className="flex flex-wrap gap-2"
          >
            {hero.badges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-chip text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-400"
              >
                {badge}
              </li>
            ))}
          </ul>
        )}
      </div>

      <HabityFitHeroActions links={hero.links} />
    </header>
  );
}
