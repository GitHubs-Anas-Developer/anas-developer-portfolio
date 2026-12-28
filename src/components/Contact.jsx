"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import {
  BRAND_INFO,
  CUSTOM_WEB_SOLUTIONS,
  PROJECT_BUDGETS,
  SERVICES,
  WHATSAPP_URL,
} from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

export function Contact() {
  const nameInputRef = useRef(null);
  const startedAtRef = useRef(0);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    businessName: "",
    service: SERVICES[0].title,
    budget: PROJECT_BUDGETS[1],
    description: "",
    website: "", // honeypot field for spam protection
  });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    startedAtRef.current = Date.now();
    const handler = (event) => {
      if (event.detail) {
        setForm((prev) => ({ ...prev, service: event.detail }));
      }
    };
    window.addEventListener("select-service", handler);
    return () => window.removeEventListener("select-service", handler);
  }, []);

  const focusInquiryForm = () => {
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          startedAt: startedAtRef.current,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Unable to submit your inquiry. Please check your inputs."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your project inquiry has been received."
      );
      startedAtRef.current = Date.now();
      setForm({
        fullName: "",
        email: "",
        whatsapp: "",
        businessName: "",
        service: SERVICES[0].title,
        budget: PROJECT_BUDGETS[1],
        description: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please try again or reach out on WhatsApp.");
    }
  };

  const emailDisplay = BRAND_INFO.emailAddress
    ? BRAND_INFO.emailAddress
    : `${BRAND_INFO.emailUsername} (domain configurable)`;

  const emailHref = BRAND_INFO.emailAddress
    ? `mailto:${BRAND_INFO.emailAddress}?subject=${encodeURIComponent(
      "Project Inquiry — ANAS DEVELOPER"
    )}`
    : "#inquiry-form";

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact & Project Inquiry"
          title="Have a Project in Mind? Let's Build It Together."
          description="Reach out directly on WhatsApp or submit your project details below to get a tailored quote."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Project Inquiry Form */}
          <FadeInUp className="lg:col-span-7">
            <form
              id="inquiry-form"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-8"
            >
              {/* Honeypot Spam Trap (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Full Name *
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC] dark:placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC] dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="contact-whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.whatsapp}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, whatsapp: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC] dark:placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-business"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Business Name
                  </label>
                  <input
                    id="contact-business"
                    name="businessName"
                    type="text"
                    placeholder="Company or brand name (optional)"
                    value={form.businessName}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        businessName: e.target.value,
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC] dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, service: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC]"
                  >
                    <optgroup label="Core Services">
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Custom Web Application Development">
                      {CUSTOM_WEB_SOLUTIONS.map((sol) => (
                        <option key={sol.id} value={sol.title}>
                          {sol.title}
                        </option>
                      ))}
                    </optgroup>
                    <option value="Other / Custom Project">
                      Other / Custom Project
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Project Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, budget: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC]"
                  >
                    {PROJECT_BUDGETS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-description"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Project Description *
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  required
                  minLength={10}
                  placeholder="Describe your website or application goals, key features, and target timeline..."
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC] dark:placeholder:text-slate-500"
                />
              </div>

              {status === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              ) : null}

              {status === "error" ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Request a Project Quote</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </FadeInUp>

          {/* Direct Contact Card */}
          <FadeInUp delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-8">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  {BRAND_INFO.displayName} · {BRAND_INFO.brandName}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>{BRAND_INFO.country} (Serving Kerala, India, UAE &amp; Global)</span>
                </p>

                {/* Quick Action Buttons */}
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Me</span>
                  </a>

                  <a
                    href={emailHref}
                    onClick={
                      !BRAND_INFO.emailAddress ? focusInquiryForm : undefined
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB]/50 dark:border-slate-700 dark:bg-[#080D1A] dark:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>
                </div>

                <div className="mt-6 space-y-3.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#080D1A]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        WhatsApp
                      </p>
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                        {BRAND_INFO.whatsappDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={emailHref}
                    onClick={
                      !BRAND_INFO.emailAddress ? focusInquiryForm : undefined
                    }
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-[#2563EB]/40 dark:border-slate-800 dark:bg-[#080D1A]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                        {emailDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND_INFO.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-[#2563EB]/40 dark:border-slate-800 dark:bg-[#080D1A]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                      <GithubIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                        GitHubs-Anas-Developer
                      </p>
                    </div>
                  </a>

                  <a
                    href="/Anas-Resume.pdf"
                    download="Anas-Resume.pdf"
                    aria-label="Download Anas Resume PDF"
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-3.5 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white dark:border-[#60A5FA]/30 dark:text-[#60A5FA] dark:hover:bg-[#2563EB] dark:hover:text-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/5 p-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Fastest response via WhatsApp ({BRAND_INFO.whatsappDisplay}).
                You can configure the full email address anytime using{" "}
                <code className="font-mono text-[#2563EB] dark:text-[#60A5FA]">
                  NEXT_PUBLIC_CONTACT_EMAIL
                </code>
                .
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
