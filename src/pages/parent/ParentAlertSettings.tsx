const TOGGLES = [
  { label: 'Powiadomienia e-mail',      desc: 'Otrzymuj alerty na skrzynkę e-mail',  on: true  },
  { label: 'Powiadomienia SMS',         desc: 'Wiadomości SMS o zajęciach',           on: false },
  { label: 'Przypomnienie o zajęciach', desc: '1h przed startem zajęć',               on: true  },
  { label: 'Alerty frekwencji',         desc: 'Gdy frekwencja spada poniżej 80%',     on: true  },
  { label: 'Nowe ogłoszenia',           desc: 'Powiadomienie o nowych wpisach',        on: false },
];

export default function ParentAlertSettings() {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <h1 className="text-3xl font-black flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">notifications_active</span>
        Ustawienia alertów
      </h1>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col divide-y divide-slate-100">
        {TOGGLES.map(t => (
          <div key={t.label} className="flex items-center justify-between py-4">
            <div>
              <p className="font-semibold">{t.label}</p>
              <p className="text-sm text-slate-400">{t.desc}</p>
            </div>
            <div className={`w-12 h-6 rounded-full relative cursor-pointer ${t.on ? 'bg-[#13ec37]' : 'bg-slate-200'}`}>
              <div className={`absolute top-1 size-4 rounded-full bg-white shadow transition-all ${t.on ? 'left-7' : 'left-1'}`} />
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => alert('Zapisz ustawienia button clicked')} className="self-start bg-[#13ec37] text-[#102213] font-bold px-8 py-3 rounded-xl hover:brightness-105 transition-all">
        Zapisz ustawienia
      </button>
    </div>
  );
}
