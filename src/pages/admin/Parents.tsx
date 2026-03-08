import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../../components/Modal';
import { supabase } from '../../lib/supabase';
import { getInitials } from '../../utils/getInitials';

interface ParentProfile {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
}

interface StudentLite {
  first_name: string;
  last_name: string;
  parent_id: string | null;
}

export default function AdminParents() {
  const navigate = useNavigate();
  const [parents, setParents] = useState<ParentProfile[]>([]);
  const [childrenByParent, setChildrenByParent] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editProfile, setEditProfile] = useState<ParentProfile | null>(null);
  const [deleteProfile, setDeleteProfile] = useState<ParentProfile | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError(null);

    const [profilesRes, studentsRes] = await Promise.all([
      supabase
        .from('profiles')
        .select('id, first_name, last_name, email, phone')
        .eq('role', 'parent')
        .order('last_name', { ascending: true }),
      supabase
        .from('students')
        .select('first_name, last_name, parent_id'),
    ]);

    if (profilesRes.error) {
      setError(profilesRes.error.message || 'Nie udało się pobrać rodziców.');
      setParents([]);
      setChildrenByParent({});
      setLoading(false);
      return;
    }

    if (studentsRes.error) {
      setError(studentsRes.error.message || 'Nie udało się pobrać listy uczniów.');
    }

    const students = (studentsRes.data || []) as StudentLite[];
    const map: Record<string, string[]> = {};
    students.forEach(s => {
      if (!s.parent_id) return;
      if (!map[s.parent_id]) map[s.parent_id] = [];
      map[s.parent_id].push(`${s.first_name} ${s.last_name}`);
    });

    setChildrenByParent(map);
    setParents((profilesRes.data || []) as ParentProfile[]);
    setLoading(false);
  };

  useEffect(() => {
    void loadData();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return parents;

    return parents.filter(p => {
      const fullName = `${p.first_name} ${p.last_name}`.toLowerCase();
      const children = (childrenByParent[p.id] || []).join(' ').toLowerCase();
      return fullName.includes(q) || p.email.toLowerCase().includes(q) || (p.phone || '').toLowerCase().includes(q) || children.includes(q);
    });
  }, [parents, search, childrenByParent]);

  const handleSaveEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editProfile) return;

    setSubmitting(true);
    setError(null);

    const payload = {
      first_name: editProfile.first_name.trim(),
      last_name: editProfile.last_name.trim(),
      email: editProfile.email.trim().toLowerCase(),
      phone: editProfile.phone?.trim() || null,
    };

    const { error: updateError } = await supabase.from('profiles').update(payload).eq('id', editProfile.id);

    if (updateError) {
      setError(updateError.message || 'Nie udało się zapisać zmian.');
      setSubmitting(false);
      return;
    }

    setParents(prev => prev.map(p => (p.id === editProfile.id ? { ...p, ...payload } : p)));
    setSubmitting(false);
    setEditProfile(null);
  };

  const handleDelete = async () => {
    if (!deleteProfile) return;

    setSubmitting(true);
    setError(null);

    const { error: deleteError } = await supabase.from('profiles').delete().eq('id', deleteProfile.id);

    if (deleteError) {
      setError(deleteError.message || 'Nie udało się usunąć rodzica.');
      setSubmitting(false);
      return;
    }

    setParents(prev => prev.filter(p => p.id !== deleteProfile.id));
    setSubmitting(false);
    setDeleteProfile(null);
  };

  const handleMagicLink = async (email: string) => {
    const { error: linkError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (linkError) {
      setError(linkError.message || 'Nie udało się wysłać linku logowania.');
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

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj rodzica, kontaktu lub dziecka..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
        />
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
            {loading && (
              <tr>
                <td className="px-6 py-8 text-slate-400" colSpan={5}>Ładowanie...</td>
              </tr>
            )}

            {!loading && filtered.length === 0 && (
              <tr>
                <td className="px-6 py-8 text-slate-400" colSpan={5}>Brak rodziców spełniających kryteria.</td>
              </tr>
            )}

            {filtered.map(p => {
              const fullName = `${p.first_name} ${p.last_name}`;
              return (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">{getInitials(fullName)}</div>
                      <div>
                        <p className="font-bold">{fullName}</p>
                        <p className="text-sm text-slate-500">{p.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{p.phone || '—'}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {(childrenByParent[p.id] || []).slice(0, 3).map(c => (
                        <span key={c} className="px-2 py-0.5 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">{c}</span>
                      ))}
                      {(childrenByParent[p.id] || []).length === 0 && <span className="text-sm text-slate-400">—</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-[#13ec37]" />
                      <span className="text-sm font-medium">Aktywny</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => void handleMagicLink(p.email)} className="p-2 text-slate-400 hover:text-[#13ec37] transition-colors" title="Wyślij link logowania"><span className="material-symbols-outlined">magic_button</span></button>
                      <button onClick={() => setEditProfile({ ...p })} className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edytuj"><span className="material-symbols-outlined">edit</span></button>
                      <button onClick={() => setDeleteProfile(p)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Usuń"><span className="material-symbols-outlined">delete</span></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal
        open={!!editProfile}
        title="Edycja rodzica"
        onClose={() => {
          if (!submitting) setEditProfile(null);
        }}
        footer={
          <>
            <button type="button" onClick={() => setEditProfile(null)} className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600" disabled={submitting}>Anuluj</button>
            <button type="submit" form="edit-parent-form" className="rounded-xl bg-[#13ec37] px-4 py-2 font-bold text-[#102213] disabled:opacity-60" disabled={submitting}>
              {submitting ? 'Zapisywanie...' : 'Zapisz'}
            </button>
          </>
        }
      >
        {editProfile && (
          <form id="edit-parent-form" className="flex flex-col gap-3" onSubmit={e => void handleSaveEdit(e)}>
            <div className="grid grid-cols-2 gap-3">
              <input value={editProfile.first_name} onChange={e => setEditProfile(p => (p ? { ...p, first_name: e.target.value } : p))} placeholder="Imię" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]" required />
              <input value={editProfile.last_name} onChange={e => setEditProfile(p => (p ? { ...p, last_name: e.target.value } : p))} placeholder="Nazwisko" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]" required />
            </div>
            <input type="email" value={editProfile.email} onChange={e => setEditProfile(p => (p ? { ...p, email: e.target.value } : p))} placeholder="E-mail" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]" required />
            <input value={editProfile.phone || ''} onChange={e => setEditProfile(p => (p ? { ...p, phone: e.target.value } : p))} placeholder="Telefon" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]" />
          </form>
        )}
      </Modal>

      <Modal
        open={!!deleteProfile}
        title="Usuń rodzica"
        onClose={() => {
          if (!submitting) setDeleteProfile(null);
        }}
        footer={
          <>
            <button type="button" onClick={() => setDeleteProfile(null)} className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600" disabled={submitting}>Anuluj</button>
            <button type="button" onClick={() => void handleDelete()} className="rounded-xl bg-red-500 px-4 py-2 font-bold text-white disabled:opacity-60" disabled={submitting}>
              {submitting ? 'Usuwanie...' : 'Usuń'}
            </button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Czy na pewno chcesz usunąć rodzica{' '}
          <span className="font-bold text-slate-900">{deleteProfile ? `${deleteProfile.first_name} ${deleteProfile.last_name}` : ''}</span>?
        </p>
      </Modal>
    </div>
  );
}
