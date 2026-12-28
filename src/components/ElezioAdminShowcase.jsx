"use client";

import { useState } from "react";
import {
  BarChart3,
  Bell,
  Boxes,
  CreditCard,
  FolderTree,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Mail,
  Package,
  Receipt,
  RotateCcw,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  Ticket,
  Truck,
  Users,
  Video,
} from "lucide-react";

const ICON_MAP = {
  LayoutDashboard,
  BarChart3,
  ShoppingBag,
  Truck,
  CreditCard,
  RotateCcw,
  Receipt,
  Package,
  FolderTree,
  Layers,
  Tag,
  Boxes,
  Ticket,
  Image: ImageIcon,
  Video,
  Star,
  Mail,
  Users,
  Bell,
  Settings,
};

export function ElezioAdminShowcase({ adminModuleGroups = [] }) {
  const [activeGroup, setActiveGroup] = useState(
    adminModuleGroups[0]?.group || "Overview"
  );

  if (!adminModuleGroups.length) return null;

  const currentGroup =
    adminModuleGroups.find((g) => g.group === activeGroup) ??
    adminModuleGroups[0];

  return (
    <div className="mt-8 border-t border-slate-200 pt-8 dark:border-slate-800">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Dedicated Admin Dashboard
          </span>
          <h4 className="mt-2 text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
            ELEZIO Admin Operations Suite
          </h4>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Verified admin modules implemented across 5 operational groups in
            the ELEZIO platform.
          </p>
        </div>
      </div>

      {/* Interactive Admin Dashboard Preview Frame */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#080D1A]">
        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#101827]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            ELEZIO Admin Panel · /admin
          </span>
          <span className="rounded bg-[#2563EB]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
            5 Module Groups
          </span>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Simulated Admin Sidebar */}
          <div className="border-b border-slate-200 bg-white/80 p-3 dark:border-slate-800 dark:bg-[#101827]/70 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-4">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Admin Sidebar
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5 lg:flex-col">
              {adminModuleGroups.map((group) => {
                const isSelected = group.group === currentGroup.group;
                return (
                  <button
                    key={group.group}
                    type="button"
                    onClick={() => setActiveGroup(group.group)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/25"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#080D1A]"
                    }`}
                  >
                    <span>{group.group}</span>
                    <span
                      className={`ml-2 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {group.modules.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Group Modules View */}
          <div className="p-4 sm:p-6 lg:col-span-8">
            <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
              <h5 className="text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                {currentGroup.group}
              </h5>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {currentGroup.description}
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {currentGroup.modules.map((mod) => {
                const Icon = ICON_MAP[mod.iconName] ?? LayoutDashboard;
                return (
                  <div
                    key={mod.name}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-[#101827]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {mod.name}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                        {mod.purpose}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Complete 5-Group Feature Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adminModuleGroups.map((group) => (
          <div
            key={group.group}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#080D1A]"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              {group.group}
            </p>
            <ul className="mt-3 space-y-2">
              {group.modules.map((mod) => {
                const Icon = ICON_MAP[mod.iconName] ?? LayoutDashboard;
                return (
                  <li
                    key={mod.name}
                    className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{mod.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
