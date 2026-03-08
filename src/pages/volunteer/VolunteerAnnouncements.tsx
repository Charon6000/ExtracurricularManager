const ANNOUNCEMENTS = [
  { icon: 'campaign', color: 'bg-[#13ec37]/10 text-[#13ec37]', title: 'Przerwa techniczna portalu', desc: 'Dzisiaj 23:00–01:00 niedostępny.', time: '2h', tag: 'Systemowe', tagColor: 'text-[#13ec37]' },
  { icon: 'event', color: 'bg-blue-100 text-blue-600', title: 'Szkolenie: Integracja', desc: 'Warsztaty w piątek o 18:00.', time: 'Wczoraj', tag: 'Wydarzenie', tagColor: 'text-blue-500' },
];

export default function VolunteerAnnouncements() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-4">
      <h1 className="text-3xl font-black">Ogłoszenia</h1>
      {ANNOUNCEMENTS.map(a => (
        <div key={a.title} className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#13ec37] transition-all cursor-pointer">
          <div className="flex items-center gap-2 mb-2">
            <span className={`material-symbols-outlined text-lg ${a.tagColor}`}>{a.icon}</span>
            <span className={`text-[10px] font-bold uppercase ${a.tagColor}`}>{a.tag}</span>
            <span className="ml-auto text-xs text-slate-400">{a.time}</span>
          </div>
          <h3 className="font-bold">{a.title}</h3>
          <p className="text-sm text-slate-500">{a.desc}</p>
        </div>
      ))}
    </div>
  );
}
