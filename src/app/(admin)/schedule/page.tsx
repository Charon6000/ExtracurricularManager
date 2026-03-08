"use client";

import { MaterialIcon } from "@/components/material-icon";
import Link from "next/link";

const days = [
  { name: "Poniedziałek", date: 12, active: true },
  { name: "Wtorek", date: 13, active: false },
  { name: "Środa", date: 14, active: false },
  { name: "Czwartek", date: 15, active: false },
  { name: "Piątek", date: 16, active: false },
  { name: "Sobota", date: 17, active: false },
  { name: "Niedziela", date: 18, active: false },
];

interface ScheduleEvent {
  time: string;
  title: string;
  instructor: string;
  color: string;
  textColor: string;
}

const weekEvents: Record<number, ScheduleEvent[]> = {
  0: [
    {
      time: "09:00 - 10:30",
      title: "Warsztaty plastyczne",
      instructor: "Anna Kowalska",
      color: "border-primary",
      textColor: "text-primary",
    },
    {
      time: "11:00 - 12:00",
      title: "Lekcja J. Angielskiego",
      instructor: "Marek Nowak",
      color: "border-blue-400",
      textColor: "text-blue-500",
    },
  ],
  1: [
    {
      time: "14:00 - 15:30",
      title: "Zajęcia sportowe",
      instructor: "Piotr Zieliński",
      color: "border-orange-400",
      textColor: "text-orange-500",
    },
  ],
  2: [
    {
      time: "09:00 - 10:30",
      title: "Warsztaty plastyczne",
      instructor: "Anna Kowalska",
      color: "border-primary",
      textColor: "text-primary",
    },
  ],
  3: [
    {
      time: "16:00 - 17:30",
      title: "Muzykoterapia",
      instructor: "Julia Wiśniewska",
      color: "border-purple-400",
      textColor: "text-purple-500",
    },
  ],
  4: [
    {
      time: "11:00 - 12:00",
      title: "Lekcja J. Angielskiego",
      instructor: "Marek Nowak",
      color: "border-blue-400",
      textColor: "text-blue-500",
    },
  ],
  5: [],
  6: [],
};

function EventCard({ event, showEdit = false }: { event: ScheduleEvent; showEdit?: boolean }) {
  return (
    <div
      className={`bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border-l-4 ${event.color} group relative cursor-grab${showEdit ? " active:cursor-grabbing" : ""}`}
    >
      {showEdit && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex gap-1">
          <button className="p-1 hover:bg-primary/10 rounded text-slate-500">
            <MaterialIcon icon="edit" className="text-sm" />
          </button>
        </div>
      )}
      <span className={`text-xs font-bold ${event.textColor}`}>{event.time}</span>
      <h4 className="font-bold text-sm mt-1">{event.title}</h4>
      <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
        <MaterialIcon icon="person" className="text-xs" />
        {event.instructor}
      </p>
    </div>
  );
}

export default function SchedulePage() {
  return (
    <div className="flex flex-col h-full -m-6">
      {/* Header bar */}
      <div className="h-16 border-b border-primary/10 bg-white dark:bg-slate-900 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-primary/10 rounded-full flex items-center justify-center">
              <MaterialIcon icon="chevron_left" />
            </button>
            <h1 className="text-lg font-bold">12 - 18 Sierpnia 2024</h1>
            <button className="p-2 hover:bg-primary/10 rounded-full flex items-center justify-center">
              <MaterialIcon icon="chevron_right" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/classes/new"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-slate-900 font-bold text-sm"
          >
            <MaterialIcon icon="add" className="text-lg" />
            Dodaj zajęcia
          </Link>
          <button className="p-2 bg-primary/10 rounded-full">
            <MaterialIcon icon="more_vert" />
          </button>
        </div>
      </div>

      {/* Weekly Grid */}
      <div className="flex-1 overflow-x-auto overflow-y-auto bg-background-light dark:bg-background-dark p-6">
        <div className="min-w-[1200px] grid grid-cols-7 gap-4 h-full">
          {days.map((day, idx) => {
            const events = weekEvents[idx] || [];
            const isWeekend = idx >= 5;

            return (
              <div key={day.name} className="flex flex-col gap-4">
                {/* Day header */}
                <div
                  className={`text-center pb-2 border-b-2 ${
                    day.active
                      ? "border-primary"
                      : isWeekend
                      ? "border-transparent opacity-50"
                      : "border-transparent"
                  }`}
                >
                  <p className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                    {day.name}
                  </p>
                  <p className="text-2xl font-bold">{day.date}</p>
                </div>

                {/* Events */}
                {events.length > 0 ? (
                  <div className="flex-1 space-y-3">
                    {events.map((event, eIdx) => (
                      <EventCard key={eIdx} event={event} showEdit={idx === 0 && eIdx === 0} />
                    ))}
                    {/* Add placeholder for Wednesday */}
                    {idx === 2 && (
                      <div className="bg-primary/5 border border-primary/20 border-dashed p-4 rounded-lg flex items-center justify-center text-primary text-xs font-bold cursor-pointer hover:bg-primary/10">
                        + Dodaj tutaj
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center border-2 border-dashed border-primary/10 rounded-xl bg-slate-100/50 dark:bg-slate-800/30">
                    <p className="text-xs text-slate-400 font-medium">Brak zajęć</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
