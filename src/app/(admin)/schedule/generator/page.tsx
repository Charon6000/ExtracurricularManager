"use client";

import { useState } from "react";
import { MaterialIcon } from "@/components/material-icon";
import { PageHeader } from "@/components/page-header";

const participants = [
  {
    name: "Jan Kowalski",
    subtitle: "Uczestnik od 2023",
    info: "Preferuje poranki",
    color: "bg-primary",
    initials: "JK",
  },
  {
    name: "Zofia Nowak",
    subtitle: "Uczestnik od 2024",
    info: "Brak preferencji",
    color: "bg-blue-500",
    initials: "ZN",
  },
  {
    name: "Jakub Wisniewski",
    subtitle: "Uczestnik od 2022",
    info: "Preferuje popoludnia",
    color: "bg-orange-500",
    initials: "JW",
  },
];

const previewDays = ["Pon", "Wto", "Sro", "Czw", "Pia", "Sob", "Nie"];

const previewRows = [
  {
    title: "Warsztaty plastyczne",
    time: "Pon 09:00",
    color: "border-primary",
    match: 94,
    verified: true,
  },
  {
    title: "Zajecia sportowe",
    time: "Wto 14:00",
    color: "border-orange-400",
    match: 87,
    verified: false,
  },
];

type TabKey = "participants" | "parameters" | "history";

export default function ScheduleGeneratorPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("participants");
  const [priorityValue, setPriorityValue] = useState(75);
  const [optimizeTravel, setOptimizeTravel] = useState<"shortest" | "balanced">(
    "shortest"
  );
  const [includeLeaves, setIncludeLeaves] = useState(true);
  const [balanceLoad, setBalanceLoad] = useState(true);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "participants", label: "Uczestnicy i Wolontariusze" },
    { key: "parameters", label: "Parametry Algorytmu" },
    { key: "history", label: "Historia Generowan" },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <div className="mb-1 flex items-center gap-2 text-sm font-medium text-primary">
          <MaterialIcon icon="rocket_launch" className="text-lg" />
          Sztuczna Inteligencja
        </div>
        <PageHeader
          title="Generator Grafiku AI"
          description="Automatyczna optymalizacja grafiku zajec z wykorzystaniem algorytmow AI"
        >
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-primary/90">
            <MaterialIcon icon="auto_awesome" className="text-lg" />
            Generuj Nowy Grafik
          </button>
        </PageHeader>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "border-primary text-primary"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Aktywni Uczestnicy */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-slate-800">
              Aktywni Uczestnicy
            </h3>
            <div className="space-y-3">
              {participants.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between rounded-lg border border-slate-100 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${p.color}`}
                    >
                      {p.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {p.name}
                      </p>
                      <p className="text-xs text-slate-500">{p.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500">{p.info}</span>
                    <button className="rounded p-1 hover:bg-slate-100">
                      <MaterialIcon
                        icon="more_vert"
                        className="text-lg text-slate-400"
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Podglad proponowanego grafiku */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-slate-800">
              Podglad proponowanego grafiku
            </h3>
            {/* Day headers */}
            <div className="mb-3 grid grid-cols-7 gap-1 text-center">
              {previewDays.map((d) => (
                <span
                  key={d}
                  className="text-xs font-medium tracking-wider text-slate-500"
                >
                  {d}
                </span>
              ))}
            </div>
            {/* Preview rows */}
            <div className="space-y-3">
              {previewRows.map((row) => (
                <div
                  key={row.title}
                  className={`flex items-center justify-between rounded-lg border-l-4 bg-slate-50 p-4 ${row.color}`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {row.title}
                    </p>
                    <p className="text-xs text-slate-500">{row.time}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-primary">
                      {row.match}% dopasowania
                    </span>
                    {row.verified ? (
                      <MaterialIcon
                        icon="verified"
                        className="text-lg text-green-500"
                      />
                    ) : (
                      <MaterialIcon
                        icon="pending"
                        className="text-lg text-amber-500"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Parametry AI */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-slate-800">
              Parametry AI
            </h3>
            <div className="space-y-5">
              {/* Range slider */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700">
                    Priorytet stalego wolontariusza
                  </label>
                  <span className="text-xs font-bold text-primary">
                    Wysoki
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={priorityValue}
                  onChange={(e) => setPriorityValue(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-primary"
                />
              </div>

              {/* Optymalizacja dojazdu */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Optymalizacja dojazdu
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setOptimizeTravel("shortest")}
                    className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      optimizeTravel === "shortest"
                        ? "bg-primary text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    Najkrotsza
                  </button>
                  <button
                    onClick={() => setOptimizeTravel("balanced")}
                    className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      optimizeTravel === "balanced"
                        ? "bg-primary text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    Zbalansowana
                  </button>
                </div>
              </div>

              {/* Toggle switches */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">
                  Uwzglednij urlopy
                </span>
                <button
                  onClick={() => setIncludeLeaves(!includeLeaves)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    includeLeaves ? "bg-primary" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      includeLeaves ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">
                  Balans obciazenia
                </span>
                <button
                  onClick={() => setBalanceLoad(!balanceLoad)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    balanceLoad ? "bg-primary" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      balanceLoad ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <button className="w-full rounded-lg bg-primary/10 px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary/20">
                Zapisz parametry
              </button>
            </div>
          </div>

          {/* Gradient stat card */}
          <div className="rounded-xl bg-gradient-to-br from-primary to-green-500 p-6 text-white shadow-sm">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider opacity-90">
              Szybka Statystyka
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm opacity-90">Wolne sloty</span>
                <span className="text-2xl font-black">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm opacity-90">Oczekiwanie</span>
                <span className="text-2xl font-black">4</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
