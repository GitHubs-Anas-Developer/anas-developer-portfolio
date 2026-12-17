import { Code2, Mail, MessageCircle } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { BRAND_INFO, NAV_ITEMS, WHATSAPP_URL } from "@/data/portfolio";

export function Footer() {
  const emailHref = BRAND_INFO.emailAddress
    ? `mailto:${BRAND_INFO.emailAddress}`
    : "#contact";

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#080D1A]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-[0.12em] text-slate-900 dark:text-[#F8FAFC]">
                ANAS{" "}
                <span className="text-[#2563EB] dark:text-[#60A5FA]">
                  DEVELOPER
                </span>
              </span>
            </a>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
              {BRAND_INFO.displayName} · {BRAND_INFO.role} · {BRAND_INFO.country}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-600 transition-colors hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-[#60A5FA]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact on WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-emerald-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={emailHref}
              aria-label="Email Anas Developer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-800 dark:text-slate-400 dark:hover:border-[#60A5FA]/50 dark:hover:text-[#60A5FA]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={BRAND_INFO.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-800 dark:text-slate-400 dark:hover:border-[#60A5FA]/50 dark:hover:text-[#60A5FA]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-500 sm:flex-row">
          <span>&copy; 2026 ANAS DEVELOPER ({BRAND_INFO.displayName}). All rights reserved.</span>
          <span>WhatsApp: {BRAND_INFO.whatsappDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
