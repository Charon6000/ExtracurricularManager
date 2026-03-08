import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { StatCard } from "@/components/stat-card";
import { PageHeader } from "@/components/page-header";
import { AlertCard } from "@/components/alert-card";
import { todayClasses } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <section className="flex-1 flex flex-col gap-8 max-w-7xl mx-auto w-full">
      <PageHeader
        title="Dashboard Superadmina"
        description="Witaj z powrotem, zarzadzaj placowka w jednym miejscu."
      >
        <Link
          href="/classes/new"
          className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary px-6 py-3 rounded-xl font-bold text-background-dark hover:brightness-110 transition-all"
        >
          <MaterialIcon icon="add_circle" />
          Utworz zajecia
        </Link>
        <Link
          href="/users/new"
          className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-200 dark:bg-slate-800 px-6 py-3 rounded-xl font-bold hover:bg-primary/20 transition-all"
        >
          <MaterialIcon icon="person_add" />
          Nowy uzytkownik
        </Link>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Uczniowie"
          value="30"
          icon="face"
          trend="up"
          trendLabel="+2 w tym miesiacu"
        />
        <StatCard
          label="Wolontariusze"
          value="12"
          icon="volunteer_activism"
          trend="neutral"
          trendLabel="Aktywnych dzisiaj: 8"
        />
        <StatCard
          label="Aktywne zajecia"
          value="15"
          icon="auto_stories"
          trend="neutral"
          trendLabel="Zaplanowane na dzis: 6"
        />
        <StatCard
          label="Frekwencja tyg."
          value="85%"
          icon="query_stats"
          progressValue={85}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <MaterialIcon icon="event_upcoming" className="text-primary" />
              Dzisiejsze zajecia
            </h2>
            <Link
              href="/schedule"
              className="text-primary text-sm font-bold hover:underline"
            >
              Zobacz grafik
            </Link>
          </div>

          <div className="bg-white dark:bg-slate-900/50 rounded-2xl border border-primary/10 overflow-hidden">
            <div className="divide-y divide-primary/5">
              {todayClasses.map((cls, i) => (
                <div
                  key={i}
                  className="p-4 flex items-center justify-between hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[60px] p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
                      <p className="text-xs font-bold text-slate-500 uppercase leading-none mb-1">
                        Start
                      </p>
                      <p className="text-base font-black">{cls.time}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{cls.name}</h4>
                      <p className="text-sm text-slate-500 flex items-center gap-1">
                        <MaterialIcon icon="person" className="text-xs" />
                        {cls.instructor} &bull; {cls.room}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 text-xs font-bold rounded-full ${
                        cls.status === "confirmed"
                          ? "bg-green-500/10 text-green-500"
                          : "bg-amber-500/10 text-amber-500"
                      }`}
                    >
                      {cls.status === "confirmed"
                        ? "Potwierdzone"
                        : "Oczekiwanie"}
                    </span>
                    <button className="text-slate-400 hover:text-primary transition-colors">
                      <MaterialIcon icon="more_vert" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MaterialIcon icon="warning" className="text-red-500" />
            Alerty systemowe
          </h2>
          <div className="flex flex-col gap-3">
            <AlertCard
              variant="error"
              title="Brak wolontariusza"
              description='Zajecia "Plastyka kreatywna" (16:00) nie maja przypisanego opiekuna.'
              actionLabel="Przypisz teraz"
            />
            <AlertCard
              variant="warning"
              title="Brak potwierdzenia"
              description="3 wolontariuszy nie potwierdzilo obecnosci na jutrzejsze zajecia."
              actionLabel="Wyslij przypomnienie"
            />
            <AlertCard
              variant="info"
              title="Nowy raport miesieczny"
              description="Statystyki za Kwiecien sa gotowe do pobrania."
              actionLabel="Pobierz PDF"
            />
          </div>

          <div className="mt-4 p-5 bg-primary/10 rounded-2xl border border-primary/20">
            <h3 className="font-bold mb-3">Szybkie lacza</h3>
            <ul className="space-y-2">
              <li>
                <a
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                  href="#"
                >
                  <MaterialIcon icon="description" className="text-lg" />
                  Lista obecnosci PDF
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                  href="#"
                >
                  <MaterialIcon icon="settings" className="text-lg" />
                  Ustawienia placowki
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
                  href="#"
                >
                  <MaterialIcon icon="help_center" className="text-lg" />
                  Pomoc techniczna
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
