import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  MapPin,
  Users,
  X,
} from "lucide-react";
import { FEATURED_PROJECT } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedStage, setSelectedStage] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleLiveDemoClick = () => {
    if (FEATURED_PROJECT.liveDemoUrl) {
      window.open(FEATURED_PROJECT.liveDemoUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setPreviewOpen(true);
  };

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Engineering Build" title="Featured Projects" />

      <TiltCard className="p-6 sm:p-8">
        {/* Clean Unboxed Metadata Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#556B2F]/60 pb-4 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2 text-[#B3B3B3]">
            <span className="font-semibold text-[#39FF14]">{FEATURED_PROJECT.index}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#39FF14]" />
              {FEATURED_PROJECT.meta}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[#39FF14]">
            {FEATURED_PROJECT.technologies.map((tech, i) => (
              <span key={tech} className="inline-flex items-center gap-2">
                <span>{tech}</span>
                {i < FEATURED_PROJECT.technologies.length - 1 && (
                  <span className="text-[#556B2F]" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Project Title & Description */}
        <h3 className="mt-5 font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
          {FEATURED_PROJECT.title}
        </h3>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#B3B3B3]">
          {FEATURED_PROJECT.description}
        </p>

        {/* Interactive 6-Stage Pipeline Preview */}
        <div className="mt-7 rounded-xl border border-[#556B2F]/70 bg-[#050505] p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-[#39FF14]">
              Six-Stage Crowd Intelligence Flow
            </span>
            <span className="font-mono text-xs text-[#B3B3B3]">
              Select a stage to inspect workflow
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {FEATURED_PROJECT.stages.map((stage, idx) => {
              const active = selectedStage === idx;
              return (
                <button
                  key={stage.name}
                  type="button"
                  onClick={() => setSelectedStage(idx)}
                  className={`min-h-[42px] cursor-pointer rounded-lg border px-3 py-2 font-mono text-xs transition-all ${
                    active
                      ? "border-[#39FF14] bg-[#39FF14] font-bold text-black shadow-[0_0_14px_rgba(57,255,20,0.45)]"
                      : "border-[#556B2F] bg-[#1C1C1C] text-[#B3B3B3] hover:border-[#39FF14] hover:text-white"
                  }`}
                >
                  0{idx + 1}. {stage.name}
                </button>
              );
            })}
          </div>

          <div className="mt-4 border-t border-[#556B2F]/40 pt-3 font-mono text-xs leading-relaxed text-[#B3B3B3] sm:text-sm">
            <span className="font-semibold text-[#39FF14]">
              {FEATURED_PROJECT.stages[selectedStage].name}:
            </span>{" "}
            {FEATURED_PROJECT.stages[selectedStage].detail}
          </div>
        </div>

        {/* Additional Capabilities & Three Role Dashboards */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <p className="flex items-center gap-2 font-mono text-xs text-[#39FF14]">
              <MapPin className="h-4 w-4" />
              <span>Platform Capabilities</span>
            </p>
            <ul className="space-y-2.5 text-sm text-[#B3B3B3]">
              {FEATURED_PROJECT.additionalFeatures.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#39FF14]" />
                  <span className="text-white">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-xs text-[#39FF14]">
              <Layers className="h-4 w-4" />
              <span>Three Role-Based Dashboards</span>
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {FEATURED_PROJECT.dashboards.map((dash) => (
                <div
                  key={dash.role}
                  className="rounded-lg border border-[#556B2F]/70 bg-[#050505] p-3.5"
                >
                  <p className="font-mono text-xs font-semibold text-white">{dash.role}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B3B3B3]">{dash.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={FEATURED_PROJECT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#556B2F] bg-[#050505] px-5 py-2.5 font-mono text-xs font-semibold text-white transition-all hover:scale-[1.03] hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_16px_rgba(57,255,20,0.35)]"
          >
            <Github className="h-4 w-4" />
            GitHub Repository
          </a>

          <button
            type="button"
            onClick={handleLiveDemoClick}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#39FF14] px-5 py-2.5 font-mono text-xs font-bold text-black transition-all hover:scale-[1.03] hover:shadow-[0_0_20px_#39FF14]"
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </button>
        </div>
      </TiltCard>

      {/* Configurable Live Demo Preview Modal (when liveDemoUrl is null) */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="routeiq-demo-title"
              className="w-full max-w-2xl rounded-xl border border-[#39FF14] bg-[#1C1C1C] p-6 shadow-[0_0_32px_rgba(57,255,20,0.28)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#556B2F] pb-3">
                <div>
                  <p className="font-mono text-xs text-[#39FF14]">Interactive Architecture Preview</p>
                  <h4 id="routeiq-demo-title" className="mt-1 font-display text-lg font-bold text-white">
                    {FEATURED_PROJECT.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1.5 text-[#B3B3B3] hover:bg-[#050505] hover:text-[#39FF14]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-4 text-sm text-[#B3B3B3]">
                <p>
                  The external deployment URL for RouteIQ is configurable in{" "}
                  <code className="rounded bg-[#050505] px-1.5 py-0.5 font-mono text-xs text-[#39FF14]">
                    src/data/portfolioData.ts
                  </code>{" "}
                  (<code className="font-mono text-xs text-white">liveDemoUrl</code>).
                </p>

                <div className="rounded-lg border border-[#556B2F] bg-[#050505] p-4">
                  <p className="mb-2 font-mono text-xs text-[#39FF14]">
                    Included System Modules
                  </p>
                  <ul className="space-y-1.5 font-mono text-xs">
                    {FEATURED_PROJECT.dashboards.map((d) => (
                      <li key={d.role} className="text-white">
                        · {d.role}
                      </li>
                    ))}
                    <li className="text-[#B3B3B3]">
                      · Coverage: 32-District Tamil Nadu Map with Voice AI &amp; What-If Planner
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="min-h-[40px] cursor-pointer rounded-lg border border-[#556B2F] bg-[#050505] px-4 py-2 font-mono text-xs text-white hover:border-[#39FF14]"
                >
                  Close
                </button>
                <a
                  href={FEATURED_PROJECT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#39FF14] px-4 py-2 font-mono text-xs font-bold text-black hover:shadow-[0_0_16px_#39FF14]"
                >
                  <Github className="h-4 w-4" />
                  View Source on GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
