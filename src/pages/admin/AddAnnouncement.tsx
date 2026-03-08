import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminAddAnnouncement() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', category: 'general', target: 'all', pinned: false });

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black">Dodaj ogłoszenie</h1>
          <p className="text-slate-500">Wyślij komunikat do wybranej grupy.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Tytuł ogłoszenia</label>
          <input type="text" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
            placeholder="np. Zebranie rodzicielskie"
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Treść</label>
          <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
            placeholder="Napisz treść ogłoszenia..."
            rows={5}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Kategoria</label>
            <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] outline-none bg-white">
              <option value="general">Ogólne</option>
              <option value="event">Wydarzenie</option>
              <option value="system">Systemowe</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Adresaci</label>
            <select value={form.target} onChange={e => setForm(p => ({ ...p, target: e.target.value }))}
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] outline-none bg-white">
              <option value="all">Wszyscy</option>
              <option value="parents">Rodzice</option>
              <option value="volunteers">Wolontariusze</option>
              <option value="individual">Indywidualnie</option>
            </select>
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <div
            onClick={() => setForm(p => ({ ...p, pinned: !p.pinned }))}
            className={`w-12 h-6 rounded-full transition-all relative ${form.pinned ? 'bg-[#13ec37]' : 'bg-slate-200'}`}
          >
            <div className={`absolute top-1 size-4 rounded-full bg-white shadow transition-all ${form.pinned ? 'left-7' : 'left-1'}`} />
          </div>
          <span className="text-sm font-semibold text-slate-700">Przypnij ogłoszenie na górze</span>
        </label>

        <div className="flex gap-3 pt-2">
          <button onClick={() => navigate(-1)} className="flex-1 py-3 rounded-xl border-2 border-slate-200 font-bold text-slate-600 hover:border-slate-300 transition-all">
            Anuluj
          </button>
          <button onClick={() => alert('Opublikuj button clicked')} className="flex-1 py-3 rounded-xl bg-[#13ec37] text-[#102213] font-bold hover:brightness-105 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">send</span>
            Opublikuj
          </button>
        </div>
      </div>
    </div>
  );
}
