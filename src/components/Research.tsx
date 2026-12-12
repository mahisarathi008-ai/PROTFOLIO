import { Award, Calendar, FileText, Users } from "lucide-react";
import { PATENT_DATA } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

export default function Research() {
  const milestones = [
    { label: "Patent Application Filed", date: PATENT_DATA.filedDate },
    { label: "Official Publication", date: PATENT_DATA.publishedDate },
    { label: "Patent Office Journal", date: `No. ${PATENT_DATA.journalNumber}` },
  ];

  return (
    <section id="research" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Intellectual Property" title="Research & Innovation" />

      <TiltCard className="p-6 sm:p-8">
        {/* Header Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#556B2F]/60 pb-4 font-mono text-xs">
          <span className="inline-flex items-center gap-2 font-semibold text-[#39FF14]">
            <FileText className="h-4 w-4" />
            Published Indian Patent Application
          </span>
          <span className="text-white">
            Application No:{" "}
            <span className="font-bold text-[#39FF14] tabular-nums">
              {PATENT_DATA.applicationNumber}
            </span>
          </span>
        </div>

        {/* Patent Title */}
        <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white sm:text-2xl">
          {PATENT_DATA.title}
        </h3>

        {/* Role & Faculty Attribution */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#B3B3B3]">
          <span className="inline-flex items-center gap-1.5 text-[#39FF14]">
            <Award className="h-4 w-4" />
            {PATENT_DATA.role}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-[#39FF14]" />
            {PATENT_DATA.team}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Faculty Mentor: <span className="text-white">{PATENT_DATA.faculty}</span> (
            {PATENT_DATA.department})
          </span>
        </div>

        {/* Abstract */}
        <p className="mt-5 max-w-4xl text-base leading-relaxed text-[#B3B3B3]">
          {PATENT_DATA.description}
        </p>

        {/* Neon Green Publication Timeline */}
        <div className="mt-7 rounded-xl border border-[#556B2F]/70 bg-[#050505] p-5">
          <p className="mb-4 flex items-center gap-2 font-mono text-xs text-[#39FF14]">
            <Calendar className="h-3.5 w-3.5" />
            <span>Publication Timeline</span>
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {milestones.map((item, idx) => (
              <div key={item.label} className="relative flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#39FF14] shadow-[0_0_10px_#39FF14]" />
                <div>
                  <p className="font-mono text-xs text-[#B3B3B3]">
                    0{idx + 1}. {item.label}
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                    {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Innovation Tags */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {PATENT_DATA.highlights.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-[#556B2F] bg-[#050505] px-3 py-1.5 font-mono text-xs text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </TiltCard>
    </section>
  );
}
