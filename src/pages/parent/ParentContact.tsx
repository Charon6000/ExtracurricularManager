const CONTACTS = [
  { icon: 'phone',       label: 'Sekretariat', value: '+48 22 123 45 67' },
  { icon: 'email',       label: 'Email',        value: 'kontakt@domskraju.pl' },
  { icon: 'location_on', label: 'Adres',        value: 'ul. Leśna 1, Warszawa' },
];

export default function ParentContact() {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <h1 className="text-3xl font-black flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">chat_bubble</span>
        Kontakt
      </h1>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Temat</label>
          <input type="text" placeholder="np. Pytanie o zajęcia" className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Wiadomość</label>
          <textarea rows={5} placeholder="Twoja wiadomość..." className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none" />
        </div>
        <button onClick={() => alert('Wyślij wiadomość button clicked')} className="bg-[#13ec37] text-[#102213] font-bold py-3 rounded-xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">send</span>
          Wyślij wiadomość
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-bold text-lg mb-4">Kontakt bezpośredni</h2>
        {CONTACTS.map(c => (
          <div key={c.label} className="flex items-center gap-3 py-3 border-b last:border-b-0 border-slate-100">
            <span className="material-symbols-outlined text-[#13ec37]">{c.icon}</span>
            <div>
              <p className="text-xs text-slate-400 font-medium">{c.label}</p>
              <p className="font-semibold">{c.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
