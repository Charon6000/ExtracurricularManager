import { useNavigate } from 'react-router-dom';

const PARENTS = [
  { initials: 'AK', name: 'Anna Kowalska', email: 'anna.k@gmail.com', phone: '+48 123 456 789', children: ['Adam Nowak'], status: 'active' },
  { initials: 'JW', name: 'Janusz Wiśniewski', email: 'j.wisnia@o2.pl', phone: '+48 987 654 321', children: ['Marek Wiśniewski'], status: 'pending' },
  { initials: 'EN', name: 'Ewa Nowakowska', email: 'e.now@wp.pl', phone: '+48 555 444 333', children: ['Kasia Nowakowska', 'Tomek Bąk'], status: 'active' },
];

export default function AdminParents() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Zarządzanie rodzicami</h1>
          <p className="text-slate-500 mt-1">Lista rodziców i opiekunów wychowanków.</p>
        </div>
        <button onClick={() => navigate('/admin/users/generate')} className="bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined">person_add</span>
          Dodaj rodzica
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {['Rodzic', 'Kontakt', 'Dzieci', 'Status', ''].map(h => (
                <th key={h} className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-slate-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {PARENTS.map(p => (
              <tr key={p.email} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">{p.initials}</div>
                    <div>
                      <p className="font-bold">{p.name}</p>
                      <p className="text-sm text-slate-500">{p.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{p.phone}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {p.children.map(c => (
                      <span key={c} className="px-2 py-0.5 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">{c}</span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`size-2 rounded-full ${p.status === 'active' ? 'bg-[#13ec37]' : 'bg-slate-300'}`} />
                    <span className="text-sm font-medium">{p.status === 'active' ? 'Aktywny' : 'Oczekujący'}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => alert('Magic link button clicked')} className="p-2 text-slate-400 hover:text-[#13ec37] transition-colors"><span className="material-symbols-outlined">magic_button</span></button>
                    <button onClick={() => alert('Edit button clicked')} className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><span className="material-symbols-outlined">edit</span></button>
                    <button onClick={() => alert('Delete button clicked')} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><span className="material-symbols-outlined">delete</span></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
