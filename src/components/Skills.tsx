import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Cpu } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filterOptions = ["All", ...SKILL_CATEGORIES.map((c) => c.category)];
  const visibleCategories =
    selectedCategory === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.category === selectedCategory);

  const allChips = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name));

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader eyebrow="Capabilities & Stack" title="Technical Skills" />

        {/* Interactive Category Filter */}
        <div
          className="mb-8 flex flex-wrap gap-1.5 rounded-lg border border-[#39FF14]/30 bg-[#101820]/75 p-1 backdrop-blur-md"
          role="group"
          aria-label="Filter skills by category"
        >
          {filterOptions.map((option) => {
            const active = selectedCategory === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedCategory(option)}
                className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "bg-[#39FF14] font-bold text-black shadow-[0_0_12px_rgba(57,255,20,0.4)]"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleCategories.map((cat, catIdx) => (
          <motion.div
            key={cat.category}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: catIdx * 0.05 }}
          >
            <TiltCard className="h-full p-6">
              <div className="mb-5 flex items-center justify-between border-b border-[#556B2F]/50 pb-3">
                <h3 className="font-display text-lg font-bold text-white">{cat.category}</h3>
                <span className="font-mono text-xs text-[#00FF88]">{cat.focusLabel}</span>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, idx) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-white">{skill.name}</span>
                      <span className="font-mono text-xs text-[#A1A1AA]">{skill.tier}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#556B2F]/60 bg-[#050505]">
                      <motion.div
                        initial={
                          prefersReducedMotion ? { width: `${skill.barWidth}%` } : { width: 0 }
                        }
                        whileInView={{ width: `${skill.barWidth}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, delay: idx * 0.06, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-[#556B2F] via-[#39FF14] to-[#00FF88] shadow-[0_0_10px_rgba(57,255,20,0.65)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Interactive Skill Chip Index */}
      <div className="mt-6 rounded-xl border border-[#39FF14]/25 bg-[#101820]/72 p-6 backdrop-blur-md">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#39FF14]">
          <Cpu className="h-4 w-4" />
          <span>Core Technology Index</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {allChips.map((chip) => (
            <span
              key={chip}
              className="rounded-lg border border-[#39FF14]/25 bg-[#050505]/80 px-3.5 py-1.5 font-mono text-xs text-white transition-all hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_12px_rgba(57,255,20,0.4)]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
