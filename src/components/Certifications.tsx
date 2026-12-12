import { motion, useReducedMotion } from "motion/react";
import { Award } from "lucide-react";
import { CERTIFICATIONS_DATA } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

export default function Certifications() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <SectionHeader eyebrow="Credentials & Coursework" title="Certifications & Learning" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS_DATA.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, delay: idx * 0.04 }}
          >
            <TiltCard className="flex h-full flex-col justify-between p-5">
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#39FF14]">{cert.category}</span>
                  <Award className="h-5 w-5 shrink-0 text-[#39FF14]" />
                </div>
                <h3 className="font-display text-base font-bold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <p className="mt-4 border-t border-[#556B2F]/40 pt-3 font-mono text-xs text-[#B3B3B3]">
                Issued by {cert.issuer}
              </p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
