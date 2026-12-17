"use client";

import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Layers,
  LayoutDashboard,
  Server,
  ShoppingBag,
  Smartphone,
  Wrench,
} from "lucide-react";
import { SERVICES } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

const ICON_MAP = {
  ShoppingBag,
  LayoutDashboard,
  Building2,
  Smartphone,
  Layers,
  Server,
  Wrench,
};

export function Services() {
  const handleSelectService = (serviceTitle) => {
    window.dispatchEvent(
      new CustomEvent("select-service", { detail: serviceTitle })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Freelance Services"
          title="Web Development Services for Growing Businesses"
          description="Tailored full-stack solutions designed to help startups and businesses launch online stores, streamline operations, and attract customers."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] ?? Layers;
            return (
              <FadeInUp key={service.id} delay={index * 0.05}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-lg hover:shadow-[#2563EB]/5 dark:border-slate-800 dark:bg-[#101827] dark:hover:border-[#60A5FA]/40">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white dark:text-[#60A5FA] dark:group-hover:bg-[#2563EB] dark:group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-[#080D1A] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleSelectService(service.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1d4ed8] dark:text-[#60A5FA] dark:hover:text-blue-300"
                    >
                      <span>Contact for this service</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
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
