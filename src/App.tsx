import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import DigitalTerrainBackground from "./components/DigitalTerrainBackground";
import Navbar, { NAV_ITEMS } from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import DashboardStats from "./components/DashboardStats";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Competitions from "./components/Competitions";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("hero");
  const [isLoading, setIsLoading] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsLoading(false);
      return;
    }
    const timer = window.setTimeout(() => setIsLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#A1A1AA]">
      {/* Animated Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-4"
            aria-label="Loading portfolio"
          >
            <div className="w-56 space-y-3 text-center">
              <p className="font-display text-lg font-bold tracking-widest text-white">
                SARATHI<span className="text-[#39FF14]"> C M</span>
              </p>
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#101820]">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="h-full w-full bg-[#39FF14] shadow-[0_0_12px_#39FF14]"
                />
              </div>
              <p className="font-mono text-xs text-[#00FF88]">Initializing 3D Terrain</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DigitalTerrainBackground />
      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <Hero />
        <About />
        <DashboardStats />
        <Skills />
        <Projects />
        <Research />
        <Experience />
        <Certifications />
        <Competitions />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
