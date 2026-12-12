import { lazy, Suspense, useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Download, GraduationCap, Mail } from "lucide-react";
import {
  CERTIFICATIONS_DATA,
  COMPETITIONS_DATA,
  EXPERIENCE_DATA,
  FEATURED_PROJECT,
  PATENT_DATA,
  PROFILE,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

const HeroScene3D = lazy(() => import("./HeroScene3D"));

function OwnerPortraitEmblem() {
  return (
    <svg
      viewBox="0 0 180 180"
      className="h-full w-full bg-[#0a0d0a]"
      role="img"
      aria-label="Sarathi C M geometric emblem"
    >
      <defs>
        <radialGradient id="portraitCore" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#39FF14" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <circle cx="90" cy="90" r="88" fill="url(#portraitCore)" />
      <circle
        cx="90"
        cy="90"
        r="74"
        fill="none"
        stroke="#556B2F"
        strokeWidth="1.5"
        strokeDasharray="6 4"
      />
      <circle cx="90" cy="68" r="24" fill="none" stroke="#39FF14" strokeWidth="2.5" />
      <path
        d="M44 144 C44 112, 136 112, 136 144"
        fill="none"
        stroke="#39FF14"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="90"
        y="74"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontFamily="Orbitron, sans-serif"
        fontWeight="700"
      >
        SCM
      </text>
    </svg>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [typedText, setTypedText] = useState(prefersReducedMotion ? PROFILE.tagline : "");
  const [imgFailed, setImgFailed] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(PROFILE.tagline);
      return;
    }

    let index = 0;
    const full = PROFILE.tagline;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(full.slice(0, index));
      if (index >= full.length) {
        window.clearInterval(timer);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const handleDownloadResume = () => {
    const skillLines = SKILL_CATEGORIES.map(
      (cat) => `- ${cat.category}: ${cat.skills.map((s) => s.name).join(", ")}`
    ).join("\n");

    const certLines = CERTIFICATIONS_DATA.map((c) => `- ${c.title} (${c.issuer})`).join("\n");
    const compLines = COMPETITIONS_DATA.map((c) => `- ${c.name} — ${c.level}`).join("\n");

    const resumeText = [
      "============================================================",
      `${PROFILE.name}`,
      PROFILE.tagline,
      `${PROFILE.degree} | ${PROFILE.institution} | ${PROFILE.batch} (${PROFILE.year})`,
      "============================================================",
      "",
      `Email: ${PROFILE.email}`,
      `Phone: ${PROFILE.phone}`,
      `LinkedIn: ${PROFILE.linkedin}`,
      `GitHub: ${PROFILE.github}`,
      "",
      "SUMMARY",
      PROFILE.summary,
      "",
      "TECHNICAL SKILLS",
      skillLines,
      "",
      "FEATURED PROJECT",
      `${FEATURED_PROJECT.title} (${FEATURED_PROJECT.meta})`,
      FEATURED_PROJECT.description,
      `Technologies: ${FEATURED_PROJECT.technologies.join(", ")}`,
      `Repository: ${FEATURED_PROJECT.githubUrl}`,
      "",
      "RESEARCH & PATENT",
      PATENT_DATA.title,
      `Application No: ${PATENT_DATA.applicationNumber} | Filed: ${PATENT_DATA.filedDate} | Published: ${PATENT_DATA.publishedDate}`,
      `Role: ${PATENT_DATA.role} (${PATENT_DATA.team}, ${PATENT_DATA.faculty}, ${PATENT_DATA.department})`,
      PATENT_DATA.description,
      "",
      "EXPERIENCE",
      `${EXPERIENCE_DATA[0].position} — ${EXPERIENCE_DATA[0].company}, ${EXPERIENCE_DATA[0].location}`,
      `${EXPERIENCE_DATA[0].duration} (${EXPERIENCE_DATA[0].mode})`,
      ...EXPERIENCE_DATA[0].points.map((pt) => `- ${pt}`),
      "",
      "CERTIFICATIONS",
      certLines,
      "",
      "COMPETITIONS",
      compLines,
      "",
    ].join("\n");

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Sarathi_CM_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[calc(100vh-64px)] items-center py-12 lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Permanent Owner Portrait + Identity + Actions */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
          className="z-10 lg:col-span-7"
        >
          <div className="mb-7 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {/* Permanent Circular Profile Frame — No upload / replacement controls */}
            <motion.div
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { scale: 1.04, rotateY: 6, rotateX: -4 }
              }
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-28 w-28 shrink-0 rounded-full border-2 border-[#556B2F] p-1 shadow-[0_0_26px_rgba(57,255,20,0.34),0_0_48px_rgba(0,255,136,0.14)] ring-1 ring-[#00FF88]/50 sm:h-32 sm:w-32"
            >
              <div className="h-full w-full overflow-hidden rounded-full bg-[#101820]">
                {!imgFailed ? (
                  <img
                    src={PROFILE.profileImagePath}
                    alt="Sarathi C M"
                    onError={() => setImgFailed(true)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <OwnerPortraitEmblem />
                )}
              </div>
            </motion.div>

            <div>
              <p className="font-mono text-xs tracking-wider text-[#00FF88]">
                {PROFILE.degree} · {PROFILE.year}
              </p>
              <h1
                className="mt-1.5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: "balance" }}
              >
                {PROFILE.name}
              </h1>
            </div>
          </div>

          {/* Typing Tagline */}
          <div className="min-h-[3.25rem] font-mono text-sm leading-relaxed text-[#39FF14] sm:text-base">
            <span>{typedText}</span>
            {!prefersReducedMotion && (
              <span
                className="ml-1 inline-block h-4 w-2 animate-pulse bg-[#39FF14] align-middle"
                aria-hidden="true"
              />
            )}
          </div>

          {/* Academic Details */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#A1A1AA] sm:text-sm">
            <GraduationCap className="h-4 w-4 shrink-0 text-[#00E5FF]" />
            <span>{PROFILE.degree}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.institution}</span>
            <span aria-hidden="true">·</span>
            <span>
              {PROFILE.batch} | {PROFILE.year}
            </span>
          </div>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#39FF14] px-6 py-2.5 font-mono text-sm font-bold text-black transition-all hover:scale-[1.03] hover:shadow-[0_0_20px_#39FF14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#39FF14]/45 bg-[#101820]/75 px-6 py-2.5 font-mono text-sm font-semibold text-white backdrop-blur-sm transition-all hover:scale-[1.03] hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_18px_rgba(57,255,20,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#556B2F] bg-[#050505]/75 px-5 py-2.5 font-mono text-sm font-medium text-[#A1A1AA] backdrop-blur-sm transition-all hover:scale-[1.03] hover:border-[#00FF88] hover:text-[#00FF88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Hero Viewport (no backdrop-blur over WebGL) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65 }}
          className="relative h-[340px] w-full sm:h-[420px] lg:col-span-5 lg:h-[480px]"
        >
          <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#39FF14]/35 bg-[#101820]/45 shadow-[0_0_24px_rgba(0,255,136,0.08)]">
            <div className="flex items-center justify-between border-b border-[#556B2F]/60 bg-[#050505]/70 px-4 py-2.5 font-mono text-xs text-[#A1A1AA]">
              <span className="text-[#39FF14]">Interactive 3D Core</span>
              <span className="text-[#00E5FF]">Move cursor to rotate</span>
            </div>
            <div className="relative flex-1">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#A1A1AA]">
                    Loading 3D viewport...
                  </div>
                }
              >
                <HeroScene3D mouseRef={mouseRef} />
              </Suspense>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
