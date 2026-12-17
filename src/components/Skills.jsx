"use client";

import { Code2, ServerCog, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

const CATEGORY_ICONS = {
  Frontend: Code2,
  Backend: ServerCog,
  Tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#0B1222] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies I Build With"
          description="A focused full-stack toolkit used to deliver responsive user interfaces, structured REST APIs, and reliable deployments."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.title] ?? Code2;
            return (
              <FadeInUp key={category.title} delay={index * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#2563EB]/40 dark:border-slate-800 dark:bg-[#101827] dark:hover:border-[#60A5FA]/40">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-700/80 dark:bg-[#080D1A] dark:text-slate-200 dark:hover:border-[#60A5FA]/50 dark:hover:text-[#60A5FA]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
