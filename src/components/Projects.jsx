"use client";

import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { ELEZIO_PROJECT } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#0B1222] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Project"
          title="Real-World Full-Stack E-commerce Build"
          description="Highlighting ELEZIO — a full-stack e-commerce platform with a live customer storefront (elenzo.in), a custom admin dashboard, and a Node.js + MongoDB backend."
        />

        <FadeInUp>
          <article className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#101827]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/15 blur-[90px]"
            />

            <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {ELEZIO_PROJECT.subtitle}
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                      Live Storefront: elenzo.in
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
                    {ELEZIO_PROJECT.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {ELEZIO_PROJECT.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#080D1A] dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      Note:{" "}
                    </span>
                    <span className="font-mono">elenzo.in</span> is the
                    customer-facing e-commerce storefront, separate from this
                    developer portfolio and the internal admin dashboard.
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Technology Stack
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {[
                        ...ELEZIO_PROJECT.frontendStack,
                        ...ELEZIO_PROJECT.backendStack,
                      ].map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-800 dark:border-slate-700/80 dark:bg-[#080D1A] dark:text-[#60A5FA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={ELEZIO_PROJECT.liveStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 transition-all hover:bg-[#1d4ed8] active:scale-[0.98]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Store</span>
                  </a>

                  <a
                    href="#elezio-case-study"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]/50 dark:hover:text-[#60A5FA]"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={ELEZIO_PROJECT.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-800 dark:bg-[#080D1A] dark:text-slate-300 dark:hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-[#080D1A]/80">
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                    <ShoppingCart
                      className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      Customer Storefront
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {ELEZIO_PROJECT.customerFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-snug text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-[#080D1A]/80">
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                    <ShieldCheck
                      className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      Admin Dashboard
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {ELEZIO_PROJECT.adminFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-snug text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </FadeInUp>
      </div>
    </section>
  );
}
