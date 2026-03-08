import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const USERS = [
  { initials: 'AK', color: 'bg-[#13ec37]/20 text-[#102213]', name: 'Anna Kowalska', email: 'anna.k@gmail.com', role: 'Rodzic', roleColor: 'bg-blue-100 text-blue-700', classes: 'Plastyka, Angielski', status: 'Aktywny', statusColor: 'bg-[#13ec37]' },
  { initials: 'MN', color: 'bg-purple-100 text-purple-600', name: 'Marek Nowak', email: 'm.nowak@wolontariat.pl', role: 'Wolontariusz', roleColor: 'bg-purple-100 text-purple-700', classes: 'Matematyka', status: 'Aktywny', statusColor: 'bg-[#13ec37]' },
  { initials: 'JW', color: 'bg-slate-100 text-slate-500', name: 'Janusz Wiśniewski', email: 'j.wisnia@o2.pl', role: 'Rodzic', roleColor: 'bg-blue-100 text-blue-700', classes: '—', status: 'Oczekujący', statusColor: 'bg-slate-300' },
  { initials: 'KB', color: 'bg-[#13ec37]/20 text-[#102213]', name: 'Katarzyna Bąk', email: 'kasia_bak@outlook.com', role: 'Wolontariusz', roleColor: 'bg-purple-100 text-purple-700', classes: 'Muzyka, Chór', status: 'Zablokowany', statusColor: 'bg-red-500' },
  { initials: 'PT', color: 'bg-blue-100 text-blue-600', name: 'Piotr Tomczyk', email: 'p.tomczyk@gmail.com', role: 'Rodzic', roleColor: 'bg-blue-100 text-blue-700', classes: 'Angielski', status: 'Aktywny', statusColor: 'bg-[#13ec37]' },
];

const FILTERS = ['Wszyscy', 'Rodzice', 'Wolontariusze', 'Nieaktywni'];

export default function AdminUsers() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Wszyscy');
  const [search, setSearch] = useState('');

  const filtered = USERS.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === 'Wszyscy'
      || (activeFilter === 'Rodzice' && u.role === 'Rodzic')
      || (activeFilter === 'Wolontariusze' && u.role === 'Wolontariusz')
      || (activeFilter === 'Nieaktywni' && u.status !== 'Aktywny');
    return matchSearch && matchFilter;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Zarządzanie użytkownikami</h1>
          <p className="text-slate-500 mt-1">Przeglądaj, filtruj i edytuj konta użytkowników.</p>
        </div>
        <button onClick={() => navigate('/admin/users/generate')} className="bg-[#13ec37] hover:bg-[#13ec37]/90 text-[#102213] px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-xl">person_add</span>
          Dodaj użytkownika
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj po imieniu, nazwisku lub e-mailu..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none transition-all"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
              activeFilter === f
                ? 'bg-[#13ec37] text-[#102213] font-bold'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-[#13ec37]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {['Użytkownik', 'Rola', 'Zajęcia', 'Status', ''].map(h => (
                <th key={h} className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-slate-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(u => (
              <tr key={u.email} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`size-10 rounded-full flex items-center justify-center font-bold ${u.color}`}>{u.initials}</div>
                    <div>
                      <p className="font-bold text-slate-900">{u.name}</p>
                      <p className="text-sm text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${u.roleColor}`}>{u.role}</span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-600">{u.classes}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`size-2 rounded-full ${u.statusColor}`} />
                    <span className={`text-sm font-medium ${u.status === 'Zablokowany' ? 'text-red-500' : u.status === 'Oczekujący' ? 'text-slate-400' : ''}`}>{u.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => alert('Magic link button clicked')} className="p-2 text-slate-400 hover:text-[#13ec37] transition-colors" title="Magic Link">
                      <span className="material-symbols-outlined">magic_button</span>
                    </button>
                    <button onClick={() => alert('Edit button clicked')} className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edytuj">
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button onClick={() => alert('Delete button clicked')} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Usuń">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-500">Pokazano {filtered.length} z {USERS.length} użytkowników</p>
          <div className="flex gap-2">
            <button onClick={() => alert('Previous page button clicked')} className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 disabled:opacity-50" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="px-3.5 py-1 rounded-lg bg-[#13ec37] text-[#102213] font-bold">1</button>
            <button onClick={() => alert('Page 2 button clicked')} className="px-3.5 py-1 rounded-lg hover:bg-slate-200 font-medium">2</button>
            <button onClick={() => alert('Next page button clicked')} className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
