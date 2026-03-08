"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { mockStudents } from "@/lib/mock-data";

export default function NewClassPage() {
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);

  function toggleStudent(id: string) {
    setSelectedStudents((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
  }

  return (
    <section className="flex flex-1 justify-center">
      <div className="flex flex-col max-w-[800px] flex-1">
        <div className="mb-8">
          <h1 className="text-slate-900 text-4xl font-extrabold leading-tight tracking-tight mb-2">
            Nowe zajecia
          </h1>
          <p className="text-slate-600 text-base">
            Uzupelnij szczegoly, aby dodac nowe wydarzenie do grafiku.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-xl border border-primary/10 shadow-sm space-y-6">
            {/* Nazwa zajec */}
            <div>
              <label className="flex flex-col gap-2">
                <span className="text-slate-700 text-sm font-semibold ml-1">
                  Nazwa zajec
                </span>
                <input
                  type="text"
                  placeholder="np. Warsztaty programowania Python"
                  className="w-full rounded-xl border-primary/20 bg-background-light focus:border-primary focus:ring-primary h-14 px-5 text-base"
                />
              </label>
            </div>

            {/* Opis programu */}
            <div>
              <label className="flex flex-col gap-2">
                <span className="text-slate-700 text-sm font-semibold ml-1">
                  Opis programu
                </span>
                <textarea
                  placeholder="Opisz krotko zakres materialu i cele zajec..."
                  className="w-full rounded-xl border-primary/20 bg-background-light focus:border-primary focus:ring-primary min-h-[120px] p-5 text-base"
                />
              </label>
            </div>

            {/* 2-col: Wolontariusz + Sala */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-slate-700 text-sm font-semibold ml-1">
                  Wolontariusz prowadzacy
                </span>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border-primary/20 bg-background-light focus:border-primary focus:ring-primary h-14 px-5 text-base pr-12">
                    <option disabled value="">
                      Wybierz z listy
                    </option>
                    <option>Adam Nowak</option>
                    <option>Marta Kowalska</option>
                    <option>Janusz Wisniewski</option>
                  </select>
                  <MaterialIcon
                    icon="expand_more"
                    className="absolute right-4 top-4 text-primary pointer-events-none"
                  />
                </div>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-slate-700 text-sm font-semibold ml-1">
                  Lokalizacja (Sala)
                </span>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border-primary/20 bg-background-light focus:border-primary focus:ring-primary h-14 px-5 text-base pr-12">
                    <option disabled value="">
                      Wybierz sale
                    </option>
                    <option>Sala konferencyjna A</option>
                    <option>Pracownia komputerowa 102</option>
                    <option>Laboratorium 4</option>
                  </select>
                  <MaterialIcon
                    icon="location_on"
                    className="absolute right-4 top-4 text-primary pointer-events-none"
                  />
                </div>
              </label>
            </div>

            {/* 2-col: Data + Godzina */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-slate-700 text-sm font-semibold ml-1">
                  Data
                </span>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full rounded-xl border-primary/20 bg-background-light focus:border-primary focus:ring-primary h-14 px-5 text-base"
                  />
                </div>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-slate-700 text-sm font-semibold ml-1">
                  Godzina
                </span>
                <div className="relative">
                  <input
                    type="time"
                    className="w-full rounded-xl border-primary/20 bg-background-light focus:border-primary focus:ring-primary h-14 px-5 text-base"
                  />
                </div>
              </label>
            </div>

            {/* Przypisani uczniowie */}
            <div>
              <label className="flex flex-col gap-2">
                <span className="text-slate-700 text-sm font-semibold ml-1">
                  Przypisani uczniowie (Multi-select)
                </span>
                <div className="border border-primary/20 rounded-xl bg-background-light p-4 max-h-48 overflow-y-auto">
                  <div className="space-y-2">
                    {mockStudents.map((student) => (
                      <label
                        key={student.id}
                        className="flex items-center gap-3 p-2 hover:bg-primary/5 rounded-lg cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={selectedStudents.includes(student.id)}
                          onChange={() => toggleStudent(student.id)}
                          className="rounded border-primary/40 text-primary focus:ring-primary"
                        />
                        <span className="text-slate-800">
                          {student.firstName} {student.lastName}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 mt-1 ml-1">
                  Mozesz wybrac wielu uczniow z powyzszej listy.
                </p>
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 h-16 bg-primary text-background-dark font-bold text-lg rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              <MaterialIcon icon="check_circle" />
              Utworz zajecia
            </button>
            <Link
              href="/classes"
              className="h-16 px-10 border-2 border-primary/20 text-slate-700 font-bold rounded-xl hover:bg-primary/5 transition-colors flex items-center justify-center"
            >
              Anuluj
            </Link>
          </div>
        </form>

        <footer className="mt-12 text-center text-slate-400 text-sm">
          <p>&copy; 2024 System Zarzadzania Wolontariatem. Wszystkie prawa zastrzezone.</p>
        </footer>
      </div>
    </section>
  );
}
