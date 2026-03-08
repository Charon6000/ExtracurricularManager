import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { AlertCard } from '../shared/AlertCard';

const STATS = [
  { label: 'Uczniowie', value: '30', icon: 'face', trend: '+2 w tym miesiącu', trendColor: 'text-green-500' },
  { label: 'Wolontariusze', value: '12', icon: 'volunteer_activism', trend: 'Aktywnych dzisiaj: 8', trendColor: 'text-slate-400' },
  { label: 'Aktywne zajęcia', value: '15', icon: 'auto_stories', trend: 'Zaplanowane na dziś: 6', trendColor: 'text-slate-400' },
  { label: 'Frekwencja tyg.', value: '85%', icon: 'query_stats', trend: null, trendColor: '', bar: 85 },
];

const CLASSES = [
  { time: '15:30', name: 'Warsztaty Matematyczne', volunteer: 'Anna Nowak', room: 'Sala 204', status: 'Potwierdzone', statusColor: 'bg-green-500/10 text-green-600' },
  { time: '17:00', name: 'Klub Informatyka', volunteer: 'Piotr Kowalski', room: 'Laboratorium', status: 'Oczekiwanie', statusColor: 'bg-amber-500/10 text-amber-600' },
  { time: '18:30', name: 'Język Angielski - B1', volunteer: 'Marta Wiśniewska', room: 'Sala 102', status: 'Potwierdzone', statusColor: 'bg-green-500/10 text-green-600' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);

  const ALERTS = [
    { icon: 'error', color: 'red', title: 'Brak wolontariusza', desc: 'Zajęcia "Plastyka kreatywna" (16:00) nie mają przypisanego opiekuna.', action: 'Przypisz teraz' },
    { icon: 'pending_actions', color: 'amber', title: 'Brak potwierdzenia', desc: '3 wolontariuszy nie potwierdziło obecności na jutrzejsze zajęcia.', action: 'Wyślij przypomnienie', onClick: () => setShowAlert(true) },
    { icon: 'info', color: 'blue', title: 'Nowy raport miesięczny', desc: 'Statystyki za Kwiecień są gotowe do pobrania.', action: 'Pobierz PDF' },
  ];
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Dashboard Superadmina</h1>
          <p className="text-slate-500 mt-1">Witaj z powrotem, zarządzaj placówką w jednym miejscu.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/admin/classes/new')} className="flex items-center gap-2 bg-[#13ec37] px-5 py-2.5 rounded-xl font-bold text-[#102213] hover:brightness-105 transition-all shadow-lg shadow-[#13ec37]/20">
            <span className="material-symbols-outlined">add_circle</span>
            Utwórz zajęcia
          </button>
          <button onClick={() => navigate('/admin/users/generate')} className="flex items-center gap-2 bg-slate-200 px-5 py-2.5 rounded-xl font-bold hover:bg-[#13ec37]/20 transition-all">
            <span className="material-symbols-outlined">person_add</span>
            Nowy użytkownik
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(s => (
          <div key={s.label} className="bg-white p-6 rounded-2xl border border-[#13ec37]/10 shadow-sm flex flex-col gap-1">
            <div className="flex justify-between items-start">
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{s.label}</p>
              <span className="material-symbols-outlined text-[#13ec37]">{s.icon}</span>
            </div>
            <p className="text-4xl font-black">{s.value}</p>
            {s.bar ? (
              <div className="mt-2 w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#13ec37] h-full rounded-full" style={{ width: `${s.bar}%` }} />
              </div>
            ) : (
              <div className={`mt-2 text-xs flex items-center gap-1 ${s.trendColor}`}>
                {s.trend?.startsWith('+') && <span className="material-symbols-outlined text-xs">trending_up</span>}
                <span>{s.trend}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Today's classes */}
        <div className="xl:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-[#13ec37]">event_upcoming</span>
              Dzisiejsze zajęcia
            </h2>
            <button onClick={() => navigate('/admin/schedule')} className="text-[#13ec37] text-sm font-bold hover:underline">Zobacz grafik</button>
          </div>
          <div className="bg-white rounded-2xl border border-[#13ec37]/10 overflow-hidden">
            <div className="divide-y divide-[#13ec37]/5">
              {CLASSES.map(c => (
                <div key={c.time} className="p-4 flex items-center justify-between hover:bg-[#13ec37]/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[60px] p-2 bg-slate-100 rounded-xl">
                      <p className="text-xs font-bold text-slate-500 uppercase leading-none mb-1">Start</p>
                      <p className="text-base font-black">{c.time}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{c.name}</h4>
                      <p className="text-sm text-slate-500 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">person</span>
                        {c.volunteer} • {c.room}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${c.statusColor}`}>{c.status}</span>
                    <button onClick={() => alert('More options button clicked')} className="material-symbols-outlined text-slate-400 hover:text-[#13ec37] transition-colors">more_vert</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-red-500">warning</span>
            Alerty systemowe
          </h2>
          <div className="flex flex-col gap-3">
            {ALERTS.map(a => (
              <div key={a.title} className={`bg-${a.color}-500/5 border-l-4 border-${a.color}-500 p-4 rounded-xl flex items-start gap-3`}>
                <span className={`material-symbols-outlined text-${a.color}-500 mt-0.5`}>{a.icon}</span>
                <div>
                  <p className={`font-bold text-${a.color}-900`}>{a.title}</p>
                  <p className={`text-xs text-${a.color}-800/80 mt-1`}>{a.desc}</p>
                  <button onClick={a.onClick || (() => alert('Action button clicked'))} className={`mt-2 text-xs font-black uppercase text-${a.color}-600 hover:underline`}>{a.action}</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 p-5 bg-[#13ec37]/10 rounded-2xl border border-[#13ec37]/20">
            <h3 className="font-bold mb-3">Szybkie łącza</h3>
            <ul className="space-y-2">
              {[
                { icon: 'description', label: 'Lista obecności PDF' },
                { icon: 'settings', label: 'Ustawienia placówki' },
                { icon: 'help_center', label: 'Pomoc techniczna' },
              ].map(l => (
                <li key={l.label}>
                  <a href="#" className="flex items-center gap-2 text-sm text-slate-700 hover:text-[#13ec37] transition-colors">
                    <span className="material-symbols-outlined text-lg">{l.icon}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {showAlert && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <AlertCard
            variant="info"
            title="Przypomnienie wysłane!"
            description="Powiadomienie zostało wysłane do 3 wolontariuszy, którzy nie potwierdzili obecności."
            actionLabel="OK"
            onAction={() => setShowAlert(false)}
          />
        </div>
      )}
    </div>
  );
}
