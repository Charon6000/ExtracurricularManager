import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ClassItem {
  id: string;
  name: string;
  volunteer: string;
  time: string;
  room: string;
  day: string;
  students: number;
  maxStudents: number;
  status: string;
  category: string;
}

const CLASSES: ClassItem[] = [
  { id: '1', name: 'Warsztaty Matematyczne', volunteer: 'Anna Nowak', time: '15:30 – 17:00', room: 'Sala 204', day: 'Poniedziałek', students: 8, maxStudents: 12, status: 'active', category: 'education' },
  { id: '2', name: 'Klub Informatyka', volunteer: 'Piotr Kowalski', time: '17:00 – 18:30', room: 'Laboratorium', day: 'Wtorek', students: 10, maxStudents: 10, status: 'full', category: 'education' },
  { id: '3', name: 'Język Angielski B1', volunteer: 'Marta Wiśniewska', time: '16:00 – 17:30', room: 'Sala 102', day: 'Środa', students: 6, maxStudents: 8, status: 'active', category: 'education' },
  { id: '4', name: 'Zajęcia Plastyczne', volunteer: '—', time: '15:00 – 16:30', room: 'Pracownia', day: 'Czwartek', students: 0, maxStudents: 15, status: 'no_volunteer', category: 'arts' },
  { id: '5', name: 'Weekend Workshop', volunteer: 'Maria Kowalska', time: '12:00 – 18:00', room: 'Aula', day: 'Sobota', students: 20, maxStudents: 20, status: 'full', category: 'events' },
];
import { supabase } from '../../lib/supabase';

interface ClassRow {
  id: string;
  name: string;
  category: string | null;
  time: string | null;
  end_time: string | null;
  location: string | null;
  day_of_week: number | null;
  date: string | null;
  status: string | null;
  volunteer: { first_name: string; last_name: string }[] | null;
  class_enrollments: { count: number }[] | null;
}

const DAY_NAMES = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  active: { label: 'Aktywne', color: 'bg-green-100 text-green-700' },
  full: { label: 'Pełne', color: 'bg-blue-100 text-blue-700' },
  no_volunteer: { label: 'Brak opiekuna', color: 'bg-red-100 text-red-600' },
};

const DAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
const CATEGORIES = [
  { value: 'education', label: 'Edukacja' },
  { value: 'arts', label: 'Sztuka' },
  { value: 'sports', label: 'Sport' },
  { value: 'therapy', label: 'Terapia' },
  { value: 'events', label: 'Wydarzenia' },
];

export default function AdminClasses() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filtered = CLASSES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.volunteer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Zarządzanie zajęciami</h1>
          <p className="text-slate-500 mt-1">Przeglądaj i zarządzaj wszystkimi zajęciami.</p>
        </div>
        <button onClick={() => navigate('/admin/classes/new')} className="bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#13ec37]/20">
          <span className="material-symbols-outlined">add_circle</span>
          Nowe zajęcia
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj zajęć..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
        />
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map(c => (
          <div
            key={c.id}
            onClick={() => navigate(`/admin/classes/${c.id}`)}
            className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all group flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="size-12 bg-[#13ec37]/10 rounded-xl flex items-center justify-center text-[#102213]">
                <span className="material-symbols-outlined">auto_stories</span>
              </div>
              <div>
                <h3 className="font-bold text-lg group-hover:text-[#102213] transition-colors">{c.name}</h3>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mt-0.5">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">schedule</span>{c.time}</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">location_on</span>{c.room}</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span>{c.day}</span>
                  {c.volunteer !== '—' && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">person</span>{c.volunteer}</span>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-xs text-slate-400 font-medium">Uczniowie</p>
                <p className="font-bold">{c.students}/{c.maxStudents}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_MAP[c.status].color}`}>
                {STATUS_MAP[c.status].label}
              </span>
              <button onClick={e => { e.stopPropagation(); navigate(`/admin/classes/${c.id}`); }} className="p-2 text-slate-400 hover:text-[#13ec37] transition-colors">
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
