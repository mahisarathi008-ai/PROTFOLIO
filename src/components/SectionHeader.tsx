import { motion, useReducedMotion } from "motion/react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
}

export default function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
      className="mb-8"
    >
      <p className="mb-1.5 font-mono text-xs tracking-widest text-[#39FF14]">{eyebrow}</p>
      <h2 className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
        {title}
      </h2>
      <div className="mt-3 h-px w-24 bg-gradient-to-r from-[#39FF14] to-transparent" />
    </motion.div>
  );
}
