import type { HabityFitScreenshot } from "../../types/habityfit.types";
import { HabityFitSectionContent } from "../common/HabityFitSectionContent";
import { HabityFitScreenshotCard } from "./HabityFitScreenshotCard";

export function HabityFitScreenshots({
  screenshots,
}: {
  screenshots: HabityFitScreenshot[];
}) {
  if (screenshots.length === 0) return null;

  return (
    <section
      aria-labelledby="habityfit-screenshot"
      className="flex flex-col gap-6"
    >
      <HabityFitSectionContent
        title={"Interfaz"}
        description={"Capturas de pantalla"}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {screenshots.map((screenshot) => (
          <HabityFitScreenshotCard
            key={screenshot.id}
            screenshot={screenshot}
          />
        ))}
      </div>
    </section>
  );
}
