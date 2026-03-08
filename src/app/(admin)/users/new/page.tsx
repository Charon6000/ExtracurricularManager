"use client";

import { MaterialIcon } from "@/components/material-icon";

export default function NewUserPage() {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // placeholder -- will be wired to a server action later
  }

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4">
      <div className="max-w-[800px] w-full space-y-8">
        {/* Header Section */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
            <MaterialIcon icon="person_add" className="text-sm" />
            System Zarzadzania Kontami
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-slate-100">Generowanie uzytkownika</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Wprowadz dane, aby utworzyc nowe konto i wyslac link aktywacyjny.</p>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-white/5 border border-primary/10 rounded-xl p-6 lg:p-10 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Data Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Imie</label>
                <input
                  type="text"
                  placeholder="np. Jan"
                  className="w-full rounded-xl border-primary/20 bg-background-light dark:bg-white/5 focus:border-primary focus:ring-primary h-14 px-5 transition-all outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Nazwisko</label>
                <input
                  type="text"
                  placeholder="np. Kowalski"
                  className="w-full rounded-xl border-primary/20 bg-background-light dark:bg-white/5 focus:border-primary focus:ring-primary h-14 px-5 transition-all outline-none"
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Adres Email</label>
                <input
                  type="email"
                  placeholder="jan.kowalski@example.com"
                  className="w-full rounded-xl border-primary/20 bg-background-light dark:bg-white/5 focus:border-primary focus:ring-primary h-14 px-5 transition-all outline-none"
                />
              </div>
            </div>

            {/* Role Selection */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Rola uzytkownika</label>
              <div className="relative">
                <select className="w-full appearance-none rounded-xl border-primary/20 bg-background-light dark:bg-white/5 focus:border-primary focus:ring-primary h-14 px-5 pr-12 transition-all outline-none">
                  <option disabled selected value="">Wybierz role...</option>
                  <option value="parent">Rodzic</option>
                  <option value="volunteer">Wolontariusz</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <MaterialIcon icon="expand_more" />
                </div>
              </div>
            </div>

            <hr className="border-primary/10" />

            {/* Conditional Section: Parent (Przypisz dziecko) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <MaterialIcon icon="family_restroom" className="text-primary" />
                  Dla Rodzica: Przypisz dziecko
                </h3>
                <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold uppercase tracking-tighter">Opcjonalne</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex-1 min-w-[200px] relative">
                  <input
                    type="text"
                    placeholder="Szukaj dziecka w bazie..."
                    className="w-full rounded-xl border-primary/20 bg-background-light dark:bg-white/5 focus:border-primary focus:ring-primary h-14 px-5 transition-all outline-none"
                  />
                </div>
                <button
                  type="button"
                  className="bg-primary/20 hover:bg-primary/30 text-slate-900 dark:text-slate-100 font-bold px-6 h-14 rounded-xl flex items-center gap-2 transition-all"
                >
                  <MaterialIcon icon="add" />
                  Dodaj do listy
                </button>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/10 px-4 py-2 rounded-full text-sm border border-primary/10">
                  <span>Kasia Kowalska (ID: 1290)</span>
                  <button type="button" className="text-slate-400 hover:text-red-500">
                    <MaterialIcon icon="close" className="text-xs" />
                  </button>
                </div>
              </div>
            </div>

            <hr className="border-primary/10" />

            {/* Conditional Section: Volunteer (Przypisz uczniow) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <MaterialIcon icon="school" className="text-primary" />
                  Dla Wolontariusza: Przypisz uczniow
                </h3>
                <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold uppercase tracking-tighter">Opcjonalne</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-4 rounded-xl bg-background-light dark:bg-white/5 border border-primary/10 cursor-pointer hover:border-primary transition-all">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary size-5" />
                  <span className="text-sm font-medium">Grupa Poranna (8:00 - 12:00)</span>
                </label>
                <label className="flex items-center gap-3 p-4 rounded-xl bg-background-light dark:bg-white/5 border border-primary/10 cursor-pointer hover:border-primary transition-all">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary size-5" />
                  <span className="text-sm font-medium">Grupa Popoludniowa (13:00 - 17:00)</span>
                </label>
              </div>
            </div>

            {/* Submit Button Section */}
            <div className="pt-6">
              <button
                type="submit"
                className="w-full bg-primary hover:shadow-lg hover:shadow-primary/20 text-black font-extrabold text-lg py-5 rounded-xl flex items-center justify-center gap-3 transition-all transform active:scale-[0.98]"
              >
                <MaterialIcon icon="magic_button" />
                Wygeneruj konto i wyslij magic link
              </button>
              <p className="text-center text-xs text-slate-500 mt-4 px-10">
                Uzytkownik otrzyma wiadomosc e-mail z jednorazowym odnosnikiem do aktywacji konta i ustawienia hasla.
              </p>
            </div>
          </form>
        </div>

        {/* Additional Help/Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/40 dark:bg-white/5 border border-primary/5">
            <MaterialIcon icon="verified_user" className="text-primary" />
            <div className="text-sm">
              <p className="font-bold">Bezpieczenstwo</p>
              <p className="opacity-70">Wszystkie linki wygasaja po 24h.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/40 dark:bg-white/5 border border-primary/5">
            <MaterialIcon icon="history" className="text-primary" />
            <div className="text-sm">
              <p className="font-bold">Historia</p>
              <p className="opacity-70">Logi generowania sa zapisywane.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl bg-white/40 dark:bg-white/5 border border-primary/5">
            <MaterialIcon icon="mail" className="text-primary" />
            <div className="text-sm">
              <p className="font-bold">Powiadomienie</p>
              <p className="opacity-70">Admin otrzyma potwierdzenie wysylki.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
