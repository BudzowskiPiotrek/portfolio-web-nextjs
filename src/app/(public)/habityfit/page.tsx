import type { Metadata } from "next";
import { HabityFitView } from "@/features/habityfit";

export const metadata: Metadata = {
  title: "HabityFit",
  description:
    "Mi app de entrenamiento de fuerza, offline-first, para seguir rutinas, sesiones y progreso.",
};

export default function HabityFitPage() {
  return <HabityFitView />;
}
