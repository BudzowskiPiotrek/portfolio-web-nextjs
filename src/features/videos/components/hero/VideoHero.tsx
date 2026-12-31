import type { VideoHero } from "../../types/videos.types";
import { VideoHeroActions } from "./VideoHeroActions";

export function VideoHero({ hero }: { hero: VideoHero }) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-5">
        <p className="text-eyebrow uppercase text-zinc-500 dark:text-zinc-400">
          {hero.eyebrow}
        </p>
        <h1 className="text-display text-balance text-zinc-900 dark:text-zinc-50">
          {hero.title}
        </h1>
        <p className="max-w-3xl text-pretty text-lead text-zinc-600 dark:text-zinc-400">
          {hero.description}
        </p>
      </div>

      <VideoHeroActions links={hero.links} />
    </header>
  );
}
