import { motion, useReducedMotion } from "motion/react";
import { Trophy } from "lucide-react";
import { COMPETITIONS_DATA } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

export default function Competitions() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="competitions"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <SectionHeader eyebrow="Hackathons & Events" title="Competitions & Achievements" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {COMPETITIONS_DATA.map((comp, idx) => (
          <motion.div
            key={comp.name}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            <TiltCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#556B2F] bg-[#050505] text-[#39FF14] shadow-[0_0_12px_rgba(57,255,20,0.22)]">
                    <Trophy className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#39FF14]">
                    {comp.level}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{comp.name}</h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3]">{comp.context}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
