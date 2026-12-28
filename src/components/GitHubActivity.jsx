"use client";

import { ArrowUpRight, GitBranch } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { GITHUB_ACTIVITY } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

export function GitHubActivity() {
  return (
    <section id="github" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="GitHub & Development Activity"
          title="Open Source & Production Repositories"
          description="Explore my GitHub profile and active full-stack builds across e-commerce, finance management, and modern Next.js architecture."
        />

        <FadeInUp>
          <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-[#080D1A]">
                <GithubIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                  @{GITHUB_ACTIVITY.username}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Full-Stack Web Applications · Next.js · React · Node.js · MongoDB
                </p>
              </div>
            </div>

            <a
              href={GITHUB_ACTIVITY.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#2563EB]/25 hover:bg-[#1d4ed8]"
            >
              <span>View GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </FadeInUp>

        <div className="grid gap-6 md:grid-cols-3">
          {GITHUB_ACTIVITY.repositories.map((repo, index) => (
            <FadeInUp key={repo.name} delay={index * 0.08}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/50 dark:border-slate-800 dark:bg-[#101827] dark:hover:border-[#60A5FA]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{repo.isLiveUrl ? "Live App" : "Repository"}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {repo.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  {repo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-[#080D1A] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
