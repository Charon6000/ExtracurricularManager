"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";

interface NavItem {
  label: string;
  icon: string;
  href: string;
  matchPaths: string[];
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    icon: "dashboard",
    href: "/dashboard",
    matchPaths: ["/dashboard"],
  },
  {
    label: "Użytkownicy",
    icon: "group",
    href: "/users",
    matchPaths: ["/users", "/students"],
  },
  {
    label: "Zajęcia",
    icon: "school",
    href: "/classes",
    matchPaths: ["/classes"],
  },
  {
    label: "Raporty",
    icon: "analytics",
    href: "/schedule",
    matchPaths: ["/schedule", "/attendance"],
  },
  {
    label: "Ogłoszenia",
    icon: "campaign",
    href: "/announcements",
    matchPaths: ["/announcements"],
  },
  {
    label: "Forum",
    icon: "forum",
    href: "/forum",
    matchPaths: ["/forum"],
  },
];

function isActive(pathname: string, matchPaths: string[]) {
  return matchPaths.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 border-r border-primary/5 p-4 flex flex-col gap-2">
      {navItems.map((item) => {
        const active = isActive(pathname, item.matchPaths);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
              active
                ? "bg-primary font-bold text-background-dark shadow-lg shadow-primary/20"
                : "text-slate-600 dark:text-slate-400 hover:bg-primary/10"
            }`}
          >
            <MaterialIcon icon={item.icon} />
            <span>{item.label}</span>
          </Link>
        );
      })}

      <div className="mt-auto border-t border-primary/5 pt-4">
        <Link
          href="#"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-red-500 transition-all hover:bg-red-500/10"
        >
          <MaterialIcon icon="logout" />
          <span>Wyloguj</span>
        </Link>
      </div>
    </aside>
  );
}
