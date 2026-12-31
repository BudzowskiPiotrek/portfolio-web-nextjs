"use client";

import { AuthProvider } from "@/features/auth";
import { ThemeProvider } from "@/shared/theme/context/ThemeContext";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ScrollReveal />
        {children}
      </AuthProvider>
    </ThemeProvider>
  );
}
