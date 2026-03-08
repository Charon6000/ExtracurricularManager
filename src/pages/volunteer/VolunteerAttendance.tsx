import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STUDENTS } from './_data';

export default function VolunteerAttendance() {
  const navigate = useNavigate();
  const [attendance, setAttendance] = useState<Record<string, boolean | null>>(
    Object.fromEntries(STUDENTS.map(s => [s.id, null]))
  );

  const toggle = (id: string, value: boolean) =>
    setAttendance(prev => ({ ...prev, [id]: prev[id] === value ? null : value }));

  return (
    <div className="px-4 py-8 max-w-lg mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Sprawdzanie obecności</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <p className="font-bold">Matematyka – Rozszerzenie</p>
          <p className="text-sm text-slate-500">14:00 – 16:00 • Poniedziałek 20 maja</p>
        </div>
        <div className="divide-y divide-slate-100">
          {STUDENTS.map(s => (
            <div key={s.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-sm text-[#102213]">{s.initials}</div>
                <p className="font-semibold">{s.name}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggle(s.id, true)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${attendance[s.id] === true ? 'bg-[#13ec37] text-[#102213]' : 'bg-slate-100 text-slate-500 hover:bg-green-100'}`}
                >
                  <span className="material-symbols-outlined text-lg">check</span>
                </button>
                <button
                  onClick={() => toggle(s.id, false)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${attendance[s.id] === false ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-red-100'}`}
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-5">
          <button onClick={() => alert('Zapisz obecność button clicked')} className="w-full bg-[#13ec37] text-[#102213] font-bold py-3 rounded-xl hover:brightness-105 transition-all">
            Zapisz obecność
          </button>
        </div>
      </div>
    </div>
  );
}
