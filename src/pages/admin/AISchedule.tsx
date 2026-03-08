import { useState } from 'react';

export default function AdminAISchedule() {
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setGenerated(true); }, 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-black flex items-center gap-3">
          <span className="material-symbols-outlined text-[#13ec37]">auto_awesome</span>
          Generator grafiku AI
        </h1>
        <p className="text-slate-500 mt-1">Automatycznie wygeneruj optymalny grafik na podstawie dostępności.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
          <h2 className="font-bold text-lg">Parametry generowania</h2>
          {[
            { label: 'Tydzień', type: 'date' as const },
          ].map(f => (
            <div key={f.label} className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700">{f.label}</label>
              <input type={f.type} className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
            </div>
          ))}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Priorytet</label>
            <div className="flex flex-col gap-2">
              {['Maksymalna liczba zajęć', 'Równomierny rozkład', 'Preferencje wolontariuszy'].map(opt => (
                <label key={opt} className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="priority" className="accent-[#13ec37]" />
                  <span className="text-sm font-medium">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-2 w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-105 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin">autorenew</span>
                Generowanie AI...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">auto_awesome</span>
                Generuj grafik
              </>
            )}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-bold text-lg mb-4">Wynik generowania</h2>
          {!generated ? (
            <div className="flex flex-col items-center justify-center h-48 text-center gap-3">
              <span className="material-symbols-outlined text-slate-200 text-6xl">auto_awesome</span>
              <p className="text-slate-400 text-sm">Ustaw parametry i kliknij „Generuj grafik"</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="p-3 bg-[#13ec37]/10 rounded-xl flex items-center gap-2 border border-[#13ec37]/20">
                <span className="material-symbols-outlined text-[#13ec37]">check_circle</span>
                <p className="text-sm font-bold text-[#102213]">Grafik wygenerowany! 8 zajęć, 5 wolontariuszy.</p>
              </div>
              {['Warsztaty Matematyczne', 'Język Angielski', 'Klub Informatyka', 'Zajęcia Plastyczne'].map((name, i) => (
                <div key={name} className="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm">{name}</p>
                    <p className="text-xs text-slate-500">{['Pon', 'Wt', 'Śr', 'Czw'][i]} • {[15, 16, 17, 14][i]}:30</p>
                  </div>
                  <span className="px-2 py-0.5 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">AI</span>
                </div>
              ))}
              <button onClick={() => alert('Zapisz grafik button clicked')} className="w-full py-2.5 bg-[#102213] text-white font-bold rounded-xl flex items-center justify-center gap-2 mt-2">
                <span className="material-symbols-outlined">save</span>
                Zapisz grafik
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
