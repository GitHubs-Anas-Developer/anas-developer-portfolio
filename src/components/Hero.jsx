"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Download,
  Globe,
  Layers,
  MessageCircle,
  Terminal,
} from "lucide-react";
import { BRAND_INFO, WHATSAPP_URL } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-grid-pattern"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#2563EB]/15 blur-[120px] dark:bg-[#2563EB]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#60A5FA]/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3.5 py-1.5 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for Freelance Projects · {BRAND_INFO.country}, UAE &amp; International
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Building Modern{" "}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                Websites
              </span>{" "}
              That Help Businesses Grow.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              I&apos;m Anas, a Freelance Full-Stack Web Developer specializing in
              e-commerce platforms, custom admin dashboards and modern business
              websites.
            </p>

            {/* Technology Highlights */}
            <div className="mt-6 flex flex-wrap gap-2">
              {["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-[#101827]/80 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:bg-[#1d4ed8] hover:shadow-[#2563EB]/35 active:scale-[0.98]"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#101827] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]/50 dark:hover:text-[#60A5FA]"
              >
                <span>View My Projects</span>
              </a>

              <motion.a
                href="/Anas-Resume.pdf"
                download="Anas-Resume.pdf"
                aria-label="Download Anas Resume PDF"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#2563EB]/30 bg-white px-5 py-3 text-sm font-semibold text-[#2563EB] shadow-sm transition-colors hover:border-[#2563EB] hover:bg-[#2563EB]/5 dark:border-[#60A5FA]/30 dark:bg-[#101827] dark:text-[#60A5FA] dark:hover:border-[#60A5FA]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-700 transition-all hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Contact on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-[#2563EB]/40 via-[#60A5FA]/20 to-transparent blur-sm"
              />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-[#101827]/95">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>anas-developer.js</span>
                  </div>
                </div>

                <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-slate-700 dark:text-slate-300">
                  <code>
                    <span className="text-[#2563EB] dark:text-[#60A5FA]">const</span>{" "}
                    <span className="text-slate-900 dark:text-white">developer</span> = {"{"}
                    {"\n"}
                    {"  "}name:{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;Anas&quot;
                    </span>
                    ,{"\n"}
                    {"  "}location:{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;India (Serving Kerala, UAE &amp; Global)&quot;
                    </span>
                    ,{"\n"}
                    {"  "}stack:{" "}
                    <span className="text-amber-600 dark:text-amber-300">
                      [&quot;Next.js&quot;, &quot;React&quot;, &quot;Node&quot;, &quot;MongoDB&quot;]
                    </span>
                    ,{"\n"}
                    {"  "}availableForHire:{" "}
                    <span className="text-[#2563EB] dark:text-[#60A5FA]">true</span>
                    {"\n"}
                    {"}"};
                  </code>
                </pre>

                <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#080D1A]/80">
                    <Globe className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      Storefronts
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      E-commerce UI
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#080D1A]/80">
                    <Layers className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      Dashboards
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Admin Controls
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#080D1A]/80">
                    <Database className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      REST APIs
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Node &amp; MongoDB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
