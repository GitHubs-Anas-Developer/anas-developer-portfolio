"use client";

import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Headphones,
  Kanban,
  MessageCircle,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { CUSTOM_WEB_SOLUTIONS } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

const ICON_MAP = {
  Users,
  Kanban,
  Store,
  CalendarClock,
  GraduationCap,
  Briefcase,
  Headphones,
};

export function CustomWebDevelopment() {
  const handleGetQuote = (serviceTitle) => {
    window.dispatchEvent(
      new CustomEvent("select-service", { detail: serviceTitle })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const getWhatsAppInquiryUrl = (serviceTitle) => {
    const message = `Hi Anas! I visited your portfolio and I'd like to get a quote for custom ${serviceTitle} development.`;
    return `https://wa.me/918137059625?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="custom-web-development" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Custom Solutions"
          title="Custom Web Application Development"
          description="I build scalable, modern and business-focused web applications tailored to your business needs."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CUSTOM_WEB_SOLUTIONS.map((item, index) => {
            const Icon = ICON_MAP[item.iconName] ?? Sparkles;
            return (
              <FadeInUp key={item.id} delay={index * 0.05}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-xl hover:shadow-[#2563EB]/5 dark:border-slate-800 dark:bg-[#101827] dark:hover:border-[#60A5FA]/40">
                  <div>
                    <ProjectThumbnail projectId={item.thumbnailId} />

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-3 py-1 text-[11px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Custom Development</span>
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {item.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-snug text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.techStack.map((tech) => (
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
                    <button
                      type="button"
                      onClick={() => handleGetQuote(item.title)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-[#2563EB]/25 transition-colors hover:bg-[#1d4ed8]"
                    >
                      <span>Get a Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={getWhatsAppInquiryUrl(item.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
