import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const TODAY_CLASSES = [
  { id: 1, time: '14:00', name: 'Matematyka – Rozszerzenie', student: 'Adam Nowak', room: 'Sala 204', active: true },
  { id: 2, time: '15:45', name: 'Język Angielski – Podstawy', student: 'Zosia Kowalska', room: 'Online', active: false },
  { id: 3, time: '17:30', name: 'Fizyka – Powtórka maturalna', student: 'Marek Wiśniewski', room: 'Sala 102', active: false },
];

const STUDENTS = [
  { name: 'Adam Nowak', grade: 'Klasa 8, Matematyka', initials: 'AN' },
  { name: 'Zosia Kowalska', grade: 'Klasa 6, Angielski', initials: 'ZK' },
  { name: 'Marek Wiśniewski', grade: 'Klasa 1 LO, Fizyka', initials: 'MW' },
];

export default function VolunteerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col lg:flex-row gap-8 px-6 py-8 lg:px-20 max-w-[1440px] mx-auto w-full">
      {/* Left column */}
      <div className="flex-1 flex flex-col gap-8">
        <section>
          <p className="text-[#13ec37] font-bold text-sm uppercase tracking-widest">Witaj ponownie</p>
          <h1 className="text-4xl font-black tracking-tight">Cześć, {user?.name.split(' ')[0]}! 👋</h1>
          <p className="text-slate-600 mt-1">Masz dzisiaj {TODAY_CLASSES.length} zaplanowane lekcje. Powodzenia!</p>
        </section>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="flex items-center gap-4 p-4 bg-[#13ec37] text-[#102213] rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-[#13ec37]/20">
            <span className="material-symbols-outlined text-3xl">qr_code_scanner</span>
            <div className="text-left">
              <p className="text-lg">Skanuj QR</p>
              <p className="text-xs font-medium opacity-80">Szybka obecność ucznia</p>
            </div>
          </button>
          <button className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl font-bold hover:border-[#13ec37] transition-all">
            <span className="material-symbols-outlined text-3xl text-[#13ec37]">add_circle</span>
            <div className="text-left">
              <p className="text-lg">Nowy raport</p>
              <p className="text-xs font-medium text-slate-500">Podsumuj dzisiejsze zajęcia</p>
            </div>
          </button>
        </div>

        {/* Today's classes */}
        <section className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold tracking-tight">Twoje dzisiejsze zajęcia</h2>
            <button onClick={() => navigate('/volunteer/schedule')} className="text-sm font-medium text-[#13ec37] hover:underline">
              Zobacz cały grafik
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {TODAY_CLASSES.map(c => (
              <div
              key={c.time}
              onClick={() => navigate(`/parent/classes/${c.id}`)}
              className={`cursor-pointer flex items-center justify-between p-4 bg-white rounded-xl ${c.active ? 'border-l-4 border-[#13ec37]' : 'border-l-4 border-[#13ec37]/40'} shadow-sm`}
            >
                <div className="flex items-center gap-4">
                  <div className={`${c.active ? 'bg-[#13ec37]/10 text-[#102213]' : 'bg-slate-100 text-slate-500'} size-12 rounded-lg flex items-center justify-center font-bold text-sm`}>
                    {c.time}
                  </div>
                  <div>
                    <p className="font-bold">{c.name}</p>
                    <p className="text-sm text-slate-500">Uczeń: {c.student} • {c.room}</p>
                  </div>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); navigate('/volunteer/attendance'); }}
                  className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold hover:bg-[#13ec37] hover:text-[#102213] transition-colors"
                >
                  OBECNOŚĆ
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right column */}
      <div className="w-full lg:w-80 flex flex-col gap-8">
        {/* Students */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Przypisani uczniowie</h3>
            <span className="material-symbols-outlined text-slate-400 cursor-pointer" onClick={() => navigate('/volunteer/students')}>group</span>
          </div>
          <div className="flex flex-col gap-4">
            {STUDENTS.map(s => (
              <div key={s.name} className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-sm text-[#102213]">{s.initials}</div>
                <div>
                  <p className="text-sm font-bold leading-none">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.grade}</p>
                </div>
              </div>
            ))}
            <button onClick={() => navigate('/volunteer/students')} className="w-full py-2 mt-1 border-2 border-dashed border-slate-200 rounded-xl text-xs font-bold text-slate-500 hover:border-[#13ec37] hover:text-[#13ec37] transition-colors">
              ZOBACZ WSZYSTKICH
            </button>
          </div>
        </section>

        {/* Announcements */}
        <section className="flex flex-col gap-3">
          <h3 className="font-bold text-lg px-1">Ostatnie ogłoszenia</h3>
          <div className="p-4 bg-[#13ec37]/10 rounded-xl border border-[#13ec37]/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[#13ec37] text-lg">campaign</span>
              <span className="text-[10px] font-bold uppercase text-[#13ec37]">Systemowe</span>
            </div>
            <p className="text-sm font-bold mb-1">Przerwa techniczna portalu</p>
            <p className="text-xs text-slate-600">Dzisiaj w godzinach 23:00 – 01:00 portal będzie niedostępny.</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-blue-500 text-lg">event</span>
              <span className="text-[10px] font-bold uppercase text-blue-500">Wydarzenie</span>
            </div>
            <p className="text-sm font-bold mb-1">Szkolenie: Integracja</p>
            <p className="text-xs text-slate-600">Zapraszamy na warsztaty w piątek o 18:00.</p>
          </div>
        </section>

        {/* Hours card */}
        <div className="p-4 bg-slate-900 rounded-2xl text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Twój staż</p>
              <p className="text-2xl font-black text-[#13ec37]">248 h</p>
            </div>
            <span className="material-symbols-outlined text-[#13ec37]">military_tech</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
            <div className="bg-[#13ec37] h-full w-3/4" />
          </div>
          <p className="text-[10px] text-slate-400">Brakuje 52h do odznaki "Super Wolontariusz"</p>
        </div>
      </div>
    </div>
  );
}
