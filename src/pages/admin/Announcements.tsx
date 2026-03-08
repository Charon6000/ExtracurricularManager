import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ANNOUNCEMENTS = [
  { id: '1', title: 'Nowe warsztaty weekendowe', content: 'Rejestracja otwarta na sobotnią plastykę.', date: '2h temu', category: 'event', icon: 'palette', color: 'bg-orange-100 text-orange-600', read: true },
  { id: '2', title: 'Aktualizacja menu tygodniowego', content: 'Nowe menu na przyszły tydzień zostało opublikowane.', date: 'Wczoraj', category: 'general', icon: 'restaurant', color: 'bg-green-100 text-green-600', read: true },
  { id: '3', title: 'Zebranie rodzicielskie', content: 'Zaplanowane na czwartek o 18:00.', date: '2 dni', category: 'event', icon: 'groups', color: 'bg-blue-100 text-blue-600', read: false },
  { id: '4', title: 'Przerwa techniczna portalu', content: 'Dzisiaj 23:00–01:00 portal będzie niedostępny.', date: '3 dni', category: 'system', icon: 'settings', color: 'bg-red-100 text-red-600', read: false },
  { id: '5', title: 'Szkolenie wolontariuszy', content: 'Zapraszamy na warsztaty w piątek o 18:00.', date: '5 dni', category: 'event', icon: 'event', color: 'bg-purple-100 text-purple-600', read: true },
];

export default function AdminAnnouncements() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? ANNOUNCEMENTS : ANNOUNCEMENTS.filter(a => a.category === filter);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Ogłoszenia</h1>
          <p className="text-slate-500 mt-1">Zarządzaj komunikatami dla całej społeczności.</p>
        </div>
        <button onClick={() => navigate('/admin/announcements/new')} className="bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined">add</span>
          Nowe ogłoszenie
        </button>
      </div>

      <div className="flex gap-2">
        {[['all', 'Wszystkie'], ['event', 'Wydarzenia'], ['system', 'Systemowe'], ['general', 'Ogólne']].map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === v ? 'bg-[#13ec37] text-[#102213] font-bold' : 'bg-white border border-slate-200 text-slate-600 hover:border-[#13ec37]'}`}>
            {l}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map(a => (
          <div
            key={a.id}
            onClick={() => navigate(`/admin/announcements/${a.id}`)}
            className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all flex items-center gap-4"
          >
            <div className={`size-12 rounded-xl flex items-center justify-center shrink-0 ${a.color}`}>
              <span className="material-symbols-outlined">{a.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-bold">{a.title}</h3>
                {!a.read && <span className="size-2 rounded-full bg-[#13ec37] shrink-0" />}
              </div>
              <p className="text-sm text-slate-500 truncate">{a.content}</p>
            </div>
            <span className="text-xs text-slate-400 shrink-0">{a.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
