"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Language = "EN" | "PT" | "FR" | "ES";
type ProjectRecord = {
  _id: string;
  title: string;
  description: string;
  category?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  translations?: Partial<Record<"PT" | "FR" | "ES", Record<string, string | string[]>>>;
};
type ProjectView = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  demo?: string;
  github?: string;
};

const fallbackProjects: ProjectView[] = [
  { id: "genius-car", title: "Genius Car", category: "Insurance / Web Platform", description: "A responsive insurance web platform featuring reusable Next.js components, clear service information and user-focused navigation.", stack: ["Next.js", "React", "Tailwind CSS"], demo: "https://genius-car.vercel.app", github: "https://github.com/Mehedi1-SWE/Genius-Car" },
  { id: "alliance-sourcing-bd", title: "Alliance Sourcing BD", category: "Full-Stack / Business Platform", description: "A full-stack business platform organized as a monorepo, bringing together a customer-facing website, an admin dashboard and a backend API.", stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"], github: "https://github.com/Mehedi1-SWE/Alliance-Sourcing-BD" },
  { id: "uttara-adhunik-medical-college", title: "Uttara Adhunik Medical College", category: "Medical College Website", description: "A medical college website project structured with separate frontend and backend applications to support a clear, maintainable web experience.", stack: ["Frontend", "Backend", "Web Development"], github: "https://github.com/Mehedi1-SWE/Uttara-Adhunik-Medical-College" },
];

function getLanguage(): Language {
  if (typeof window === "undefined") return "EN";
  const value = localStorage.getItem("portfolio-language");
  return value === "PT" || value === "FR" || value === "ES" ? value : "EN";
}

function localized(record: ProjectRecord, field: string, language: Language): string {
  if (language !== "EN") {
    const value = record.translations?.[language]?.[field];
    if (typeof value === "string" && value.trim()) return value;
  }
  const value = record[field as keyof ProjectRecord];
  return typeof value === "string" ? value : "";
}

export function Projects() {
  const [projects, setProjects] = useState<ProjectView[]>(fallbackProjects);
  const [language, setLanguage] = useState<Language>("EN");

  useEffect(() => {
    setLanguage(getLanguage());
    const onLanguageChange = (event: Event) => {
      const value = (event as CustomEvent<Language>).detail;
      setLanguage(value === "PT" || value === "FR" || value === "ES" ? value : "EN");
    };
    window.addEventListener("portfolio-language-change", onLanguageChange);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
    if (apiUrl) {
      fetch(`${apiUrl}/api/projects`, { cache: "no-store" })
        .then((response) => {
          if (!response.ok) throw new Error("Could not load projects");
          return response.json();
        })
        .then((records: ProjectRecord[]) => {
          if (!Array.isArray(records) || records.length === 0) return;
          setProjects(records.map((record) => ({
            id: record._id,
            title: localized(record, "title", getLanguage()) || record.title,
            category: localized(record, "category", getLanguage()) || record.category || "Project",
            description: localized(record, "description", getLanguage()) || record.description,
            stack: Array.isArray(record.technologies) ? record.technologies : [],
            demo: record.liveUrl || undefined,
            github: record.githubUrl || undefined,
          })));
        })
        .catch((error) => console.error("Projects API:", error));
    }

    return () => window.removeEventListener("portfolio-language-change", onLanguageChange);
  }, []);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
    if (!apiUrl) return;
    fetch(`${apiUrl}/api/projects`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : [])
      .then((records: ProjectRecord[]) => {
        if (!Array.isArray(records) || records.length === 0) return;
        setProjects(records.map((record) => ({
          id: record._id,
          title: localized(record, "title", language) || record.title,
          category: localized(record, "category", language) || record.category || "Project",
          description: localized(record, "description", language) || record.description,
          stack: Array.isArray(record.technologies) ? record.technologies : [],
          demo: record.liveUrl || undefined,
          github: record.githubUrl || undefined,
        })));
      })
      .catch((error) => console.error("Projects language update:", error));
  }, [language]);

  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-28">
      <SectionHeading eyebrow="Professional projects" title={<>Selected <span>work.</span></>} />
      <div className="mt-10 space-y-5 sm:mt-14">
        {projects.map((project) => (
          <article key={project.id} className="group grid overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_14px_44px_rgba(15,23,42,.055)] transition hover:-translate-y-1.5 hover:shadow-[0_26px_72px_rgba(15,23,42,.12)] lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative min-h-[240px] overflow-hidden bg-[radial-gradient(circle_at_72%_20%,rgba(37,99,235,.13),transparent_18rem),linear-gradient(135deg,#EFF6FF,#F8FAFC)] p-4 sm:min-h-[300px] sm:p-8 md:min-h-[360px] md:p-10">
              <div className="relative mx-auto mt-4 max-w-xl rounded-xl border border-[#E2E8F0] bg-white shadow-[0_20px_50px_rgba(15,23,42,.10)] transition duration-500 group-hover:scale-[1.015] sm:mt-6">
                <div className="flex h-9 items-center gap-1 border-b border-[#E2E8F0] px-3"><i className="block h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" /><i className="block h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" /><i className="block h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" /></div>
                <div className="p-4 sm:p-8">
                  <span className="text-[8px] font-bold uppercase tracking-[.15em] text-[#64748B]">{project.category}</span>
                  <p className="mt-5 text-xl font-semibold tracking-[-.025em] text-[#0F172A] sm:text-2xl">{project.title}</p>
                  <div className="mt-7 h-2 w-3/4 rounded-full bg-[#E2E8F0]" /><div className="mt-2 h-2 w-1/2 rounded-full bg-[#F1F5F9]" />
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center p-5 sm:p-8 md:p-12">
              <span className="text-sm font-bold uppercase tracking-[.16em] text-[#2563EB]">{project.category}</span>
              <h3 className="mt-4 text-2xl font-bold leading-[1.25] tracking-[-.025em] text-[#0F172A] sm:text-3xl">{project.title}</h3>
              <p className="mt-5 text-base leading-7 text-[#475569]">{project.description}</p>
              <div className="mt-7 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-bold tracking-[.025em] text-[#334155] transition hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:bg-white">{item}</span>)}</div>
              <div className="mt-9 flex flex-wrap gap-5">
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[.09em] text-[#2563EB] transition hover:translate-x-1 hover:text-[#1D4ED8]">Live Demo <ExternalLink size={14} /></a>}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[.09em] text-[#475569] transition hover:translate-x-1 hover:text-[#1D4ED8]">GitHub <Github size={14} /></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
