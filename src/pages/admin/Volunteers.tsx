import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../../components/Modal';
import { supabase } from '../../lib/supabase';
import { getInitials } from '../../utils/getInitials';

interface VolunteerProfile {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
}

interface ClassLite {
  id: string;
  name: string;
  volunteer_id: string | null;
}

export default function AdminVolunteers() {
  const navigate = useNavigate();
  const [volunteers, setVolunteers] = useState<VolunteerProfile[]>([]);
  const [classesByVolunteer, setClassesByVolunteer] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [editProfile, setEditProfile] = useState<VolunteerProfile | null>(null);
  const [deleteProfile, setDeleteProfile] = useState<VolunteerProfile | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    const [profilesRes, classesRes] = await Promise.all([
      supabase
        .from('profiles')
        .select('id, first_name, last_name, email, phone')
        .eq('role', 'volunteer')
        .order('last_name', { ascending: true }),
      supabase
        .from('classes')
        .select('id, name, volunteer_id'),
    ]);

    if (profilesRes.error) {
      setError(profilesRes.error.message || 'Nie udało się pobrać wolontariuszy.');
      setVolunteers([]);
      setClassesByVolunteer({});
      setLoading(false);
      return;
    }

    if (classesRes.error) {
      setError(classesRes.error.message || 'Nie udało się pobrać listy zajęć.');
    }

    const map: Record<string, string[]> = {};
    ((classesRes.data || []) as ClassLite[]).forEach(c => {
      if (!c.volunteer_id) return;
      if (!map[c.volunteer_id]) map[c.volunteer_id] = [];
      map[c.volunteer_id].push(c.name);
    });

    setClassesByVolunteer(map);
    setVolunteers((profilesRes.data || []) as VolunteerProfile[]);
    setLoading(false);
  };

  useEffect(() => {
    void loadData();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return volunteers;

    return volunteers.filter(v => {
      const fullName = `${v.first_name} ${v.last_name}`.toLowerCase();
      const classes = (classesByVolunteer[v.id] || []).join(' ').toLowerCase();
      return fullName.includes(q) || v.email.toLowerCase().includes(q) || (v.phone || '').toLowerCase().includes(q) || classes.includes(q);
    });
  }, [volunteers, search, classesByVolunteer]);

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

    setVolunteers(prev => prev.map(p => (p.id === editProfile.id ? { ...p, ...payload } : p)));
    setSubmitting(false);
    setEditProfile(null);
  };

  const handleDelete = async () => {
    if (!deleteProfile) return;

    setSubmitting(true);
    setError(null);

    const { error: deleteError } = await supabase.from('profiles').delete().eq('id', deleteProfile.id);

    if (deleteError) {
      setError(deleteError.message || 'Nie udało się usunąć wolontariusza.');
      setSubmitting(false);
      return;
    }

    setVolunteers(prev => prev.filter(p => p.id !== deleteProfile.id));
    setSubmitting(false);
    setDeleteProfile(null);
  };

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

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj wolontariusza lub zajęć..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
        />
      </div>

      {loading && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-400">Ładowanie...</div>}

      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.length === 0 && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-400">Brak wolontariuszy spełniających kryteria.</div>}

          {filtered.map(v => {
            const fullName = `${v.first_name} ${v.last_name}`;
            const assignedClasses = classesByVolunteer[v.id] || [];
            return (
              <div key={v.id} className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#13ec37] hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg">{getInitials(fullName)}</div>
                    <div>
                      <p className="font-bold">{fullName}</p>
                      <p className="text-sm text-slate-500">{v.email}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">Aktywny</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-3 min-h-6">
                  {assignedClasses.slice(0, 4).map(s => <span key={s} className="px-2 py-0.5 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">{s}</span>)}
                  {assignedClasses.length === 0 && <span className="text-sm text-slate-400">Brak przypisanych zajęć</span>}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Kontakt</p>
                    <p className="text-sm font-semibold text-slate-700">{v.phone || '—'}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => setEditProfile({ ...v })} className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edytuj"><span className="material-symbols-outlined">edit</span></button>
                    <button onClick={() => setDeleteProfile(v)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Usuń"><span className="material-symbols-outlined">delete</span></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        open={!!editProfile}
        title="Edycja wolontariusza"
        onClose={() => {
          if (!submitting) setEditProfile(null);
        }}
        footer={
          <>
            <button type="button" onClick={() => setEditProfile(null)} className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600" disabled={submitting}>Anuluj</button>
            <button type="submit" form="edit-volunteer-form" className="rounded-xl bg-[#13ec37] px-4 py-2 font-bold text-[#102213] disabled:opacity-60" disabled={submitting}>
              {submitting ? 'Zapisywanie...' : 'Zapisz'}
            </button>
          </>
        }
      >
        {editProfile && (
          <form id="edit-volunteer-form" className="flex flex-col gap-3" onSubmit={e => void handleSaveEdit(e)}>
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
        title="Usuń wolontariusza"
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
          Czy na pewno chcesz usunąć wolontariusza{' '}
          <span className="font-bold text-slate-900">{deleteProfile ? `${deleteProfile.first_name} ${deleteProfile.last_name}` : ''}</span>?
        </p>
      </Modal>
    </div>
  );
}
