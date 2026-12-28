"use client";

import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { PROJECTS } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

export function Projects() {
  const handleOpenCaseStudy = (projectId) => {
    window.dispatchEvent(
      new CustomEvent("select-case-study", { detail: projectId })
    );
    document
      .getElementById("case-studies")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#0B1222] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Completed Full-Stack Applications"
          description="Production-built web applications covering e-commerce, personal finance management, and modern developer tooling."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <FadeInUp key={project.id} delay={index * 0.08}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-xl hover:shadow-[#2563EB]/5 dark:border-slate-800 dark:bg-[#101827] dark:hover:border-[#60A5FA]/40">
                <div>
                  <ProjectThumbnail projectId={project.id} />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-[11px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-snug text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-[#080D1A] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-[#2563EB]/25 transition-colors hover:bg-[#1d4ed8]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB]/50 dark:border-slate-700 dark:bg-[#080D1A] dark:text-slate-200"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleOpenCaseStudy(project.id)}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
