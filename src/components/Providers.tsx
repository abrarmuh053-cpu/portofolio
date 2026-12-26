"use client";

import React from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { SoundProvider } from "@/context/SoundContext";
import { ThemeProvider } from "@/context/ThemeContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SoundProvider>{children}</SoundProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
