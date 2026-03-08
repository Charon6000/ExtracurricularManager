"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { PageHeader } from "@/components/page-header";
import { mockClasses } from "@/lib/mock-data";

type FilterTab = "all" | "active" | "planned" | "cancelled";

const tabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "Wszystkie" },
  { key: "active", label: "Aktywne" },
  { key: "planned", label: "Planowane" },
  { key: "cancelled", label: "Anulowane" },
];

function statusBadge(status: "active" | "planned" | "cancelled") {
  switch (status) {
    case "active":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
          Aktywne
        </span>
      );
    case "planned":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
          Planowane
        </span>
      );
    case "cancelled":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
          Anulowane
        </span>
      );
  }
}

export default function ClassesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  const filteredClasses = mockClasses.filter((cls) => {
    if (activeFilter === "all") return true;
    return cls.status === activeFilter;
  });

  return (
    <section className="flex flex-col gap-8 max-w-7xl mx-auto w-full">
      <PageHeader
        title="Zarzadzanie zajeciami"
        description="Przegladaj i zarzadzaj zajeciami w placowce."
      >
        <Link
          href="/classes/new"
          className="flex items-center justify-center gap-2 bg-primary px-6 py-3 rounded-full font-bold text-slate-900 hover:brightness-110 transition-all"
        >
          <MaterialIcon icon="add_circle" />
          Utworz zajecia
        </Link>
      </PageHeader>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeFilter === tab.key
                ? "bg-primary text-slate-900 font-bold"
                : "bg-white border border-slate-200 hover:border-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table card */}
      <div className="bg-white rounded-2xl border border-primary/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Nazwa zajec
                </th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Prowadzacy
                </th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Dzien/Godzina
                </th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Sala
                </th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Uczniowie
                </th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Akcje
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {filteredClasses.map((cls) => (
                <tr
                  key={cls.id}
                  className="hover:bg-primary/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900">{cls.name}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {cls.instructor}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {cls.dayOfWeek}, {cls.startTime}-{cls.endTime}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {cls.room}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {cls.studentsCount}/{cls.maxStudents}
                  </td>
                  <td className="px-6 py-4">{statusBadge(cls.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/classes/${cls.id}`}
                        className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors"
                        title="Podglad"
                      >
                        <MaterialIcon icon="visibility" className="text-lg" />
                      </Link>
                      <button
                        className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors"
                        title="Edytuj"
                      >
                        <MaterialIcon icon="edit" className="text-lg" />
                      </button>
                      <Link
                        href={`/classes/${cls.id}/qr`}
                        className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors"
                        title="Kod QR"
                      >
                        <MaterialIcon
                          icon="qr_code_2"
                          className="text-lg"
                        />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-primary/5">
          <p className="text-sm text-slate-500">
            Pokazano 1-{filteredClasses.length} z {filteredClasses.length} zajec
          </p>
          <div className="flex items-center gap-1">
            <button
              className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 text-slate-400 cursor-not-allowed"
              disabled
            >
              Poprzednia
            </button>
            <button className="px-3 py-1.5 text-sm rounded-lg bg-primary text-slate-900 font-bold">
              1
            </button>
            <button className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 text-slate-600 hover:border-primary transition-colors">
              Nastepna
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
