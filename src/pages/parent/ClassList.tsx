// Parent class list
import { useNavigate } from 'react-router-dom';

const CLASSES = [
  { id: '1', name: 'Korepetycje z matematyki', volunteer: 'Marek Nowak', time: '14:00 – 16:00', day: 'Poniedziałek', room: 'Sala 204', status: 'enrolled', attendance: 92 },
  { id: '2', name: 'Język Angielski – Podstawy', volunteer: 'Anna Kowalska', time: '15:30 – 17:00', day: 'Środa', room: 'Sala 102', status: 'enrolled', attendance: 87 },
  { id: '3', name: 'Fizyka – Powtórka Maturalna', volunteer: 'Jan Wiśniewski', time: '17:30 – 19:00', day: 'Piątek', room: 'Sala 108', status: 'enrolled', attendance: 95 },
];

export default function ParentClassList() {
  const navigate = useNavigate();
  return (
    <div className="max-w-[960px] mx-auto px-4 md:px-10 py-8">
      <h1 className="text-3xl font-black mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">auto_stories</span>
        Lista zapisanych zajęć
      </h1>
      <div className="flex flex-col gap-4">
        {CLASSES.map(c => (
          <div
            key={c.id}
            onClick={() => navigate(`/parent/classes/${c.id}`)}
            className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-bold text-xl group-hover:text-[#102213]">{c.name}</h3>
              <span className="px-3 py-1 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">Zapisany</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-500">
              <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">person</span>{c.volunteer}</div>
              <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">schedule</span>{c.time}</div>
              <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">calendar_today</span>{c.day}</div>
              <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">location_on</span>{c.room}</div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-medium">Frekwencja dziecka</span>
                <span className={`font-bold ${c.attendance >= 85 ? 'text-green-600' : 'text-amber-600'}`}>{c.attendance}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#13ec37] h-full rounded-full" style={{ width: `${c.attendance}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
