"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { mockAnnouncements } from "@/lib/mock-data";

type FilterTab = "all" | "active" | "draft" | "archived";

const tabs: { key: FilterTab; label: string; count?: number }[] = [
  { key: "all", label: "Wszystkie", count: 24 },
  { key: "active", label: "Aktywne" },
  { key: "draft", label: "Szkice" },
  { key: "archived", label: "Archiwalne" },
];

const iconConfigs = [
  { icon: "construction", bg: "bg-primary/10 text-primary" },
  { icon: "fitness_center", bg: "bg-blue-500/10 text-blue-500" },
  { icon: "warning", bg: "bg-red-500/10 text-red-500" },
  { icon: "celebration", bg: "bg-amber-500/10 text-amber-500" },
];

function getIconConfig(index: number) {
  return iconConfigs[index % iconConfigs.length];
}

export default function AnnouncementsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  const filteredAnnouncements = mockAnnouncements.filter((a) => {
    if (activeFilter === "all") return true;
    return a.status === activeFilter;
  });

  return (
    <div className="max-w-5xl mx-auto w-full">
      {/* Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Wszystkie ogloszenia</h1>
          <p className="text-slate-500 dark:text-slate-400">Zarzadzaj komunikacja wewnetrzna w Twojej organizacji.</p>
        </div>
        <Link
          href="/announcements/new"
          className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-slate-900 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20"
        >
          <MaterialIcon icon="add_circle" />
          Dodaj ogloszenie
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-primary/10 mb-6 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key)}
            className={`flex items-center px-6 py-4 border-b-2 font-medium whitespace-nowrap ${
              activeFilter === tab.key
                ? "border-primary text-primary font-bold"
                : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            {tab.label}
            {activeFilter === tab.key && tab.count && (
              <span className="ml-2 bg-primary/20 text-[10px] px-2 py-0.5 rounded-full">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Announcement cards */}
      <div className="space-y-4">
        {filteredAnnouncements.map((announcement, index) => {
          const iconConfig = getIconConfig(index);
          return (
            <div
              key={announcement.id}
              className={`group flex flex-col md:flex-row gap-4 bg-white dark:bg-slate-800/40 p-5 rounded-xl border border-primary/5 hover:border-primary/30 transition-all shadow-sm ${
                index === 3 ? "opacity-80" : ""
              }`}
            >
              {/* Left icon */}
              <div
                className={`flex items-center justify-center rounded-xl shrink-0 size-14 ${iconConfig.bg}`}
              >
                <MaterialIcon icon={iconConfig.icon} className="text-3xl" />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                    {announcement.title}
                  </h3>
                  {announcement.priority === "high" && (
                    <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      Wazne
                    </span>
                  )}
                  {announcement.priority === "low" && (
                    <span className="bg-red-500/10 text-red-500 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      Pilne
                    </span>
                  )}
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-1 mb-2">
                  {announcement.content}
                </p>
                <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                  <div className="flex items-center gap-1">
                    <MaterialIcon icon="groups" className="text-sm" />
                    {announcement.recipients}
                  </div>
                  <div className="flex items-center gap-1">
                    <MaterialIcon icon="calendar_today" className="text-sm" />
                    {announcement.date}
                  </div>
                </div>
              </div>

              {/* More button */}
              <div className="flex items-center md:flex-col justify-end gap-2 shrink-0">
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                  <MaterialIcon icon="more_vert" className="text-slate-400" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-10 text-sm font-medium">
        <p className="text-slate-500">
          Pokazano {filteredAnnouncements.length} z {mockAnnouncements.length} ogloszen
        </p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-primary/10 rounded-lg disabled:opacity-50" disabled>
            Poprzednia
          </button>
          <button className="px-4 py-2 bg-primary text-slate-900 rounded-lg">
            Nastepna
          </button>
        </div>
      </div>
    </div>
  );
}
