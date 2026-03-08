import { useState } from 'react';
import { CLASSES } from './_data';

const DAYS = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt'];
const DAY_CLASS_INDEX: Record<number, number> = { 0: 0, 2: 1, 4: 2 };

export default function VolunteerSchedule() {
  const [selectedDay, setSelectedDay] = useState(0);
  const classIndex = DAY_CLASS_INDEX[selectedDay];
  const dayEvents = classIndex !== undefined ? [CLASSES[classIndex]] : [];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <h1 className="text-3xl font-black">Mój grafik</h1>
      <div className="grid grid-cols-5 gap-2">
        {DAYS.map((d, i) => (
          <button key={d} onClick={() => setSelectedDay(i)}
            className={`py-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${selectedDay === i ? 'bg-[#13ec37] text-[#102213] shadow-lg shadow-[#13ec37]/20' : 'bg-white border border-slate-200 hover:border-[#13ec37]'}`}>
            <span className="text-xs font-bold uppercase">{d}</span>
            <span className="text-xl font-black">{22 + i}</span>
          </button>
        ))}
      </div>
      {dayEvents.length > 0 ? dayEvents.map(c => (
        <div key={c.id} className="bg-white rounded-2xl border border-[#13ec37]/20 p-5">
          <h3 className="font-bold text-lg">{c.name}</h3>
          <div className="flex gap-3 text-sm text-slate-500 mt-2">
            <span>{c.time}</span> • <span>{c.room}</span>
          </div>
        </div>
      )) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-slate-200 text-5xl">event_busy</span>
          <p className="text-slate-400">Brak zajęć w tym dniu</p>
        </div>
      )}
    </div>
  );
}
