import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DAYS = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'];
const DATES = [22, 23, 24, 25, 26, 27, 28];
const TODAY_IDX = 4; // Friday

const EVENTS: Record<number, { time: string; name: string; volunteer: string; kids: string; color: string; border: string }[]> = {
  0: [{ time: '09:00 - 10:30', name: 'English Lesson', volunteer: 'John Smith', kids: '12/15', color: 'bg-blue-50 border-blue-500', border: 'border-l-4' }],
  2: [{ time: '10:00 - 11:30', name: 'Speech Therapy', volunteer: 'Anna Nowak', kids: '4/5', color: 'bg-purple-50 border-purple-500', border: 'border-l-4' }],
  4: [{ time: '09:00 - 10:30', name: 'English Lesson', volunteer: 'John Smith', kids: '15/15', color: 'bg-blue-50 border-blue-500', border: 'border-l-4' }],
  5: [{ time: '12:00 - 18:00', name: 'Weekend Workshop', volunteer: 'Maria Kowalska', kids: '20/20', color: 'bg-green-50 border-green-500', border: 'border-l-4' }],
  6: [{ time: '12:00 - 18:00', name: 'Weekend Workshop', volunteer: 'Maria Kowalska', kids: '18/20', color: 'bg-green-50 border-green-500', border: 'border-l-4' }],
  1: [{ time: '14:00 - 16:00', name: 'Fencing Class', volunteer: 'Robert Lewy', kids: '8/12', color: 'bg-orange-50 border-orange-500', border: 'border-l-4' }],
  3: [{ time: '15:00 - 17:00', name: 'Fencing Class', volunteer: 'Robert Lewy', kids: '10/12', color: 'bg-orange-50 border-orange-500', border: 'border-l-4' }],
};

export default function AdminSchedule() {
  const navigate = useNavigate();
  const [weekOffset, setWeekOffset] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Zarządzanie Grafikiem</h1>
          <p className="text-slate-500 mt-1">Tygodniowy harmonogram zajęć i przypisania wolontariuszy.</p>
        </div>
        <button onClick={() => navigate('/admin/classes/new')} className="flex items-center gap-2 bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-[#13ec37]/20">
          <span className="material-symbols-outlined">add_circle</span>
          Dodaj zajęcia
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <select className="bg-slate-100 border-none rounded-lg py-2.5 px-4 text-sm font-semibold focus:ring-2 focus:ring-[#13ec37]/50 cursor-pointer">
            <option>Wszyscy wolontariusze</option>
            <option>John Smith</option>
            <option>Maria Kowalska</option>
            <option>Robert Lewy</option>
            <option>Anna Nowak</option>
          </select>
          <div className="flex items-center gap-2 bg-slate-100 rounded-lg py-1 px-2">
            <button onClick={() => setWeekOffset(o => o - 1)} className="p-1.5 hover:bg-white rounded-md transition-all">
              <span className="material-symbols-outlined text-base">chevron_left</span>
            </button>
            <span className="text-sm font-bold px-2">
              Maj {22 + weekOffset * 7} – {28 + weekOffset * 7}
            </span>
            <button onClick={() => setWeekOffset(o => o + 1)} className="p-1.5 hover:bg-white rounded-md transition-all">
              <span className="material-symbols-outlined text-base">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg gap-0.5">
          {['Tygodniowy', 'Dzienny', 'Lista'].map((v, i) => (
            <button key={v} onClick={() => alert(`${v} tab clicked`)} className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${i === 0 ? 'bg-white shadow-sm font-bold text-slate-900' : 'text-slate-500 hover:text-[#13ec37]'}`}>{v}</button>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xl bg-white">
        <div className="grid grid-cols-7 min-w-[900px]">
          {DAYS.map((d, i) => (
            <div key={d} className={`p-4 border-r last:border-r-0 border-slate-100 text-center bg-slate-50/50 ${i === TODAY_IDX ? 'border-b-2 border-b-[#13ec37]' : 'border-b border-slate-100'}`}>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{d}</p>
              <p className={`text-xl font-black mt-1 ${i === TODAY_IDX ? 'text-[#13ec37]' : ''}`}>{DATES[i]}</p>
            </div>
          ))}
          {DAYS.map((_, i) => (
            <div key={i} className="min-h-[160px] p-2 border-t border-r last:border-r-0 border-slate-100">
              {EVENTS[i] ? EVENTS[i].map(ev => (
                <div key={ev.name} className={`${ev.color} ${ev.border} rounded-lg p-3 h-full flex flex-col justify-between`}>
                  <div>
                    <p className="text-[10px] font-bold uppercase opacity-70">{ev.time}</p>
                    <h4 className="font-bold text-sm mt-1">{ev.name}</h4>
                    <div className="flex items-center gap-1 mt-2">
                      <span className="material-symbols-outlined text-xs">person</span>
                      <p className="text-xs font-medium text-slate-600">{ev.volunteer}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded-full border border-current/20">{ev.kids} kids</span>
                    <button onClick={() => alert('More options button clicked')} className="text-slate-400 hover:text-[#13ec37]"><span className="material-symbols-outlined text-sm">more_vert</span></button>
                  </div>
                </div>
              )) : <div className="h-full bg-slate-50/30 rounded-lg" />}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-6 items-center justify-between">
        <div className="flex gap-6">
          {[['bg-blue-500', 'Edukacja'], ['bg-purple-500', 'Terapia'], ['bg-orange-500', 'Sport'], ['bg-green-500', 'Warsztaty']].map(([c, l]) => (
            <div key={l} className="flex items-center gap-2">
              <span className={`h-3 w-3 rounded-full ${c}`} />
              <span className="text-sm font-medium text-slate-500">{l}</span>
            </div>
          ))}
        </div>
        <p className="text-sm font-semibold text-slate-400"><span className="text-[#13ec37]">Łącznie:</span> 8 zajęć w tym tygodniu</p>
      </div>
    </div>
  );
}
