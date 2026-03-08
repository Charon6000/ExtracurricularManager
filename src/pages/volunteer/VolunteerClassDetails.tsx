import { useNavigate } from 'react-router-dom';

export default function VolunteerClassDetails() {
  const navigate = useNavigate();
  return (
    <div className="px-4 py-8 max-w-lg mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Szczegóły zajęć</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="aspect-video bg-slate-200 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60" />
          <div className="absolute bottom-4 left-4">
            <span className="bg-[#13ec37] text-[#102213] text-xs font-bold px-3 py-1 rounded-full">Matematyka</span>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-4">
          <h2 className="text-xl font-black">Matematyka – Rozszerzenie</h2>
          <div className="flex items-center gap-3 py-3 border-y border-slate-100">
            <div className="size-10 rounded-full bg-[#13ec37]/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#13ec37]">person</span>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold">Uczeń</p>
              <p className="font-semibold">Adam Nowak</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><p className="text-slate-400 text-xs">Godzina</p><p className="font-semibold">14:00 – 16:00</p></div>
            <div><p className="text-slate-400 text-xs">Sala</p><p className="font-semibold">Sala 204</p></div>
          </div>
          <button onClick={() => navigate('/volunteer/attendance')} className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">how_to_reg</span>
            Sprawdź obecność
          </button>
        </div>
      </div>
    </div>
  );
}
