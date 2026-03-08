import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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

const CLASSES: ClassItem[] = [
  { id: '1', name: 'Warsztaty Matematyczne', volunteer: 'Anna Nowak', time: '15:30 – 17:00', room: 'Sala 204', day: 'Poniedziałek', students: 8, maxStudents: 12, status: 'active', category: 'education' },
  { id: '2', name: 'Klub Informatyka', volunteer: 'Piotr Kowalski', time: '17:00 – 18:30', room: 'Laboratorium', day: 'Wtorek', students: 10, maxStudents: 10, status: 'full', category: 'education' },
  { id: '3', name: 'Język Angielski B1', volunteer: 'Marta Wiśniewska', time: '16:00 – 17:30', room: 'Sala 102', day: 'Środa', students: 6, maxStudents: 8, status: 'active', category: 'education' },
  { id: '4', name: 'Zajęcia Plastyczne', volunteer: '—', time: '15:00 – 16:30', room: 'Pracownia', day: 'Czwartek', students: 0, maxStudents: 15, status: 'no_volunteer', category: 'arts' },
  { id: '5', name: 'Weekend Workshop', volunteer: 'Maria Kowalska', time: '12:00 – 18:00', room: 'Aula', day: 'Sobota', students: 20, maxStudents: 20, status: 'full', category: 'events' },
];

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
  const [classes, setClasses] = useState<ClassItem[]>(CLASSES);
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
  const [loading, setLoading] = useState(false);

  const filtered = classes.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.volunteer.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (classItem: ClassItem) => {
    setEditingClass(classItem);
    setEditForm({
      name: classItem.name,
      volunteer: classItem.volunteer,
      time: classItem.time,
      room: classItem.room,
      day: classItem.day,
      maxStudents: classItem.maxStudents,
      category: classItem.category,
    });
  };

  const handleSaveEdit = async () => {
    if (!editingClass) return;
    setLoading(true);
    try {
      // TODO: Update in Supabase
      // const { error } = await supabase.from('classes').update(editForm).eq('id', editingClass.id);
      // if (error) throw error;

      // For now, update local state
      setClasses(classes.map(c =>
        c.id === editingClass.id
          ? { ...c, ...editForm }
          : c
      ));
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

      <div className="flex flex-col gap-3">
        {filtered.map(c => (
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
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">schedule</span>{c.time}</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">location_on</span>{c.room}</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span>{c.day}</span>
                  {c.volunteer !== '—' && <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">person</span>{c.volunteer}</span>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-xs text-slate-400 font-medium">Uczniowie</p>
                <p className="font-bold">{c.students}/{c.maxStudents}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_MAP[c.status].color}`}>
                {STATUS_MAP[c.status].label}
              </span>
              <button onClick={e => { e.stopPropagation(); navigate(`/admin/classes/${c.id}`); }} className="p-2 text-slate-400 hover:text-[#13ec37] transition-colors">
                <span className="material-symbols-outlined">visibility</span>
              </button>
              <button onClick={e => { e.stopPropagation(); handleEdit(c); }} className="p-2 text-slate-400 hover:text-blue-500 transition-colors">
                <span className="material-symbols-outlined">edit</span>
              </button>
            </div>
          </div>
        ))}
      </div>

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
