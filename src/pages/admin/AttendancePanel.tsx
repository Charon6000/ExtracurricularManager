import { useNavigate } from 'react-router-dom';

const STUDENTS_ATTENDANCE = [
  { name: 'Adam Nowak', present: true, avatar: 'AN' },
  { name: 'Zosia Kowalska', present: true, avatar: 'ZK' },
  { name: 'Marek Wiśniewski', present: false, avatar: 'MW' },
  { name: 'Kasia Nowakowska', present: true, avatar: 'KN' },
  { name: 'Tomek Bąk', present: null, avatar: 'TB' },
];

export default function AdminAttendance() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black">Panel obecności</h1>
          <p className="text-slate-500">Warsztaty Matematyczne • Poniedziałek 15:30</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Obecni', value: 3, icon: 'check_circle', color: 'text-green-600 bg-green-50' },
          { label: 'Nieobecni', value: 1, icon: 'cancel', color: 'text-red-600 bg-red-50' },
          { label: 'Niepotwierdzeni', value: 1, icon: 'help', color: 'text-amber-600 bg-amber-50' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col items-center gap-2 text-center">
            <div className={`size-12 rounded-full flex items-center justify-center ${s.color}`}>
              <span className="material-symbols-outlined text-xl">{s.icon}</span>
            </div>
            <p className="text-2xl font-black">{s.value}</p>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Student list */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="font-bold text-lg">Lista uczniów</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {STUDENTS_ATTENDANCE.map(s => (
            <div key={s.name} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-sm text-[#102213]">{s.avatar}</div>
                <p className="font-semibold">{s.name}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => alert('Present button clicked')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${s.present === true ? 'bg-[#13ec37] text-[#102213]' : 'bg-slate-100 text-slate-500 hover:bg-green-100 hover:text-green-700'}`}>
                  <span className="material-symbols-outlined text-lg">check</span>
                </button>
                <button onClick={() => alert('Absent button clicked')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${s.present === false ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-red-100 hover:text-red-600'}`}>
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-5 border-t border-slate-100">
          <button onClick={() => alert('Zapisz obecność button clicked')} className="w-full bg-[#13ec37] text-[#102213] font-bold py-3 rounded-xl hover:brightness-105 transition-all">
            Zapisz obecność
          </button>
        </div>
      </div>
    </div>
  );
}
