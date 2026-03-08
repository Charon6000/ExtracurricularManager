import { MaterialIcon } from "@/components/material-icon";
import { mockStudents } from "@/lib/mock-data";

const monthlyAttendance = [
  { month: "Paz", value: 85, colorClass: "bg-primary/40" },
  { month: "Lis", value: 90, colorClass: "bg-primary/60" },
  { month: "Gru", value: 100, colorClass: "bg-primary" },
  { month: "Sty", value: 92, colorClass: "bg-primary/80" },
];

const upcomingLessons = [
  { name: "Matematyka", date: "Dzisiaj, 14:00", room: "Sala 12", instructor: "Marek Nowak" },
  { name: "Jezyk Angielski", date: "Sroda, 15:30", room: "Sala 4", instructor: "Karolina Lipska" },
  { name: "Informatyka", date: "Czwartek, 14:00", room: "Sala Komputerowa", instructor: "" },
];

const recentNotes = [
  {
    date: "12.01.2024",
    content: "\"Janek bardzo dobrze radzi sobie z ulamkami. Wymaga jednak powtorzenia geometrii.\"",
  },
  {
    date: "05.01.2024",
    content: "\"Wykazal duze zaangazowanie podczas zajec grupowych.\"",
  },
];

export default async function StudentProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const student =
    mockStudents.find((s) => s.id === id) ?? mockStudents[0];

  return (
    <section className="flex flex-col max-w-[1200px] mx-auto w-full">
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/20 px-6 py-4 bg-white dark:bg-slate-900 rounded-t-xl">
        <div className="flex items-center gap-4">
          <div className="bg-primary/20 p-2 rounded-full flex items-center justify-center">
            <MaterialIcon icon="school" className="text-primary" />
          </div>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em]">Szczegoly ucznia</h2>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/20 text-slate-900 dark:text-slate-100 hover:bg-primary/40 transition-colors">
            <MaterialIcon icon="edit" />
          </button>
          <button className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/20 text-slate-900 dark:text-slate-100 hover:bg-primary/40 transition-colors">
            <MaterialIcon icon="more_vert" />
          </button>
        </div>
      </header>

      {/* Main content area */}
      <div className="flex flex-col lg:flex-row gap-6 p-6 bg-white dark:bg-slate-900 border-x border-primary/10">
        <div className="flex flex-col gap-6 flex-1">
          {/* Top section: avatar + info */}
          <div className="flex items-start gap-6 p-4 rounded-xl bg-background-light dark:bg-background-dark/50">
            <div className="bg-primary/20 rounded-xl min-h-32 w-32 border-4 border-primary/20 flex items-center justify-center text-primary text-4xl font-extrabold shrink-0">
              {student.initials}
            </div>
            <div className="flex flex-col justify-center gap-1">
              <h1 className="text-slate-900 dark:text-slate-100 text-3xl font-extrabold tracking-tight">
                {student.firstName} {student.lastName}
              </h1>
              <p className="text-primary font-semibold text-lg">Klasa 4B &bull; ID: #{student.id}</p>
              <div className="flex flex-col mt-2 gap-1">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <MaterialIcon icon="person" className="text-sm" />
                  <span className="text-sm font-medium">Rodzic: Anna Kowalska (+48 123 456 789)</span>
                </div>
                {student.volunteer && (
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <MaterialIcon icon="volunteer_activism" className="text-sm" />
                    <span className="text-sm font-medium">Wolontariusz: {student.volunteer}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-primary/20 bg-white dark:bg-slate-800">
              <div className="flex justify-between items-center">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Frekwencja ogolna</p>
                <MaterialIcon icon="analytics" className="text-primary" />
              </div>
              <p className="text-slate-900 dark:text-slate-100 text-3xl font-bold">92%</p>
              <div className="w-full bg-primary/10 rounded-full h-2 mt-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "92%" }} />
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-primary/20 bg-white dark:bg-slate-800">
              <div className="flex justify-between items-center">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Obecnosci</p>
                <MaterialIcon icon="check_circle" className="text-primary" />
              </div>
              <p className="text-slate-900 dark:text-slate-100 text-3xl font-bold">24</p>
              <p className="text-xs text-slate-500">W tym semestrze</p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-primary/20 bg-white dark:bg-slate-800">
              <div className="flex justify-between items-center">
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Nieobecnosci</p>
                <MaterialIcon icon="cancel" className="text-red-500" />
              </div>
              <p className="text-slate-900 dark:text-slate-100 text-3xl font-bold">2</p>
              <p className="text-xs text-slate-500">Usprawiedliwione: 1</p>
            </div>
          </div>

          {/* Attendance chart */}
          <div className="rounded-xl border border-primary/20 p-6 bg-white dark:bg-slate-800">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MaterialIcon icon="bar_chart" />
              Wykres frekwencji (ostatnie 4 miesiace)
            </h3>
            <div className="h-48 flex items-end justify-between gap-4 px-2">
              {monthlyAttendance.map((m) => (
                <div key={m.month} className="flex flex-col items-center flex-1 gap-2">
                  <div
                    className={`w-full ${m.colorClass} rounded-t-md relative group`}
                    style={{ height: `${m.value}%` }}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      {m.value}%
                    </div>
                  </div>
                  <span className="text-xs font-medium">{m.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          {/* Upcoming lessons */}
          <div className="rounded-xl border border-primary/20 bg-background-light dark:bg-background-dark/30 p-4">
            <h3 className="text-base font-bold mb-4 flex items-center gap-2">
              <MaterialIcon icon="event_note" />
              Nadchodzace zajecia
            </h3>
            <div className="flex flex-col gap-3">
              {upcomingLessons.map((lesson, i) => (
                <div
                  key={i}
                  className={`p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm ${
                    i < 2
                      ? "border-l-4 border-primary"
                      : "border-l-4 border-slate-300 dark:border-slate-600 opacity-70"
                  }`}
                >
                  <p className="text-xs text-slate-500 font-bold uppercase">{lesson.date}</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{lesson.name}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {lesson.room}
                    {lesson.instructor && ` \u2022 ${lesson.instructor}`}
                  </p>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm font-bold text-primary bg-primary/10 rounded-full hover:bg-primary/20 transition-colors">
              Zobacz pelen harmonogram
            </button>
          </div>

          {/* Recent notes */}
          <div className="rounded-xl border border-primary/20 bg-background-light dark:bg-background-dark/30 p-4">
            <h3 className="text-base font-bold mb-4 flex items-center gap-2">
              <MaterialIcon icon="description" />
              Ostatnie notatki
            </h3>
            <div className="space-y-4">
              {recentNotes.map((note, i) => (
                <div key={i} className="text-sm border-b border-primary/10 pb-2">
                  <p className="text-xs text-primary font-bold">{note.date}</p>
                  <p className="italic text-slate-700 dark:text-slate-300">{note.content}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm font-bold bg-primary text-slate-900 rounded-full hover:shadow-lg transition-all">
              Dodaj notatke
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex items-center justify-between border-t border-solid border-primary/20 px-10 py-6 bg-white dark:bg-slate-900 rounded-b-xl">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
            <MaterialIcon icon="home" className="text-xl" />
            <span className="text-sm font-bold">Pulpit</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <MaterialIcon icon="group" className="text-xl" />
            <span className="text-sm font-bold">Uczniowie</span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
            <MaterialIcon icon="calendar_month" className="text-xl" />
            <span className="text-sm font-bold">Harmonogram</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-primary/20 rounded-full px-4 py-1.5 flex items-center gap-2">
            <div className="size-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Sesja aktywna: Marek N.</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
