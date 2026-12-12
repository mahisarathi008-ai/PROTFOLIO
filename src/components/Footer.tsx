import { ArrowUp, Github, Linkedin, Mail, Phone } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const socialLinks = [
    { href: PROFILE.github, icon: Github, label: "GitHub", external: true },
    { href: PROFILE.linkedin, icon: Linkedin, label: "LinkedIn", external: true },
    { href: `mailto:${PROFILE.email}`, icon: Mail, label: "Email", external: false },
    { href: `tel:${PROFILE.phone}`, icon: Phone, label: "Phone", external: false },
  ];

  return (
    <footer className="relative z-10 border-t border-[#39FF14]/25 bg-[#050505]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[#A1A1AA]">
          © 2026 Sarathi C M. All Rights Reserved.
        </p>

        <div className="flex items-center gap-3">
          {socialLinks.map(({ href, icon: Icon, label, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#39FF14]/25 bg-[#101820]/75 text-[#A1A1AA] transition-all hover:scale-[1.05] hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_16px_rgba(57,255,20,0.45)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#39FF14]/25 bg-[#101820]/75 px-3 font-mono text-xs text-white transition-all hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_16px_rgba(57,255,20,0.4)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
