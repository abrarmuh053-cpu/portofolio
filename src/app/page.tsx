"use client";

import React, { useCallback, useRef, useState } from "react";
import CustomCursor from "@/components/ui/CustomCursor";
import CommandPalette from "@/components/ui/CommandPalette";
import InteractiveTerminal from "@/components/ui/InteractiveTerminal";
import IntroPreloader from "@/components/ui/IntroPreloader";
import Toast from "@/components/ui/Toast";
import ScrollToTopRing from "@/components/ui/ScrollToTopRing";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ProjectModal from "@/components/ui/ProjectModal";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessFaqSection from "@/components/sections/ProcessFaqSection";
import AboutSection from "@/components/sections/AboutSection";
import MetricsSection from "@/components/sections/MetricsSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import ContributionSection from "@/components/sections/ContributionSection";
import ContactSection from "@/components/sections/ContactSection";
import type { ProjectItem } from "@/data/portfolio";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [prefilledTopic, setPrefilledTopic] = useState("");
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-300">
      <IntroPreloader />
      <div aria-hidden className="studio-grain" />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <main>
        <HeroSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <TestimonialsSection />
        <ServicesSection onSelectTopic={setPrefilledTopic} />
        <ProcessFaqSection />
        <AboutSection />
        <MetricsSection />
        <CertificatesSection />
        <ContributionSection />
      </main>
      <ContactSection prefilledTopic={prefilledTopic} onNotify={notify} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onToggleOpen={() => setCommandOpen((v) => !v)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onSelectProject={setSelectedProject}
        onNotify={notify}
      />
      <InteractiveTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleOpen={() => setTerminalOpen((v) => !v)}
        onNotify={notify}
      />
      <ScrollToTopRing />
      <Toast message={toastMsg} />
    </div>
  );
}
