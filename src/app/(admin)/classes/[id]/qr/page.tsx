"use client";

import { use } from "react";
import { MaterialIcon } from "@/components/material-icon";
import { mockClasses } from "@/lib/mock-data";

export default function ClassQRPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const cls = mockClasses.find((c) => c.id === id) || mockClasses[0];

  return (
    <section className="flex flex-1 justify-center">
      <div className="flex flex-col max-w-[960px] flex-1">
        {/* Content Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 px-4 md:px-10 py-4 bg-white rounded-t-xl">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center size-10 rounded-full bg-primary/10 text-primary">
              <MaterialIcon icon="qr_code_2" />
            </div>
            <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">
              QR kod zajęć
            </h2>
          </div>
          <div className="flex gap-2">
            <button className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
              <MaterialIcon icon="share" />
            </button>
            <button className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
              <MaterialIcon icon="close" />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="bg-white rounded-b-xl shadow-sm overflow-hidden">
          {/* Title area */}
          <div className="flex flex-wrap justify-between items-end gap-3 p-6 md:p-8">
            <div className="flex min-w-72 flex-col gap-2">
              <h1 className="text-slate-900 text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
                {cls.name}
              </h1>
              <p className="text-primary font-semibold tracking-wide text-sm flex items-center gap-2">
                <MaterialIcon icon="fingerprint" className="text-base" />
                ID: {cls.id}
              </p>
            </div>
            <div className="hidden md:block">
              <span className="px-4 py-2 rounded-full bg-primary/20 text-slate-800 font-bold text-sm">
                Status: Aktywny
              </span>
            </div>
          </div>

          {/* QR Code area */}
          <div className="flex w-full justify-center p-6 md:p-8 bg-slate-50">
            <div className="relative w-full max-w-[400px] aspect-square bg-white p-8 rounded-xl shadow-xl flex items-center justify-center overflow-hidden border-4 border-primary/20">
              <div className="flex flex-col items-center justify-center gap-4">
                <MaterialIcon
                  icon="qr_code_2"
                  className="text-7xl text-primary/40"
                />
                <p className="text-lg font-bold text-slate-400">Kod QR</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
                <MaterialIcon icon="functions" className="text-[200px]" />
              </div>
            </div>
          </div>

          {/* Info cards */}
          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col p-4 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">
                Data zajec
              </p>
              <div className="flex items-center gap-3">
                <MaterialIcon icon="calendar_today" className="text-primary" />
                <p className="text-slate-900 text-lg font-semibold">{cls.dayOfWeek}</p>
              </div>
            </div>
            <div className="flex flex-col p-4 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">
                Godziny trwania
              </p>
              <div className="flex items-center gap-3">
                <MaterialIcon icon="schedule" className="text-primary" />
                <p className="text-slate-900 text-lg font-semibold">
                  {cls.startTime} — {cls.endTime}
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col items-center gap-4 px-6 md:px-8 pb-10">
            <button className="flex items-center justify-center gap-3 w-full max-w-[480px] h-14 bg-primary text-slate-900 rounded-full font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
              <MaterialIcon icon="download" />
              <span>Pobierz kod QR</span>
            </button>
            <button className="flex items-center justify-center gap-3 w-full max-w-[480px] h-14 bg-slate-100 text-slate-900 rounded-full font-bold text-lg hover:bg-slate-200 transition-colors">
              <MaterialIcon icon="refresh" />
              <span>Wygeneruj nowy kod</span>
            </button>
            <p className="text-slate-400 text-sm mt-4 text-center">
              Kod QR jest unikalny dla tej sesji zajec i wygasa automatycznie po ich zakonczeniu.
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 flex justify-center gap-6 py-4">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <MaterialIcon icon="verified_user" className="text-base" />
            Bezpieczne polaczenie
          </div>
        </footer>
      </div>
    </section>
  );
}
