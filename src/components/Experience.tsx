import { motion, useReducedMotion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_DATA } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <SectionHeader eyebrow="Industry Training" title="Professional Experience" />

      <div className="relative pl-7 sm:pl-10">
        {/* Animated Vertical Timeline Spine */}
        <motion.div
          initial={prefersReducedMotion ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
          className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#39FF14] via-[#556B2F] to-transparent sm:left-3"
          aria-hidden="true"
        />

        {EXPERIENCE_DATA.map((exp, idx) => (
          <motion.div
            key={`${exp.company}-${exp.duration}`}
            initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="relative"
          >
            {/* Timeline Node */}
            <span
              className="absolute -left-[27px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#39FF14] bg-[#050505] shadow-[0_0_12px_#39FF14] sm:-left-[35px]"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#39FF14]" />
            </span>

            <TiltCard className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#556B2F]/50 pb-4 sm:flex-row sm:items-start">
                <div>
                  <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-white sm:text-xl">
                    <Briefcase className="h-5 w-5 shrink-0 text-[#39FF14]" />
                    <span>{exp.position}</span>
                  </h3>
                  <p className="mt-1.5 font-mono text-sm font-semibold text-[#39FF14]">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 font-mono text-xs text-[#B3B3B3] sm:items-end">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-[#39FF14]" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#39FF14]" />
                    {exp.location} · {exp.mode}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#B3B3B3] sm:text-base">
                {exp.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39FF14]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
