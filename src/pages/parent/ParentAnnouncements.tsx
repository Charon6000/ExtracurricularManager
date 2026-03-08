const ANNOUNCEMENTS = [
  { icon: 'palette',    color: 'bg-orange-100 text-orange-600', title: 'Nowe warsztaty weekendowe', desc: 'Rejestracja otwarta na sobotnią plastykę.', time: '2h temu' },
  { icon: 'restaurant', color: 'bg-green-100 text-green-600',   title: 'Aktualizacja menu',         desc: 'Nowe menu na przyszły tydzień.',           time: 'Wczoraj' },
  { icon: 'groups',     color: 'bg-blue-100 text-blue-600',     title: 'Zebranie rodzicielskie',    desc: 'Czwartek o 18:00.',                        time: '2 dni' },
  { icon: 'settings',   color: 'bg-red-100 text-red-600',       title: 'Przerwa techniczna',        desc: 'Portal niedostępny 23:00–01:00.',          time: '3 dni' },
];

export default function ParentAnnouncements() {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-4">
      <h1 className="text-3xl font-black mb-2 flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">campaign</span>
        Ogłoszenia
      </h1>
      {ANNOUNCEMENTS.map(a => (
        <div key={a.title} className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4 hover:border-[#13ec37] transition-all cursor-pointer">
          <div className={`size-12 rounded-xl flex items-center justify-center shrink-0 ${a.color}`}>
            <span className="material-symbols-outlined">{a.icon}</span>
          </div>
          <div className="flex-1">
            <h3 className="font-bold">{a.title}</h3>
            <p className="text-sm text-slate-500">{a.desc}</p>
          </div>
          <span className="text-xs text-slate-400 shrink-0">{a.time}</span>
        </div>
      ))}
    </div>
  );
}
