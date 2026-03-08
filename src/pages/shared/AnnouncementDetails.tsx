import { useNavigate } from 'react-router-dom';

export default function AnnouncementDetails() {
  const navigate = useNavigate();
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Szczegóły ogłoszenia</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="size-14 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-orange-600 text-2xl">palette</span>
          </div>
          <div>
            <h2 className="text-2xl font-black">Nowe warsztaty weekendowe</h2>
            <p className="text-sm text-slate-400 mt-1">Opublikowano: 2 godziny temu • Kategoria: Wydarzenie</p>
          </div>
        </div>
        <div className="h-px bg-slate-100" />
        <p className="text-slate-700 leading-relaxed">
          Mamy przyjemność ogłosić otwarcie rejestracji na sobotnią plastykę! Warsztaty odbędą się w następną sobotę od godziny 10:00 do 13:00 w Pracowni Plastycznej.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Zajęcia są skierowane do uczniów klas 4-8. Miejsca są ograniczone, prosimy o szybką rejestrację przez portal lub kontakt z sekretariatem.
        </p>
        <div className="p-4 bg-[#13ec37]/10 rounded-xl border border-[#13ec37]/20">
          <p className="text-sm font-bold text-[#102213]">📅 Sobota, 25 maja 2024 • 10:00–13:00 • Pracownia Plastyczna</p>
        </div>
        <button onClick={() => alert('Zarejestruj się button clicked')} className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">how_to_reg</span>
          Zarejestruj się
        </button>
      </div>
    </div>
  );
}
