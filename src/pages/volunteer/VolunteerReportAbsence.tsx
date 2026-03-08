import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CLASSES } from './_data';

export default function VolunteerReportAbsence() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) return (
    <div className="max-w-md mx-auto px-4 sm:px-5 py-12 sm:py-16 flex flex-col items-center gap-4 text-center">
      <div className="size-20 rounded-full bg-[#13ec37]/20 flex items-center justify-center">
        <span className="material-symbols-outlined text-[#13ec37] text-4xl">check_circle</span>
      </div>
      <h2 className="text-2xl font-black">Nieobecność zgłoszona</h2>
      <p className="text-slate-500">Administracja została powiadomiona.</p>
      <button onClick={() => navigate('/volunteer')} className="mt-4 px-8 py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl">Powrót</button>
    </div>
  );

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-5 py-6 sm:py-8 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Zgłoszenie nieobecności</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Zajęcia</label>
          <select className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] outline-none bg-white">
            {CLASSES.map(c => <option key={c.id}>{c.name} – {c.day}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Data</label>
          <input type="date" className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Powód</label>
          <textarea rows={3} placeholder="Podaj powód nieobecności..." className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none" />
        </div>
        <button onClick={() => setSubmitted(true)} className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">send</span>
          Wyślij zgłoszenie
        </button>
      </div>
    </div>
  );
}
