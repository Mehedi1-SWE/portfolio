"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Language = "EN" | "PT" | "FR" | "ES";
type ExperienceRecord = {
  _id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  location?: string;
  responsibilities?: string[];
  translations?: Partial<Record<"PT" | "FR" | "ES", Record<string, string | string[]>>>;
};
type TimelineItem = { id: string; date: string; title: string; organization: string; description: string; education?: boolean };

const fallbackTimeline: TimelineItem[] = [
  { id: "goinnovior", date: "2026 — PRESENT", title: "MERN Stack Developer Intern", organization: "Goinnovior Limited", description: "Contributing to full-stack web application development with MongoDB, Express.js, React.js and Node.js. Working on responsive interfaces, API integration, testing and deployment workflows using modern development tools." },
  { id: "mrs-engineering", date: "2025 — 2026", title: "IT & Support", organization: "MRS Engineering", description: "Delivered technical support and troubleshooting to help maintain reliable day-to-day technology operations." },
  { id: "diu", date: "2019 — 2024", title: "B.Sc. in Computer Science & Engineering", organization: "Daffodil International University", description: "Computer Science and Engineering · CGPA 3.58 / 4.00.", education: true },
];

function getLanguage(): Language {
  if (typeof window === "undefined") return "EN";
  const value = localStorage.getItem("portfolio-language");
  return value === "PT" || value === "FR" || value === "ES" ? value : "EN";
}

function localized(record: ExperienceRecord, field: string, language: Language): string | string[] {
  if (language !== "EN") {
    const value = record.translations?.[language]?.[field];
    if (typeof value === "string" || (Array.isArray(value) && value.every((item) => typeof item === "string"))) return value;
  }
  const value = record[field as keyof ExperienceRecord];
  return typeof value === "string" || Array.isArray(value) ? value as string | string[] : "";
}

export function Experience() {
  const [timeline, setTimeline] = useState<TimelineItem[]>(fallbackTimeline);
  const [language, setLanguage] = useState<Language>("EN");

  useEffect(() => {
    setLanguage(getLanguage());
    const onLanguageChange = (event: Event) => {
      const value = (event as CustomEvent<Language>).detail;
      setLanguage(value === "PT" || value === "FR" || value === "ES" ? value : "EN");
    };
    window.addEventListener("portfolio-language-change", onLanguageChange);
    return () => window.removeEventListener("portfolio-language-change", onLanguageChange);
  }, []);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
    if (!apiUrl) return;
    fetch(`${apiUrl}/api/experience`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : [])
      .then((records: ExperienceRecord[]) => {
        if (!Array.isArray(records) || records.length === 0) return;
        setTimeline(records.map((record) => {
          const responsibilities = localized(record, "responsibilities", language);
          return {
            id: record._id,
            date: [record.startDate, record.endDate || "Present"].filter(Boolean).join(" — ").toUpperCase(),
            title: String(localized(record, "position", language) || record.position),
            organization: String(localized(record, "company", language) || record.company),
            description: Array.isArray(responsibilities) ? responsibilities.join(" ") : String(responsibilities || ""),
          };
        }));
      })
      .catch((error) => console.error("Experience API:", error));
  }, [language]);

  return (
    <section id="experience" className="border-y border-[#E2E8F0] bg-[#F1F5F9] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow="Career & education" title={<>Professional experience.<br /><span>Academic foundation.</span></>} />
        <div className="mt-10 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] sm:mt-14">
          {timeline.map((item) => {
            const Icon = item.education ? GraduationCap : BriefcaseBusiness;
            return (
              <article key={item.id} className="grid gap-3 py-6 sm:gap-5 sm:py-8 md:grid-cols-[170px_1fr]">
                <span className="font-sans text-sm font-semibold text-[#64748B]">{item.date}</span>
                <div className="relative min-w-0">
                  <div className="flex min-w-0 items-start gap-3"><Icon size={18} className="mt-1 shrink-0 text-[#2563EB]" /><div className="min-w-0"><h3 className="text-xl font-semibold text-[#0F172A]">{item.title}</h3><p className="mt-1 text-sm font-bold uppercase tracking-[.12em] text-[#2563EB]">{item.organization}</p></div></div>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-[#475569]">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
