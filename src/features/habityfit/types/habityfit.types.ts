export interface HabityFitLinks {
  apk: string;
  github: string;
}

export interface HabityFitHero {
  eyebrow: string;
  title: string;
  subtitle: string;
  badges: string[];
  links: HabityFitLinks;
}

export interface HabityFitScreenshot {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  width: number;
  height: number;
}

export interface HabityFitSolution {
  id: string;
  title: string;
  description: string;
}

export interface HabityFitMaintenanceTimelineItem {
  id: string;
  period: string;
  description: string;
}

export interface HabityFitMaintenanceStep {
  id: string;
  title: string;
  description: string;
  human: boolean;
}

export interface HabityFitMaintenance {
  eyebrow: string;
  title: string;
  timeline: HabityFitMaintenanceTimelineItem[];
  steps: HabityFitMaintenanceStep[];
  closing: string;
}

export interface HabityFitContent {
  hero: HabityFitHero;
  screenshots: HabityFitScreenshot[];
  solutions: HabityFitSolution[];
  maintenance: HabityFitMaintenance;
}
