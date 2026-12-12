import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Terminal, X } from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "competitions", label: "Competitions" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#556B2F]/70 bg-[#050505]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("hero");
          }}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#556B2F] bg-[#1C1C1C] text-[#39FF14] transition-all group-hover:border-[#39FF14] group-hover:shadow-[0_0_12px_rgba(57,255,20,0.45)]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-bold tracking-wider text-white">
            SARATHI<span className="text-[#39FF14]"> C M</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative shrink-0 whitespace-nowrap px-2.5 py-2 font-mono text-xs tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-[#39FF14] ${
                  isActive
                    ? "text-[#39FF14]"
                    : "text-[#B3B3B3] hover:text-white hover:drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    className="absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-[#39FF14] shadow-[0_0_10px_#39FF14]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#556B2F] bg-[#1C1C1C] text-[#39FF14] transition-colors hover:border-[#39FF14] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#556B2F]/60 bg-[#050505]/95 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5 px-4 py-3 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`min-h-[44px] flex items-center rounded-lg border px-3 py-2 font-mono text-xs transition-colors ${
                      isActive
                        ? "border-[#39FF14] bg-[#1C1C1C] text-[#39FF14]"
                        : "border-transparent text-[#B3B3B3] hover:border-[#556B2F] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
