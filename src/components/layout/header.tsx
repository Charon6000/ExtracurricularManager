"use client";

import { MaterialIcon } from "@/components/material-icon";

export function Header() {
  const today = new Date().toLocaleDateString("pl-PL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 py-4">
      {/* Left: Logo */}
      <div className="flex items-center gap-4">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-background-dark">
          <MaterialIcon icon="home_pin" className="font-bold" />
        </div>
        <h2 className="text-xl font-extrabold tracking-tight">
          Dom na Skraju
        </h2>
      </div>

      {/* Right: date, notifications, profile */}
      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-full bg-primary/10 px-4 py-2 md:flex">
          <MaterialIcon icon="calendar_today" className="text-sm text-primary" />
          <span className="text-sm font-semibold">{today}</span>
        </div>

        <button className="flex size-10 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors hover:bg-primary/20">
          <MaterialIcon icon="notifications" />
        </button>

        <div className="mx-1 h-10 w-[1px] bg-slate-200 dark:bg-slate-800" />

        <div className="flex items-center gap-3 pl-2">
          <div className="hidden text-right sm:block">
            <p className="text-xs font-bold leading-none">Superadmin</p>
            <p className="text-[10px] text-slate-500">Zarządzanie placówką</p>
          </div>
          <div className="size-10 overflow-hidden rounded-full border-2 border-primary bg-primary/30">
            <div className="flex h-full w-full items-center justify-center text-sm font-bold text-background-dark">
              SA
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
