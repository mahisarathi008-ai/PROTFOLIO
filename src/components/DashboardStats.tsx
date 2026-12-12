import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { DASHBOARD_STATS } from "../data/portfolioData";
import TiltCard from "./TiltCard";

interface AnimatedNumberProps {
  value: number;
  decimals: number;
  suffix: string;
}

function AnimatedNumber({ value, decimals, suffix }: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const duration = 1000;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, prefersReducedMotion]);

  return (
    <span ref={ref} className="font-display text-3xl font-bold text-white tabular-nums sm:text-4xl">
      {displayValue.toFixed(decimals)}
      {suffix && <span className="ml-0.5 text-lg text-[#39FF14]">{suffix}</span>}
    </span>
  );
}

export default function DashboardStats() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Academic and Technical Metrics"
      className="relative z-10 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {DASHBOARD_STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
          >
            <TiltCard className="flex h-full flex-col justify-between p-5">
              <div>
                <p className="font-mono text-xs text-[#39FF14]">{stat.techLabel}</p>
                <div className="mt-3">
                  <AnimatedNumber
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-2 font-sans text-sm font-medium text-[#B3B3B3]">{stat.label}</p>
              </div>

              {/* Neon Green Progress Indicator */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full border border-[#556B2F]/60 bg-[#050505]">
                <motion.div
                  initial={prefersReducedMotion ? { width: `${stat.progress}%` } : { width: 0 }}
                  whileInView={{ width: `${stat.progress}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.75, delay: idx * 0.06, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-[#556B2F] to-[#39FF14] shadow-[0_0_8px_#39FF14]"
                />
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
