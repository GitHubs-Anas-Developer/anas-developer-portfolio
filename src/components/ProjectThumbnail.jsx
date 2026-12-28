import {
  BarChart3,
  Briefcase,
  CalendarClock,
  Code2,
  CreditCard,
  GraduationCap,
  Headphones,
  Kanban,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
  Store,
  Users,
  Wallet,
} from "lucide-react";

const UPCOMING_ICON_MAP = {
  "crm-management-system": Users,
  "project-management-saas": Kanban,
  "pos-inventory-system": Store,
  "appointment-booking-system": CalendarClock,
  "learning-management-system": GraduationCap,
  "hr-management-system": Briefcase,
  "helpdesk-ticketing-system": Headphones,
};

export function ProjectThumbnail({ projectId }) {
  if (projectId === "elezio") {
    if (UPCOMING_ICON_MAP[projectId]) {
    const PlannedIcon = UPCOMING_ICON_MAP[projectId];
    return (
      <div className="relative overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-[#080D1A]/80">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            MERN Blueprint
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#101827]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
              <PlannedIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                Planned Architecture
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                MongoDB · Express · React · Node
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-[#2563EB]/10 via-slate-50 to-white p-4 dark:border-slate-800 dark:from-[#2563EB]/20 dark:via-[#080D1A] dark:to-[#101827]">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500/80" />
            <span className="h-2 w-2 rounded-full bg-amber-500/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            elenzo.in
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 dark:border-slate-800 dark:bg-[#101827]">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Storefront</span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-1/2 rounded bg-slate-100 dark:bg-slate-800" />
            </div>
          </div>

          <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 dark:border-slate-800 dark:bg-[#101827]">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admin Panel</span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-2/3 rounded bg-slate-100 dark:bg-slate-800" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "cashflow") {
    if (UPCOMING_ICON_MAP[projectId]) {
    const PlannedIcon = UPCOMING_ICON_MAP[projectId];
    return (
      <div className="relative overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-[#080D1A]/80">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            MERN Blueprint
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#101827]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
              <PlannedIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                Planned Architecture
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                MongoDB · Express · React · Node
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-emerald-500/10 via-slate-50 to-white p-4 dark:border-slate-800 dark:from-emerald-500/15 dark:via-[#080D1A] dark:to-[#101827]">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500/80" />
            <span className="h-2 w-2 rounded-full bg-amber-500/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            cashflow-lemon-sigma.vercel.app
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 dark:border-slate-800 dark:bg-[#101827]">
            <Wallet className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
            <p className="mt-1.5 text-[10px] font-medium text-slate-700 dark:text-slate-300">
              Accounts
            </p>
          </div>
          <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 dark:border-slate-800 dark:bg-[#101827]">
            <CreditCard className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <p className="mt-1.5 text-[10px] font-medium text-slate-700 dark:text-slate-300">
              Budgets
            </p>
          </div>
          <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 dark:border-slate-800 dark:bg-[#101827]">
            <BarChart3 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <p className="mt-1.5 text-[10px] font-medium text-slate-700 dark:text-slate-300">
              Reports
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (UPCOMING_ICON_MAP[projectId]) {
    const PlannedIcon = UPCOMING_ICON_MAP[projectId];
    return (
      <div className="relative overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-[#080D1A]/80">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            MERN Blueprint
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#101827]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
              <PlannedIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                Planned Architecture
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                MongoDB · Express · React · Node
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-[#2563EB]/10 via-slate-50 to-white p-4 dark:border-slate-800 dark:from-[#2563EB]/15 dark:via-[#080D1A] dark:to-[#101827]">
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/80" />
          <span className="h-2 w-2 rounded-full bg-amber-500/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
        </div>
        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
          anas-developer-portfolio
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#101827]">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#2563EB] text-white">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold tracking-wider text-slate-900 dark:text-white">
              ANAS DEVELOPER
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              Next.js App Router · Tailwind v4
            </p>
          </div>
        </div>
        <LayoutDashboard className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
      </div>
    </div>
  );
}
