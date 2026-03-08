import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const STUDENTS = [
  { id: '1', initials: 'AN', color: 'bg-blue-100 text-blue-700', name: 'Adam Nowak', grade: 'Klasa 8', parent: 'Jan Nowak', attendance: 92, volunteer: 'Marek Wiśniak' },
  { id: '2', initials: 'ZK', color: 'bg-pink-100 text-pink-700', name: 'Zosia Kowalska', grade: 'Klasa 6', parent: 'Ewa Kowalska', attendance: 87, volunteer: 'Anna Nowak' },
  { id: '3', initials: 'MW', color: 'bg-purple-100 text-purple-700', name: 'Marek Wiśniewski', grade: 'Klasa 1 LO', parent: 'Piotr Wiśniewski', attendance: 95, volunteer: 'Jan Kowalski' },
  { id: '4', initials: 'KN', color: 'bg-green-100 text-green-700', name: 'Kasia Nowakowska', grade: 'Klasa 5', parent: 'Maria Nowakowska', attendance: 78, volunteer: 'Marek Wiśniak' },
  { id: '5', initials: 'TB', color: 'bg-orange-100 text-orange-700', name: 'Tomek Bąk', grade: 'Klasa 7', parent: 'Krzysztof Bąk', attendance: 65, volunteer: 'Anna Nowak' },
];

export default function AdminStudents() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filtered = STUDENTS.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.grade.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Lista uczniów</h1>
          <p className="text-slate-500 mt-1">Przeglądaj i zarządzaj wychowankami placówki.</p>
        </div>
        <button onClick={() => alert('Dodaj ucznia button clicked')} className="bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined">person_add</span>
          Dodaj ucznia
        </button>
      </div>

      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj ucznia..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(s => (
          <div
            key={s.id}
            onClick={() => navigate(`/admin/students/${s.id}`)}
            className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md hover:shadow-[#13ec37]/10 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`size-12 rounded-full flex items-center justify-center font-bold text-lg ${s.color}`}>
                  {s.initials}
                </div>
                <div>
                  <p className="font-bold text-slate-900 group-hover:text-[#102213]">{s.name}</p>
                  <p className="text-sm text-slate-500">{s.grade}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-[#13ec37] transition-colors">arrow_forward_ios</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Rodzic:</span>
                <span className="font-medium">{s.parent}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Wolontariusz:</span>
                <span className="font-medium">{s.volunteer}</span>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400 font-medium">Frekwencja</span>
                  <span className={`font-bold ${s.attendance >= 85 ? 'text-green-600' : s.attendance >= 70 ? 'text-amber-600' : 'text-red-600'}`}>{s.attendance}%</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${s.attendance >= 85 ? 'bg-[#13ec37]' : s.attendance >= 70 ? 'bg-amber-400' : 'bg-red-400'}`}
                    style={{ width: `${s.attendance}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
