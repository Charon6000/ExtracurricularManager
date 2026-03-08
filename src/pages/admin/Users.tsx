import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../../components/Modal';
import { supabase } from '../../lib/supabase';
import { getInitials } from '../../utils/getInitials';

type ProfileRole = 'admin' | 'superadmin' | 'parent' | 'volunteer';

interface Profile {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  role: ProfileRole;
}

const FILTERS = ['Wszyscy', 'Rodzice', 'Wolontariusze'];
const PAGE_SIZE = 8;

const ROLE_LABEL: Record<ProfileRole, string> = {
  admin: 'Admin',
  superadmin: 'Superadmin',
  parent: 'Rodzic',
  volunteer: 'Wolontariusz',
};

const ROLE_PILL: Record<ProfileRole, string> = {
  admin: 'bg-amber-100 text-amber-700',
  superadmin: 'bg-amber-100 text-amber-700',
  parent: 'bg-blue-100 text-blue-700',
  volunteer: 'bg-purple-100 text-purple-700',
};

const AVATAR_PILL: Record<ProfileRole, string> = {
  admin: 'bg-amber-100 text-amber-700',
  superadmin: 'bg-amber-100 text-amber-700',
  parent: 'bg-blue-100 text-blue-700',
  volunteer: 'bg-purple-100 text-purple-700',
};

export default function AdminUsers() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeFilter, setActiveFilter] = useState('Wszyscy');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [editProfile, setEditProfile] = useState<Profile | null>(null);
  const [deleteProfile, setDeleteProfile] = useState<Profile | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [info, setInfo] = useState<string | null>(null);

  const loadProfiles = async () => {
    setLoading(true);
    setError(null);
    const { data, error: loadError } = await supabase
      .from('profiles')
      .select('id, first_name, last_name, email, phone, role')
      .in('role', ['parent', 'volunteer', 'admin', 'superadmin'])
      .order('last_name', { ascending: true });

    if (loadError) {
      setError(loadError.message || 'Nie udało się pobrać użytkowników.');
      setProfiles([]);
      setLoading(false);
      return;
    }

    setProfiles((data as Profile[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    void loadProfiles();
  }, []);

  const filtered = useMemo(() => {
    const searchLower = search.trim().toLowerCase();

    return profiles.filter(u => {
      const name = `${u.first_name} ${u.last_name}`.toLowerCase();
      const matchSearch =
        !searchLower ||
        name.includes(searchLower) ||
        u.email.toLowerCase().includes(searchLower) ||
        (u.phone || '').toLowerCase().includes(searchLower);

      const matchFilter =
        activeFilter === 'Wszyscy' ||
        (activeFilter === 'Rodzice' && u.role === 'parent') ||
        (activeFilter === 'Wolontariusze' && u.role === 'volunteer');

      return matchSearch && matchFilter;
    });
  }, [profiles, search, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [activeFilter, search]);

  const handleMagicLink = async (profile: Profile) => {
    setInfo(null);
    const { error: magicError } = await supabase.auth.resetPasswordForEmail(profile.email, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (magicError) {
      setError(magicError.message || 'Nie udało się wysłać linku logowania.');
      return;
    }

    setInfo(`Wysłano link logowania na adres ${profile.email}.`);
  };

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
      role: editProfile.role,
    };

    const { error: updateError } = await supabase.from('profiles').update(payload).eq('id', editProfile.id);

    if (updateError) {
      setError(updateError.message || 'Nie udało się zapisać zmian.');
      setSubmitting(false);
      return;
    }

    setProfiles(prev => prev.map(p => (p.id === editProfile.id ? { ...p, ...payload } as Profile : p)));
    setSubmitting(false);
    setEditProfile(null);
    setInfo('Zapisano zmiany użytkownika.');
  };

  const handleDelete = async () => {
    if (!deleteProfile) return;

    setSubmitting(true);
    setError(null);

    const { error: deleteError } = await supabase.from('profiles').delete().eq('id', deleteProfile.id);
    if (deleteError) {
      setError(deleteError.message || 'Nie udało się usunąć użytkownika.');
      setSubmitting(false);
      return;
    }

    setProfiles(prev => prev.filter(p => p.id !== deleteProfile.id));
    setSubmitting(false);
    setDeleteProfile(null);
    setInfo('Użytkownik został usunięty.');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black">Zarządzanie użytkownikami</h1>
          <p className="text-slate-500 mt-1">Przeglądaj, filtruj i edytuj konta użytkowników.</p>
        </div>
        <button onClick={() => navigate('/admin/users/generate')} className="self-start sm:self-auto bg-[#13ec37] hover:bg-[#13ec37]/90 text-[#102213] px-3 py-2 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0">
          <span className="material-symbols-outlined text-lg sm:text-xl">person_add</span>
          Dodaj użytkownika
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}
      {info && <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">{info}</div>}

      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj po imieniu, nazwisku, e-mailu lub telefonie..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none transition-all"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
              activeFilter === f ? 'bg-[#13ec37] text-[#102213] font-bold' : 'bg-white border border-slate-200 text-slate-600 hover:border-[#13ec37]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {['Użytkownik', 'Rola', 'Kontakt', 'Status', ''].map(h => (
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

            {!loading && paged.length === 0 && (
              <tr>
                <td className="px-6 py-8 text-slate-400" colSpan={5}>Brak użytkowników spełniających kryteria.</td>
              </tr>
            )}

            {paged.map(u => {
              const fullName = `${u.first_name} ${u.last_name}`;
              return (
                <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`size-10 rounded-full flex items-center justify-center font-bold ${AVATAR_PILL[u.role]}`}>{getInitials(fullName)}</div>
                      <div>
                        <p className="font-bold text-slate-900">{fullName}</p>
                        <p className="text-sm text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${ROLE_PILL[u.role]}`}>{ROLE_LABEL[u.role]}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{u.phone || '—'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-[#13ec37]" />
                      <span className="text-sm font-medium">Aktywny</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => void handleMagicLink(u)} className="p-2 text-slate-400 hover:text-[#13ec37] transition-colors" title="Wyślij link logowania">
                        <span className="material-symbols-outlined">magic_button</span>
                      </button>
                      <button onClick={() => setEditProfile({ ...u })} className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Edytuj">
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button onClick={() => setDeleteProfile(u)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Usuń">
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-500">Pokazano {paged.length} z {filtered.length} użytkowników</p>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 disabled:opacity-50"
              disabled={safePage <= 1}
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <span className="text-sm font-semibold text-slate-600 min-w-16 text-center">{safePage} / {totalPages}</span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 disabled:opacity-50"
              disabled={safePage >= totalPages}
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={!!editProfile}
        title="Edycja użytkownika"
        onClose={() => {
          if (!submitting) setEditProfile(null);
        }}
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditProfile(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600"
              disabled={submitting}
            >
              Anuluj
            </button>
            <button
              type="submit"
              form="edit-user-form"
              className="rounded-xl bg-[#13ec37] px-4 py-2 font-bold text-[#102213] disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? 'Zapisywanie...' : 'Zapisz'}
            </button>
          </>
        }
      >
        {editProfile && (
          <form id="edit-user-form" className="flex flex-col gap-3" onSubmit={e => void handleSaveEdit(e)}>
            <div className="grid grid-cols-2 gap-3">
              <input
                value={editProfile.first_name}
                onChange={e => setEditProfile(p => (p ? { ...p, first_name: e.target.value } : p))}
                placeholder="Imię"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]"
                required
              />
              <input
                value={editProfile.last_name}
                onChange={e => setEditProfile(p => (p ? { ...p, last_name: e.target.value } : p))}
                placeholder="Nazwisko"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]"
                required
              />
            </div>
            <input
              type="email"
              value={editProfile.email}
              onChange={e => setEditProfile(p => (p ? { ...p, email: e.target.value } : p))}
              placeholder="E-mail"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]"
              required
            />
            <input
              value={editProfile.phone || ''}
              onChange={e => setEditProfile(p => (p ? { ...p, phone: e.target.value } : p))}
              placeholder="Telefon"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]"
            />
            <select
              value={editProfile.role}
              onChange={e => setEditProfile(p => (p ? { ...p, role: e.target.value as ProfileRole } : p))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#13ec37]"
            >
              <option value="parent">Rodzic</option>
              <option value="volunteer">Wolontariusz</option>
              <option value="admin">Admin</option>
              <option value="superadmin">Superadmin</option>
            </select>
          </form>
        )}
      </Modal>

      <Modal
        open={!!deleteProfile}
        title="Usuń użytkownika"
        onClose={() => {
          if (!submitting) setDeleteProfile(null);
        }}
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteProfile(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-600"
              disabled={submitting}
            >
              Anuluj
            </button>
            <button
              type="button"
              onClick={() => void handleDelete()}
              className="rounded-xl bg-red-500 px-4 py-2 font-bold text-white disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? 'Usuwanie...' : 'Usuń'}
            </button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Czy na pewno chcesz usunąć użytkownika{' '}
          <span className="font-bold text-slate-900">
            {deleteProfile ? `${deleteProfile.first_name} ${deleteProfile.last_name}` : ''}
          </span>
          ?
        </p>
      </Modal>
    </div>
  );
}
