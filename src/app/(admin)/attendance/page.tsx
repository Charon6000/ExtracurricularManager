"use client";

import { useState } from "react";
import { MaterialIcon } from "@/components/material-icon";
import Link from "next/link";

type FilterKey = "today" | "week" | "range";

const classItems = [
  {
    id: 1,
    time: "08:00",
    name: "Matematyka Rozszerzona",
    room: "Klasa 3C \u2022 Sala 204",
    obecni: 28,
    nieobecni: 2,
    brakOdp: 0,
  },
  {
    id: 2,
    time: "09:45",
    name: "Fizyka Doświadczalna",
    room: "Klasa 4A \u2022 Sala 102",
    obecni: 24,
    nieobecni: 4,
    brakOdp: 2,
  },
  {
    id: 3,
    time: "11:30",
    name: "Informatyka Stosowana",
    room: "Klasa 2B \u2022 Lab 3",
    obecni: 30,
    nieobecni: 0,
    brakOdp: 1,
  },
];

export default function AttendancePage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("today");

  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Profile Card + Quick Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-slate-200 dark:bg-slate-800 rounded-full h-16 w-16 overflow-hidden border-2 border-primary flex items-center justify-center text-lg font-bold text-slate-600">
            JK
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold">Jan Kowalski</h1>
            <p className="text-primary font-medium">Nauczyciel Dyżurny</p>
          </div>
        </div>
        {/* Quick Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <button
            onClick={() => setActiveFilter("today")}
            className={`flex h-10 items-center justify-center gap-2 rounded-full px-5 font-bold whitespace-nowrap ${
              activeFilter === "today"
                ? "bg-primary text-background-dark"
                : "bg-primary/10 dark:bg-primary/20 font-semibold"
            }`}
          >
            <span>Dzisiaj</span>
            <MaterialIcon icon="expand_more" className="text-sm" />
          </button>
          <button
            onClick={() => setActiveFilter("week")}
            className={`flex h-10 items-center justify-center gap-2 rounded-full px-5 font-semibold whitespace-nowrap ${
              activeFilter === "week"
                ? "bg-primary text-background-dark font-bold"
                : "bg-primary/10 dark:bg-primary/20"
            }`}
          >
            <span>Ten tydzień</span>
            <MaterialIcon icon="expand_more" className="text-sm" />
          </button>
          <button
            onClick={() => setActiveFilter("range")}
            className={`flex h-10 items-center justify-center gap-2 rounded-full px-5 font-semibold whitespace-nowrap ${
              activeFilter === "range"
                ? "bg-primary text-background-dark font-bold"
                : "bg-primary/10 dark:bg-primary/20"
            }`}
          >
            <span>Zakres dat</span>
            <MaterialIcon icon="date_range" className="text-sm" />
          </button>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Obecni */}
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-slate-900 border border-primary/10 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 dark:text-slate-400 font-medium">Obecni</p>
            <MaterialIcon icon="person_check" className="text-primary" />
          </div>
          <p className="text-3xl font-bold">142</p>
          <div className="flex items-center gap-1 text-primary text-sm font-bold">
            <MaterialIcon icon="trending_up" className="text-xs" />
            <span>+5.2% vs wczoraj</span>
          </div>
        </div>

        {/* Nieobecni */}
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-slate-900 border border-primary/10 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 dark:text-slate-400 font-medium">Nieobecni</p>
            <MaterialIcon icon="person_remove" className="text-red-500" />
          </div>
          <p className="text-3xl font-bold">12</p>
          <div className="flex items-center gap-1 text-red-500 text-sm font-bold">
            <MaterialIcon icon="trending_down" className="text-xs" />
            <span>-2.1% vs wczoraj</span>
          </div>
        </div>

        {/* Brak odpowiedzi */}
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-slate-900 border border-primary/10 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 dark:text-slate-400 font-medium">Brak odpowiedzi</p>
            <MaterialIcon icon="pending" className="text-amber-500" />
          </div>
          <p className="text-3xl font-bold">8</p>
          <div className="flex items-center gap-1 text-slate-500 text-sm font-medium">
            <MaterialIcon icon="horizontal_rule" className="text-xs" />
            <span>Bez zmian</span>
          </div>
        </div>
      </div>

      {/* Classes List */}
      <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-primary/10 shadow-sm">
        <div className="p-6 border-b border-primary/5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Lista zajęć i podsumowanie</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Sortuj wg:</span>
            <select className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer">
              <option>Godziny rozpoczęcia</option>
              <option>Nazwy klasy</option>
              <option>Statusu</option>
            </select>
          </div>
        </div>
        <div className="divide-y divide-primary/5">
          {classItems.map((item) => (
            <div
              key={item.id}
              className="p-6 flex flex-col lg:flex-row lg:items-center gap-6 hover:bg-primary/5 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-[200px]">
                <div className="h-12 w-12 rounded-lg bg-primary/20 flex flex-col items-center justify-center text-primary font-bold">
                  <span className="text-xs uppercase">Godz.</span>
                  <span>{item.time}</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-slate-500 font-medium">{item.room}</p>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-3 gap-4 lg:px-8">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Obecni</span>
                  <span className="text-xl font-bold text-primary">{item.obecni}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nieobecni</span>
                  <span className="text-xl font-bold text-red-400">{item.nieobecni}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Brak odp.</span>
                  <span className="text-xl font-bold text-amber-500">{item.brakOdp}</span>
                </div>
              </div>
              <div className="flex items-center justify-end">
                <button className="px-4 py-2 bg-primary/10 hover:bg-primary rounded-full text-sm font-bold transition-all">
                  Szczegóły
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 text-center">
          <button className="text-primary font-bold text-sm hover:underline">
            Pokaż wszystkie zajęcia dzisiaj
          </button>
        </div>
      </div>
    </div>
  );
}
