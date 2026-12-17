"use client";

import {
  ArrowRight,
  Code2,
  Globe,
  Mail,
  MessageCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { BRAND_INFO, WHATSAPP_URL } from "@/data/portfolio";
import { FadeInUp } from "@/components/MotionPrimitives";

const REASONS = [
  {
    icon: Code2,
    title: "Full-Stack Ownership",
    description:
      "One developer handling frontend UI, backend REST APIs, and MongoDB database integration seamlessly.",
  },
  {
    icon: Zap,
    title: "Built for Business Conversion",
    description:
      "Clean layouts, fast load times, and direct WhatsApp & inquiry flows designed to turn visitors into customers.",
  },
  {
    icon: ShieldCheck,
    title: "Maintainable, Production Code",
    description:
      "Structured Next.js and React components with proper validation, error handling, and responsive testing.",
  },
  {
    icon: Globe,
    title: "Remote-Ready Across Regions",
    description:
      "Clear, reliable collaboration for clients in Kerala, across India, the UAE, and international time zones.",
  },
];

export function WhyHireMe() {
  const emailHref = BRAND_INFO.emailAddress
    ? `mailto:${BRAND_INFO.emailAddress}?subject=${encodeURIComponent(
        "Project Inquiry — ANAS DEVELOPER"
      )}`
    : "#contact";

  return (
    <section
      id="why-hire-me"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#0B1222] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="relative overflow-hidden rounded-3xl border border-[#2563EB]/25 bg-gradient-to-br from-[#2563EB]/10 via-white to-[#60A5FA]/10 p-8 shadow-xl dark:from-[#2563EB]/15 dark:via-[#101827] dark:to-[#080D1A] sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                  Why Hire Me
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-4xl">
                  Let&apos;s Build Something Great Together.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Have a business idea or need a professional website? Contact
                  me to discuss your project.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:bg-[#1d4ed8]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Hire Me on WhatsApp</span>
                  </a>

                  <a
                    href={emailHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#2563EB]/50 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send Me an Email</span>
                  </a>

                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                  >
                    <span>View My Projects</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                {REASONS.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <div
                      key={reason.title}
                      className="rounded-2xl border border-slate-200 bg-white/90 p-5 dark:border-slate-800 dark:bg-[#080D1A]/80"
                    >
                      <Icon
                        className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {reason.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
