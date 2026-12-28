"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { ElezioAdminShowcase } from "@/components/ElezioAdminShowcase";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { PROJECTS } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

export function ProjectCaseStudies() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);

  useEffect(() => {
    const handler = (event) => {
      if (event.detail) {
        setActiveId(event.detail);
      }
    };
    window.addEventListener("select-case-study", handler);
    return () => window.removeEventListener("select-case-study", handler);
  }, []);

  const project = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  const handleInquireSimilar = () => {
    window.dispatchEvent(
      new CustomEvent("select-service", {
        detail:
          project.id === "elezio"
            ? "E-commerce Website Development"
            : "Full-Stack Web Application Development",
      })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="case-studies" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Case Studies"
          title="Architecture, Challenges & Solutions"
          description="Select a project below to inspect its technical stack, implemented features, engineering challenges, and solutions."
        />

        {/* Case Study Selector Tabs */}
        <div
          role="tablist"
          aria-label="Project Case Studies"
          className="mb-8 flex flex-wrap gap-2.5"
        >
          {PROJECTS.map((item) => {
            const isSelected = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                  isSelected
                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#2563EB]/40 dark:border-slate-800 dark:bg-[#101827] dark:text-slate-300"
                }`}
              >
                <span className="font-mono text-xs opacity-75">
                  {item.number}
                </span>
                <span>{item.title.split("–")[0].trim()}</span>
              </button>
            );
          })}
        </div>

        <FadeInUp key={project.id}>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Column: Overview & Role */}
              <div className="space-y-6 lg:col-span-5">
                <ProjectThumbnail projectId={project.id} />

                <div>
                  <span className="inline-flex rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                    My Role
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                    {project.role}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Verified Technology Stack
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-800 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#60A5FA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 hover:bg-[#1d4ed8]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-[#080D1A] dark:text-slate-200"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleInquireSimilar}
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                  >
                    <span>Build Similar</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Column: Features + Challenges & Solutions */}
              <div className="space-y-6 lg:col-span-7">
                {project.id === "elezio" ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#080D1A]">
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                        <ShoppingCart className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          Customer Storefront (elenzo.in)
                        </span>
                      </div>
                      <ul className="mt-3.5 space-y-2">
                        {project.customerFeatures.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#080D1A]">
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                        <ShieldCheck className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          Admin Dashboard
                        </span>
                      </div>
                      <ul className="mt-3.5 space-y-2">
                        {project.adminFeatures.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#080D1A]">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Implemented Features
                    </p>
                    <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                      {project.keyFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Challenges & Solutions */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#080D1A]">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      <ShieldAlert className="h-4 w-4 text-amber-500" aria-hidden="true" />
                      <span>Engineering Challenges</span>
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {project.challenges.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#080D1A]">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      <Lightbulb className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      <span>Implemented Solutions</span>
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {project.solutions.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {project.id === "elezio" ? (
              <ElezioAdminShowcase
                adminModuleGroups={project.adminModuleGroups}
              />
            ) : null}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
