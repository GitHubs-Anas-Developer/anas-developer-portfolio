"use client";

import { useState, useEffect } from "react";
import { Download, Menu, Moon, Sun, X, Code2 } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
        ? "border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#080D1A]/80 backdrop-blur-xl shadow-sm"
        : "border-b border-transparent bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
          aria-label="ANAS DEVELOPER Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25 transition-transform duration-200 group-hover:scale-105">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-sm font-bold tracking-[0.12em] text-slate-900 dark:text-[#F8FAFC] sm:text-base">
            ANAS{" "}
            <span className="text-[#2563EB] dark:text-[#60A5FA]">DEVELOPER</span>
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-[#101827] dark:hover:text-[#F8FAFC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-800 dark:bg-[#101827] dark:text-slate-300 dark:hover:border-[#60A5FA]/50 dark:hover:text-[#60A5FA]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="/Anas-Resume.pdf"
            download="Anas-Resume.pdf"
            aria-label="Download Anas Resume PDF"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-md shadow-[#2563EB]/25 transition-all hover:bg-[#1d4ed8] active:scale-[0.98]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#101827] dark:text-slate-300"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#101827] dark:text-slate-300"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-[#080D1A]/95 md:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-[#101827] dark:hover:text-[#F8FAFC]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <a
                  href="/Anas-Resume.pdf"
                  download="Anas-Resume.pdf"
                  aria-label="Download Anas Resume PDF"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-[#2563EB]/25"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </nav>
          </div>
        ) : null}
    </header>
  );
}
