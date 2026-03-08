"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { mockStudents } from "@/lib/mock-data";

const tabs = ["Wszyscy", "Aktywni", "Oczekujacy", "Archiwalni"] as const;

function attendanceColor(value: number) {
  if (value >= 70) return "bg-primary";
  if (value >= 50) return "bg-orange-500";
  return "bg-red-500";
}

export default function StudentsPage() {
  const [activeTab, setActiveTab] = useState<string>("Wszyscy");

  return (
    <section className="flex flex-col max-w-[1440px] mx-auto w-full">
      {/* Page Title & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">Lista uczniow</h1>
          <p className="text-slate-500 dark:text-slate-400">Zarzadzaj baza danych uczniow, monitoruj ich frekwencje i przypisania do zajec.</p>
        </div>
        <Link
          href="/students/new"
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-background-dark font-bold py-3 px-6 rounded-full transition-all shadow-lg shadow-primary/20"
        >
          <MaterialIcon icon="person_add" />
          <span>Dodaj ucznia</span>
        </Link>
      </div>

      {/* Tabs & Filters */}
      <div className="bg-white dark:bg-slate-900/50 rounded-xl p-2 mb-6 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-lg text-sm transition-colors ${
              activeTab === tab
                ? "bg-primary text-background-dark font-bold"
                : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table Container */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  Imie i nazwisko
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  Wolontariusz
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  Zapisane zajecia
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  Frekwencja (%)
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider text-right">
                  Akcje
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {mockStudents.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                >
                  {/* Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                        student.volunteer
                          ? "bg-primary/20 text-primary"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-400"
                      }`}>
                        {student.initials}
                      </div>
                      <span className="font-semibold">
                        {student.firstName} {student.lastName}
                      </span>
                    </div>
                  </td>

                  {/* Volunteer */}
                  <td className="px-6 py-4">
                    {student.volunteer ? (
                      <div className="flex items-center gap-2">
                        <MaterialIcon
                          icon="volunteer_activism"
                          className="text-slate-400 text-sm"
                        />
                        <span className="text-slate-700 dark:text-slate-300">{student.volunteer}</span>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic text-sm">
                        Brak przypisania
                      </span>
                    )}
                  </td>

                  {/* Classes */}
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {student.classes.map((cls) => (
                        <span
                          key={cls}
                          className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400"
                        >
                          {cls}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Attendance */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${attendanceColor(student.attendance)}`}
                          style={{ width: `${student.attendance}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {student.attendance}%
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/students/${student.id}`}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 transition-colors"
                        title="Szczegoly"
                      >
                        <MaterialIcon icon="visibility" />
                      </Link>
                      <button
                        className="p-2 hover:bg-primary/20 hover:text-primary rounded-lg text-slate-600 dark:text-slate-400 transition-colors"
                        title="Edytuj"
                      >
                        <MaterialIcon icon="edit" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Wyswietlono 1-{mockStudents.length} z 128 uczniow
          </p>
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 cursor-not-allowed">
              <MaterialIcon icon="chevron_left" className="text-sm" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-background-dark font-bold text-xs">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs transition-colors">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs transition-colors">
              3
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <MaterialIcon icon="chevron_right" className="text-sm" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
              <MaterialIcon icon="group" />
            </div>
            <span className="text-slate-500 text-sm font-medium">Suma uczniow</span>
          </div>
          <p className="text-2xl font-bold">1,284</p>
          <p className="text-xs text-primary mt-1 flex items-center gap-1">
            <MaterialIcon icon="trending_up" className="text-[14px]" />
            +12% w tym miesiacu
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-primary/20 text-primary rounded-lg">
              <MaterialIcon icon="how_to_reg" />
            </div>
            <span className="text-slate-500 text-sm font-medium">Srednia frekwencja</span>
          </div>
          <p className="text-2xl font-bold">88.4%</p>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1 mt-3 overflow-hidden">
            <div className="bg-primary h-full" style={{ width: "88%" }} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-lg">
              <MaterialIcon icon="warning" />
            </div>
            <span className="text-slate-500 text-sm font-medium">Wymaga uwagi</span>
          </div>
          <p className="text-2xl font-bold">14 uczniow</p>
          <p className="text-xs text-slate-500 mt-1 italic">Frekwencja ponizej 50%</p>
        </div>
      </div>
    </section>
  );
}
