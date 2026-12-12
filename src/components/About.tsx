import { motion, useReducedMotion } from "motion/react";
import { GraduationCap, Target, TerminalSquare } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Profile Summary" title="About Me" />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="rounded-xl border border-[#39FF14]/25 bg-[#101820]/72 p-6 backdrop-blur-md sm:p-8"
      >
        {/* Terminal Header Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#556B2F]/50 pb-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-[#39FF14]">
            <TerminalSquare className="h-4 w-4" />
            <span>sarathi-cm · summary.md</span>
          </div>
          <span className="text-[#A1A1AA]">
            {PROFILE.institution} · {PROFILE.batch}
          </span>
        </div>

        {/* Summary Text */}
        <p className="max-w-4xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {PROFILE.summary}
        </p>

        {/* Education, Interests & Goals Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#556B2F]/40 pt-7 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-xs text-[#00FF88]">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            <p className="font-semibold text-white">{PROFILE.degree}</p>
            <p className="text-sm text-[#A1A1AA]">
              {PROFILE.institution} ({PROFILE.batch}, {PROFILE.year})
            </p>
          </div>

          {PROFILE.interests.map((interest) => (
            <div key={interest.title} className="space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#00E5FF]">
                <Target className="h-3.5 w-3.5" />
                <span>Focus Domain</span>
              </div>
              <p className="font-semibold text-white">{interest.title}</p>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">{interest.detail}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
