import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminCreateClass() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', volunteer: '', day: '', timeStart: '', timeEnd: '', room: '', maxStudents: '',
    description: '', category: 'education',
  });

  const update = (key: string, val: string) => setForm(p => ({ ...p, [key]: val }));

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black">Tworzenie zajęć</h1>
          <p className="text-slate-500">Skonfiguruj nowe zajęcia dla wychowanków.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Nazwa zajęć</label>
          <input type="text" value={form.name} onChange={e => update('name', e.target.value)}
            placeholder="np. Warsztaty Matematyczne"
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Kategoria</label>
          <div className="flex flex-wrap gap-2">
            {[
              { val: 'education', label: '📚 Edukacja' },
              { val: 'arts', label: '🎨 Sztuka' },
              { val: 'sports', label: '⚽ Sport' },
              { val: 'therapy', label: '💚 Terapia' },
              { val: 'events', label: '🎉 Wydarzenie' },
            ].map(c => (
              <button key={c.val} type="button" onClick={() => update('category', c.val)}
                className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${form.category === c.val ? 'bg-[#13ec37] text-[#102213] font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Godzina start</label>
            <input type="time" value={form.timeStart} onChange={e => update('timeStart', e.target.value)}
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Godzina koniec</label>
            <input type="time" value={form.timeEnd} onChange={e => update('timeEnd', e.target.value)}
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Sala / Miejsce</label>
            <input type="text" value={form.room} onChange={e => update('room', e.target.value)}
              placeholder="Sala 204"
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Maks. uczniów</label>
            <input type="number" value={form.maxStudents} onChange={e => update('maxStudents', e.target.value)}
              placeholder="15"
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Przypisz wolontariusza</label>
          <select value={form.volunteer} onChange={e => update('volunteer', e.target.value)}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none bg-white">
            <option value="">-- Wybierz wolontariusza --</option>
            <option>Anna Nowak</option>
            <option>Marek Wiśniak</option>
            <option>Piotr Kowalski</option>
            <option>Maria Kowalska</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Opis (opcjonalnie)</label>
          <textarea value={form.description} onChange={e => update('description', e.target.value)}
            placeholder="Krótki opis zajęć..."
            rows={3}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none" />
        </div>

        <div className="flex gap-3 pt-2">
          <button onClick={() => navigate(-1)} className="flex-1 py-3 rounded-xl border-2 border-slate-200 font-bold text-slate-600 hover:border-slate-300 transition-all">
            Anuluj
          </button>
          <button className="flex-1 py-3 rounded-xl bg-[#13ec37] text-[#102213] font-bold hover:brightness-105 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#13ec37]/20">
            <span className="material-symbols-outlined">add_circle</span>
            Utwórz zajęcia
          </button>
        </div>
      </div>
    </div>
  );
}
