import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

interface Parent {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  status: 'active' | 'pending';
  children: string[]; // For now, static
}

const PARENTS: Parent[] = [
  { id: '1', first_name: 'Anna', last_name: 'Kowalska', email: 'anna.k@gmail.com', phone: '+48 123 456 789', children: ['Adam Nowak'], status: 'active' },
  { id: '2', first_name: 'Janusz', last_name: 'Wiśniewski', email: 'j.wisnia@o2.pl', phone: '+48 987 654 321', children: ['Marek Wiśniewski'], status: 'pending' },
  { id: '3', first_name: 'Ewa', last_name: 'Nowakowska', email: 'e.now@wp.pl', phone: '+48 555 444 333', children: ['Kasia Nowakowska', 'Tomek Bąk'], status: 'active' },
];

export default function AdminParents() {
  const navigate = useNavigate();
  const [parents, setParents] = useState<Parent[]>(PARENTS);
  const [editingParent, setEditingParent] = useState<Parent | null>(null);
  const [editForm, setEditForm] = useState({ first_name: '', last_name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Fetch parents from Supabase
    // const fetchParents = async () => {
    //   const { data, error } = await supabase.from('profiles').select('*').eq('role', 'parent');
    //   if (!error && data) setParents(data);
    // };
    // fetchParents();
  }, []);

  const handleEdit = (parent: Parent) => {
    setEditingParent(parent);
    setEditForm({
      first_name: parent.first_name,
      last_name: parent.last_name,
      email: parent.email,
      phone: parent.phone || '',
    });
  };

  const handleSaveEdit = async () => {
    if (!editingParent) return;
    setLoading(true);
    try {
      // TODO: Update in Supabase
      // const { error } = await supabase.from('profiles').update({
      //   first_name: editForm.first_name,
      //   last_name: editForm.last_name,
      //   email: editForm.email,
      //   phone: editForm.phone || null,
      // }).eq('id', editingParent.id);

      // if (error) throw error;

      // For now, update local state
      setParents(parents.map(p =>
        p.id === editingParent.id
          ? { ...p, ...editForm, phone: editForm.phone || undefined }
          : p
      ));
      setEditingParent(null);
    } catch (error) {
      alert('Błąd podczas aktualizacji danych rodzica');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (parentId: string) => {
    if (!confirm('Czy na pewno chcesz usunąć tego rodzica?')) return;
    setLoading(true);
    try {
      // TODO: Delete from Supabase
      // const { error } = await supabase.from('profiles').delete().eq('id', parentId);
      // if (error) throw error;

      // For now, update local state
      setParents(parents.filter(p => p.id !== parentId));
    } catch (error) {
      alert('Błąd podczas usuwania rodzica');
    } finally {
      setLoading(false);
    }
  };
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
            {parents.map(p => (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                      {p.first_name[0]}{p.last_name[0]}
                    </div>
                    <div>
                      <p className="font-bold">{p.first_name} {p.last_name}</p>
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
                    <button onClick={() => handleEdit(p)} className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><span className="material-symbols-outlined">edit</span></button>
                    <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><span className="material-symbols-outlined">delete</span></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingParent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black">Edytuj rodzica</h2>
              <button onClick={() => setEditingParent(null)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Imię</label>
                  <input
                    type="text"
                    value={editForm.first_name}
                    onChange={(e) => setEditForm({ ...editForm, first_name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nazwisko</label>
                  <input
                    type="text"
                    value={editForm.last_name}
                    onChange={(e) => setEditForm({ ...editForm, last_name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Telefon</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditingParent(null)}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Anuluj
                </button>
                <button
                  onClick={handleSaveEdit}
                  disabled={loading}
                  className="flex-1 py-2.5 bg-[#13ec37] text-[#102213] font-bold rounded-xl hover:bg-[#13ec37]/90 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Zapisywanie...' : 'Zapisz'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
