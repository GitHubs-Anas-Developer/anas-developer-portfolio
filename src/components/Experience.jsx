"use client";

import { Briefcase, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#0B1222] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Development Experience & Engineering Focus"
          description="Practical experience building, integrating, and deploying full-stack web applications using React, Next.js, Node.js, and MongoDB."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <FadeInUp key={item.id} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3 py-1 font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
