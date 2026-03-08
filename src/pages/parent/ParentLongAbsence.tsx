export default function ParentLongAbsence() {
  return (
    <div className="max-w-lg mx-auto px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <h1 className="text-2xl font-black flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">event_busy</span>
        Dłuższa nieobecność
      </h1>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
          <span className="material-symbols-outlined text-amber-500">warning</span>
          <p className="text-sm text-amber-700">Zgłoszenie dłuższej nieobecności (powyżej 3 dni) wymaga podania przyczyny i zaakceptowania przez administrację.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Data od</label>
            <input type="date" className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Data do</label>
            <input type="date" className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Przyczyna</label>
          <textarea rows={4} placeholder="Opisz przyczynę dłuższej nieobecności..." className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none" />
        </div>
        <button onClick={() => alert('Wyślij wniosek button clicked')} className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">send</span>
          Wyślij wniosek
        </button>
      </div>
    </div>
  );
}
