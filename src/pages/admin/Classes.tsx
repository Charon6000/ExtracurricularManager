import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

interface ClassRow {
  id: string;
  name: string;
  category: string | null;
  time: string | null;
  end_time: string | null;
  location: string | null;
  day_of_week: number | null;
  date: string | null;
  status: string | null;
  volunteer: { first_name: string; last_name: string }[] | null;
  class_enrollments: { count: number }[] | null;
}

interface ClassItem {
  id: string;
  name: string;
  volunteer: string;
  time: string;
  room: string;
  day: string;
  students: number;
  maxStudents: number;
  status: string;
  category: string;
}

const DAY_NAMES = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  active: { label: 'Aktywne', color: 'bg-green-100 text-green-700' },
  full: { label: 'Pełne', color: 'bg-blue-100 text-blue-700' },
  no_volunteer: { label: 'Brak opiekuna', color: 'bg-red-100 text-red-600' },
};

const DAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
const CATEGORIES = [
  { value: 'education', label: 'Edukacja' },
  { value: 'arts', label: 'Sztuka' },
  { value: 'sports', label: 'Sport' },
  { value: 'therapy', label: 'Terapia' },
  { value: 'events', label: 'Wydarzenia' },
];

export default function AdminClasses() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingClass, setEditingClass] = useState<ClassItem | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    volunteer: '',
    time: '',
    room: '',
    day: '',
    maxStudents: 0,
    category: '',
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      const { data, error: loadError } = await supabase
        .from('classes')
        .select('id, name, category, time, end_time, location, day_of_week, date, status, volunteer:profiles!classes_volunteer_id_fkey(first_name, last_name), class_enrollments(count)')
        .order('name', { ascending: true });

      if (loadError) {
        setError(loadError.message || 'Nie udało się pobrać zajęć.');
        setClasses([]);
      } else {
        setClasses((data || []) as ClassRow[]);
      }

      setLoading(false);
    };

    void load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return classes;

    return classes.filter(c => {
      const volunteer = c.volunteer?.[0] ? `${c.volunteer[0].first_name} ${c.volunteer[0].last_name}` : '';
      return c.name.toLowerCase().includes(q) || volunteer.toLowerCase().includes(q) || (c.location || '').toLowerCase().includes(q);
    });
  }, [classes, search]);

  const handleEdit = (classItem: ClassRow) => {
    const volunteerName = classItem.volunteer?.[0] ? `${classItem.volunteer[0].first_name} ${classItem.volunteer[0].last_name}` : '';
    const dayName = classItem.day_of_week !== null ? DAY_NAMES[classItem.day_of_week] : '';
    const timeStr = classItem.time && classItem.end_time ? `${classItem.time} – ${classItem.end_time}` : '';

    setEditingClass({
      id: classItem.id,
      name: classItem.name,
      volunteer: volunteerName,
      time: timeStr,
      room: classItem.location || '',
      day: dayName,
      students: classItem.class_enrollments?.[0]?.count || 0,
      maxStudents: 0, // TODO: Add max_students to database
      status: classItem.status || '',
      category: classItem.category || '',
    });

    setEditForm({
      name: classItem.name,
      volunteer: volunteerName,
      time: timeStr,
      room: classItem.location || '',
      day: dayName,
      maxStudents: 0, // TODO: Add max_students to database
      category: classItem.category || '',
    });
  };

  const handleSaveEdit = async () => {
    if (!editingClass) return;
    setLoading(true);
    try {
      // TODO: Update in Supabase
      // const { error } = await supabase.from('classes').update(editForm).eq('id', editingClass.id);
      // if (error) throw error;

      // For now, reload data
      const { data, error: loadError } = await supabase
        .from('classes')
        .select('id, name, category, time, end_time, location, day_of_week, date, status, volunteer:profiles!classes_volunteer_id_fkey(first_name, last_name), class_enrollments(count)')
        .order('name', { ascending: true });

      if (!loadError && data) {
        setClasses(data as ClassRow[]);
      }
      setEditingClass(null);
    } catch (error) {
      alert('Błąd podczas aktualizacji danych zajęć');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Zarządzanie zajęciami</h1>
          <p className="text-slate-500 mt-1">Przeglądaj i zarządzaj wszystkimi zajęciami.</p>
        </div>
        <button onClick={() => navigate('/admin/classes/new')} className="bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#13ec37]/20">
          <span className="material-symbols-outlined">add_circle</span>
          Nowe zajęcia
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj zajęć..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
        />
      </div>

      {loading && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-400">Ładowanie...</div>}

      {!loading && (
        <div className="flex flex-col gap-3">
          {filtered.map(c => {
            const start = c.time ? c.time.slice(0, 5) : '—';
            const end = c.end_time ? c.end_time.slice(0, 5) : '';
            const timeLabel = end ? `${start} – ${end}` : start;
            const volunteer = c.volunteer?.[0] ? `${c.volunteer[0].first_name} ${c.volunteer[0].last_name}` : '—';
            const dayLabel = c.day_of_week != null ? DAY_NAMES[c.day_of_week] : (c.date || '—');
            const students = c.class_enrollments?.[0]?.count ?? 0;
            const status = STATUS_MAP[c.status || ''] || { label: c.status || '—', color: 'bg-slate-100 text-slate-600' };

            return (
              <div
                key={c.id}
                onClick={() => navigate(`/admin/classes/${c.id}`)}
                className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all group flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="size-12 bg-[#13ec37]/10 rounded-xl flex items-center justify-center text-[#102213]">
                    <span className="material-symbols-outlined">auto_stories</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-[#102213] transition-colors">{c.name}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mt-0.5">
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">schedule</span>{timeLabel}</span>
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">location_on</span>{c.location || '—'}</span>
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span>{dayLabel}</span>
                      {volunteer !== '—' && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">person</span>{volunteer}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-medium">Uczniowie</p>
                    <p className="font-bold">{students}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${status.color}`}>{status.label}</span>
                  <button onClick={e => { e.stopPropagation(); navigate(`/admin/classes/${c.id}`); }} className="p-2 text-slate-400 hover:text-[#13ec37] transition-colors">
                    <span className="material-symbols-outlined">visibility</span>
                  </button>
                  <button onClick={e => { e.stopPropagation(); handleEdit(c); }} className="p-2 text-slate-400 hover:text-blue-500 transition-colors">
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-400">Brak zajęć.</div>}
        </div>
      )}

      {/* Edit Modal */}
      {editingClass && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black">Edytuj zajęcia</h2>
              <button onClick={() => setEditingClass(null)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nazwa zajęć</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Wolontariusz</label>
                <input
                  type="text"
                  value={editForm.volunteer}
                  onChange={(e) => setEditForm({ ...editForm, volunteer: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Czas</label>
                  <input
                    type="text"
                    value={editForm.time}
                    onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                    placeholder="15:30 – 17:00"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Sala</label>
                  <input
                    type="text"
                    value={editForm.room}
                    onChange={(e) => setEditForm({ ...editForm, room: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Dzień</label>
                  <select
                    value={editForm.day}
                    onChange={(e) => setEditForm({ ...editForm, day: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                  >
                    {DAYS.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Maksymalna liczba uczniów</label>
                  <input
                    type="number"
                    value={editForm.maxStudents}
                    onChange={(e) => setEditForm({ ...editForm, maxStudents: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Kategoria</label>
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditingClass(null)}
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
