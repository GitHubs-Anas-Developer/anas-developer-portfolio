"use client";

import { Code, Compass, Cpu, Globe2 } from "lucide-react";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

const PILLARS = [
  {
    icon: Code,
    title: "Real-World Full-Stack Builds",
    description:
      "Focused on shipping practical web applications—including online e-commerce storefronts and custom operational admin dashboards.",
  },
  {
    icon: Cpu,
    title: "Backend APIs & Database Integration",
    description:
      "Building structured REST APIs with Node.js and Express.js, backed by clean MongoDB and Mongoose data models.",
  },
  {
    icon: Compass,
    title: "Responsive & Business-Ready UI",
    description:
      "Designing mobile-first React.js and Next.js interfaces with Tailwind CSS that look crisp on every device.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Independent Full-Stack Web Developer from India"
          description="Helping startups and businesses in Kerala, across India, the UAE, and internationally launch modern web applications."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <FadeInUp className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>Kerala · India · UAE · International</span>
              </div>

              <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Anas K — End-to-End Web Engineering
              </h3>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                <p>
                  I&apos;m Anas K, an independent Full-Stack Web Developer based
                  in India. I partner with business owners, startups, and
                  growing brands to turn ideas into fast, dependable web
                  applications.
                </p>
                <p>
                  My work covers the full lifecycle: crafting responsive
                  customer-facing storefronts with Next.js, React.js, and
                  Tailwind CSS, building custom admin dashboards for inventory
                  and order operations, and connecting everything to Node.js,
                  Express.js, and MongoDB REST APIs.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                <a
                  href="#elezio-case-study"
                  className="inline-flex items-center rounded-lg bg-[#2563EB]/10 px-4 py-2 text-sm font-medium text-[#2563EB] transition-colors hover:bg-[#2563EB]/20 dark:text-[#60A5FA]"
                >
                  Read ELEZIO Case Study
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-[#2563EB]/50 dark:border-slate-700 dark:text-slate-300"
                >
                  Discuss a Project
                </a>
              </div>
            </div>
          </FadeInUp>

          <div className="grid gap-4 lg:col-span-5">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <FadeInUp key={pillar.title} delay={index * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#2563EB]/40 dark:border-slate-800 dark:bg-[#101827] dark:hover:border-[#60A5FA]/40">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
