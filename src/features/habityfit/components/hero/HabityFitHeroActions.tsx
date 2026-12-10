import { ButtonAnchor } from "@/shared/components";
import type { HabityFitLinks } from "../../types/habityfit.types";

export function HabityFitHeroActions({ links }: { links: HabityFitLinks }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
      <ButtonAnchor
        href={links.apk}
        target="_blank"
        rel="noreferrer"
        variant="secondary"
      >
        Descarga APK
      </ButtonAnchor>

      <ButtonAnchor href={links.github} target="_blank" rel="noreferrer">
        Ver código fuente
      </ButtonAnchor>
    </div>
  );
}
