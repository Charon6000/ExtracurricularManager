import { useNavigate } from 'react-router-dom';

const VOLUNTEERS = [
  { initials: 'MN', name: 'Marek Nowak', email: 'm.nowak@wolontariat.pl', subjects: ['Matematyka', 'Fizyka'], hours: 248, status: 'active' },
  { initials: 'AK', name: 'Anna Kowalska', email: 'a.kowalska@gmail.com', subjects: ['Angielski'], hours: 120, status: 'active' },
  { initials: 'KB', name: 'Katarzyna Bąk', email: 'kasia_bak@outlook.com', subjects: ['Muzyka', 'Chór'], hours: 89, status: 'blocked' },
  { initials: 'PW', name: 'Piotr Wierzbicki', email: 'p.wierz@gmail.com', subjects: ['Plastyka'], hours: 45, status: 'active' },
];

export default function AdminVolunteers() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Zarządzanie wolontariuszami</h1>
          <p className="text-slate-500 mt-1">Lista wolontariuszy i ich przypisania.</p>
        </div>
        <button onClick={() => navigate('/admin/users/generate')} className="bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined">person_add</span>
          Dodaj wolontariusza
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {VOLUNTEERS.map(v => (
          <div key={v.email} className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#13ec37] hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg">{v.initials}</div>
                <div>
                  <p className="font-bold">{v.name}</p>
                  <p className="text-sm text-slate-500">{v.email}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${v.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {v.status === 'active' ? 'Aktywny' : 'Zablokowany'}
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mb-3">
              {v.subjects.map(s => <span key={s} className="px-2 py-0.5 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">{s}</span>)}
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-medium">Godziny wolontariatu</p>
                <p className="text-xl font-black text-[#13ec37]">{v.hours}h</p>
              </div>
              <div className="flex gap-1">
                <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><span className="material-symbols-outlined">edit</span></button>
                <button className="p-2 text-slate-400 hover:text-red-500 transition-colors"><span className="material-symbols-outlined">delete</span></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
