"use client";

import { use } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { mockClasses } from "@/lib/mock-data";

const studentRows = [
  {
    id: "s1",
    name: "Jan Kowalski",
    initials: "JK",
    studentId: "UCZ-001",
    status: "present" as const,
  },
  {
    id: "s2",
    name: "Zofia Nowak",
    initials: "ZN",
    studentId: "UCZ-002",
    status: "present" as const,
  },
  {
    id: "s3",
    name: "Jakub Wisniewski",
    initials: "JW",
    studentId: "UCZ-003",
    status: "absent" as const,
  },
  {
    id: "s4",
    name: "Maja Wozniak",
    initials: "MW",
    studentId: "UCZ-004",
    status: "late" as const,
  },
];

function attendanceBadge(status: "present" | "absent" | "late") {
  switch (status) {
    case "present":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
          <MaterialIcon icon="check_circle" className="text-sm" />
          Obecny
        </span>
      );
    case "absent":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
          <MaterialIcon icon="cancel" className="text-sm" />
          Nieobecny
        </span>
      );
    case "late":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">
          <MaterialIcon icon="schedule" className="text-sm" />
          Spozniony
        </span>
      );
  }
}

export default function ClassDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const cls = mockClasses.find((c) => c.id === id) || mockClasses[0];

  return (
    <section className="max-w-5xl mx-auto w-full space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
            Warsztaty
          </div>
          <h1 className="text-slate-900 text-3xl md:text-4xl font-extrabold tracking-tight">
            {cls.name}
          </h1>
          <p className="text-slate-500 flex items-center gap-2">
            <MaterialIcon icon="analytics" className="text-sm text-primary" />
            Panel koordynatora &bull; Zarzadzanie lekcja i frekwencja
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-200 text-slate-900 font-bold rounded-xl hover:bg-slate-300 transition-colors">
            <MaterialIcon icon="edit" />
            Edytuj
          </button>
          <Link
            href={`/classes/${cls.id}/qr`}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-primary text-slate-900 font-bold rounded-xl hover:brightness-110 transition-all shadow-lg shadow-primary/20"
          >
            <MaterialIcon icon="qr_code_2" />
            Generuj QR
          </Link>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-primary/10 shadow-sm flex items-center gap-4">
          <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <MaterialIcon icon="calendar_today" className="text-primary" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Data i godzina</p>
            <p className="text-sm font-bold">{cls.dayOfWeek}, {cls.startTime}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-primary/10 shadow-sm flex items-center gap-4">
          <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <MaterialIcon icon="person" className="text-primary" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Wolontariusz</p>
            <p className="text-sm font-bold">{cls.instructor}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-primary/10 shadow-sm flex items-center gap-4">
          <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <MaterialIcon icon="location_on" className="text-primary" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Lokalizacja</p>
            <p className="text-sm font-bold">{cls.room}</p>
          </div>
        </div>
      </div>

      {/* Students List Section */}
      <div className="bg-white rounded-3xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-primary/10 flex justify-between items-center">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <MaterialIcon icon="groups" className="text-primary" />
            Lista uczniow i frekwencja
          </h3>
          <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium">
            {studentRows.length} uczniow
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Uczen
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">
                  Status frekwencji
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                  Akcje
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {studentRows.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-primary/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold">
                        {student.initials}
                      </div>
                      <p className="text-sm font-semibold">{student.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    #{student.studentId}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {attendanceBadge(student.status)}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-primary transition-colors">
                      <MaterialIcon icon="more_vert" className="text-lg" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50 flex justify-center">
          <button className="text-primary text-sm font-bold hover:underline">
            Pokaz wszystkich uczniow ({studentRows.length})
          </button>
        </div>
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
          <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MaterialIcon icon="analytics" className="text-primary" />
            Statystyki lekcji
          </h4>
          <div className="flex justify-between items-center">
            <div className="text-center px-4">
              <p className="text-2xl font-black text-primary">85%</p>
              <p className="text-xs text-slate-500 font-medium">Frekwencja</p>
            </div>
            <div className="h-10 w-px bg-primary/20" />
            <div className="text-center px-4">
              <p className="text-2xl font-black text-slate-900">10</p>
              <p className="text-xs text-slate-500 font-medium">Obecnych</p>
            </div>
            <div className="h-10 w-px bg-primary/20" />
            <div className="text-center px-4">
              <p className="text-2xl font-black text-slate-900">2</p>
              <p className="text-xs text-slate-500 font-medium">Nieobecnych</p>
            </div>
          </div>
        </div>

        <div className="relative group cursor-pointer overflow-hidden rounded-2xl h-40">
          <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
            <MaterialIcon icon="map" className="text-slate-400 text-4xl" />
            <p className="absolute bottom-4 left-4 text-xs font-bold bg-white px-2 py-1 rounded">
              Kliknij aby zobaczyc mape
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
