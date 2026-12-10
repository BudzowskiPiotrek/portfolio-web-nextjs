import { habityfitContent } from "../content/habityfit.content";
import { HabityFitHero } from "./hero/HabityFitHero";
import { HabityFitMaintenance } from "./maintenance/HabityFitMaintenance";
import { HabityFitScreenshots } from "./screenshots/HabityFitScreenshots";
import { HabityFitSolutions } from "./solutions/HabityFitSolutions";

export function HabityFitView() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 sm:gap-14 sm:py-14 lg:px-8 2xl:max-w-7xl">
      <section aria-labelledby="habityfit-hero-title">
        <HabityFitHero hero={habityfitContent.hero} />
      </section>

      <HabityFitSolutions solutions={habityfitContent.solutions} />

      <HabityFitScreenshots screenshots={habityfitContent.screenshots} />

      <HabityFitMaintenance maintenance={habityfitContent.maintenance} />
    </main>
  );
}
