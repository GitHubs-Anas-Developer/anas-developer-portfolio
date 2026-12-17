"use client";

import { useState } from "react";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  LayoutDashboard,
  ShoppingBag,
  Tag,
  Truck,
} from "lucide-react";
import { ELEZIO_PROJECT } from "@/data/portfolio";
import { FadeInUp, SectionHeader } from "@/components/MotionPrimitives";

const GALLERY_VIEWS = [
  {
    id: "storefront-catalogue",
    label: "Storefront Catalogue",
    surface: "Customer Website (elenzo.in)",
    caption:
      "Responsive product catalogue with category browsing, product imagery, and clear pricing.",
  },
  {
    id: "storefront-checkout",
    label: "Cart, Checkout & Orders",
    surface: "Customer Website (elenzo.in)",
    caption:
      "Shopping cart updates, checkout flow, customer accounts, and order tracking.",
  },
  {
    id: "admin-products",
    label: "Admin Products & Inventory",
    surface: "Admin Dashboard",
    caption:
      "Centralized product, category, brand, and stock level management backed by MongoDB.",
  },
  {
    id: "admin-orders",
    label: "Admin Orders, Coupons & Banners",
    surface: "Admin Dashboard",
    caption:
      "Order status management, promotional coupon configuration, and storefront banner controls.",
  },
];

export function ElezioCaseStudy() {
  const [activeView, setActiveView] = useState(GALLERY_VIEWS[0].id);

  const currentView =
    GALLERY_VIEWS.find((v) => v.id === activeView) ?? GALLERY_VIEWS[0];

  const handleRequestSimilar = () => {
    window.dispatchEvent(
      new CustomEvent("select-service", {
        detail: "E-commerce Website Development",
      })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="elezio-case-study" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Case Study"
          title="Inside ELEZIO: Storefront & Admin Architecture"
          description="A breakdown of my role, the separation between the customer-facing storefront and internal admin dashboard, and the full-stack implementation."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Overview, Role & Stack */}
          <FadeInUp className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827]">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Project Overview &amp; My Role
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ELEZIO_PROJECT.description}
              </p>

              <div className="mt-4 rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                  My Role
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {ELEZIO_PROJECT.role}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Frontend
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {ELEZIO_PROJECT.frontendStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-800 dark:border-slate-700 dark:bg-[#080D1A] dark:text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Backend &amp; Database
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {ELEZIO_PROJECT.backendStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-800 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#60A5FA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={ELEZIO_PROJECT.liveStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/25 transition-all hover:bg-[#1d4ed8]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Visit Live Store</span>
                </a>
                <button
                  type="button"
                  onClick={handleRequestSimilar}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#2563EB]/50 dark:border-slate-700 dark:bg-[#080D1A] dark:text-[#F8FAFC]"
                >
                  <span>Build Similar Store</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </FadeInUp>

          {/* Right: Interactive Showcase Gallery (Storefront vs Admin) */}
          <FadeInUp delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#101827]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    Storefront &amp; Admin Showcase Gallery
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Switch views to inspect customer-facing and admin workflows
                  </p>
                </div>
                <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  {currentView.surface}
                </span>
              </div>

              {/* Gallery Tabs */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {GALLERY_VIEWS.map((view) => (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveView(view.id)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                      activeView === view.id
                        ? "border-[#2563EB] bg-[#2563EB]/10 text-[#2563EB] dark:border-[#60A5FA] dark:text-[#60A5FA]"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-[#080D1A] dark:text-slate-400"
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              {/* Visual UI Preview Frame */}
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#080D1A] sm:p-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {currentView.id.startsWith("storefront")
                      ? "https://elenzo.in"
                      : "ELEZIO Admin Panel (Private)"}
                  </span>
                </div>

                {activeView === "storefront-catalogue" ? (
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-white p-3 shadow-xs dark:bg-[#101827]">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                        <ShoppingBag className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                        <span>Product Catalogue &amp; Categories</span>
                      </div>
                      <span className="rounded bg-[#2563EB]/10 px-2 py-0.5 font-mono text-[11px] text-[#2563EB] dark:text-[#60A5FA]">
                        Responsive Grid
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {["Product Details", "Product Images", "Category Filter"].map(
                        (item) => (
                          <div
                            key={item}
                            className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#101827]"
                          >
                            <div className="flex h-12 items-center justify-center rounded bg-slate-100 dark:bg-[#080D1A]">
                              <ImageIcon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                            </div>
                            <p className="mt-2 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                              {item}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ) : null}

                {activeView === "storefront-checkout" ? (
                  <div className="mt-4 space-y-2.5">
                    {[
                      {
                        icon: ShoppingBag,
                        title: "Shopping Cart",
                        detail: "Add, remove, and update item quantities",
                      },
                      {
                        icon: CheckCircle2,
                        title: "Checkout & Customer Accounts",
                        detail: "Address & order confirmation workflow",
                      },
                      {
                        icon: Truck,
                        title: "Orders & Tracking",
                        detail: "Real-time customer order status visibility",
                      },
                    ].map((row) => {
                      const RowIcon = row.icon;
                      return (
                        <div
                          key={row.title}
                          className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#101827]"
                        >
                          <RowIcon className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-white">
                              {row.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {row.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {activeView === "admin-products" ? (
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {[
                      { icon: LayoutDashboard, label: "Dashboard Overview" },
                      { icon: Box, label: "Product & Inventory Management" },
                      { icon: Tag, label: "Category Management" },
                      { icon: CheckCircle2, label: "Brand Management" },
                    ].map((card) => {
                      const CardIcon = card.icon;
                      return (
                        <div
                          key={card.label}
                          className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#101827]"
                        >
                          <CardIcon className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                          <p className="mt-2 text-xs font-medium text-slate-800 dark:text-slate-200">
                            {card.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {activeView === "admin-orders" ? (
                  <div className="mt-4 space-y-2.5">
                    {[
                      "Order Management — review & update fulfillment status",
                      "Coupon Management — create & toggle promotional discounts",
                      "Banner Management — update storefront promotional banners",
                    ].map((line) => (
                      <div
                        key={line}
                        className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-[#101827] dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {currentView.caption}
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
