"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, GraduationCap, MapPin } from "lucide-react";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

export function CareerResume() {
  return (
    <section
      id="resume"
      aria-labelledby="career-resume-heading"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#0B1222] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career & Resume"
          title="Ready for Full-Stack & MERN Stack Opportunities"
          description="Explore my technical background, education, and full-stack project experience—or download my resume PDF for hiring managers and recruiters."
        />

        <FadeInUp>
          <div className="relative overflow-hidden rounded-3xl border border-[#2563EB]/20 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#101827] sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Career & Education Highlights from Resume */}
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    MERN Stack Web Developer
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    Malappuram, Kerala, India
                  </span>
                </div>

                <h3
                  id="career-resume-heading"
                  className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]"
                >
                  Muhammed Anas — Curriculum Vitae
                </h3>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  MERN Stack Web Developer with hands-on experience building
                  full-stack web applications using JavaScript (ES6+), React.js,
                  Next.js (App Router), Node.js, Express.js, and MongoDB. Open
                  to Junior MERN Stack, React.js, Full Stack Web Developer
                  roles, and freelance engagements.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#080D1A]">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      <GraduationCap className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>Education</span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                      Higher Secondary Studies &amp; SSLC
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#080D1A]">
                    <p className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      Languages
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                      Malayalam (Native) · English (Working Knowledge)
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Resume Actions Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-6 dark:border-slate-800 dark:bg-[#080D1A]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Resume Document (PDF)
                  </p>
                  <p className="mt-1.5 text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                    Anas-Resume.pdf
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Includes technical skills, ELEZIO storefront &amp; admin
                    dashboard architecture, CASHFLOW, and contact details.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                    <motion.a
                      href="/Anas-Resume.pdf"
                      download="Anas-Resume.pdf"
                      aria-label="Download Anas Resume PDF"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-colors hover:bg-[#1d4ed8]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Resume</span>
                    </motion.a>

                    <motion.a
                      href="/Anas-Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Anas Resume PDF in new tab"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#101827] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]/50"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>View Resume PDF</span>
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
