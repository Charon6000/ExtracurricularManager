import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { AlertCard } from '../shared/AlertCard';

interface ClassData {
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
  description: string;
}

const CLASSES_DATA: Record<string, ClassData> = {
  '1': { id: '1', name: 'Warsztaty Matematyczne', volunteer: 'Anna Nowak', time: '15:30 – 17:00', room: 'Sala 204', day: 'Poniedziałek', students: 8, maxStudents: 12, status: 'active', category: 'education', description: 'Warsztaty poświęcone rozwiązywaniu problemów matematycznych i logice.' },
  '2': { id: '2', name: 'Klub Informatyka', volunteer: 'Piotr Kowalski', time: '17:00 – 18:30', room: 'Laboratorium', day: 'Wtorek', students: 10, maxStudents: 10, status: 'full', category: 'education', description: 'Zajęcia z programowania i technologii informatycznych.' },
  '3': { id: '3', name: 'Język Angielski B1', volunteer: 'Marta Wiśniewska', time: '16:00 – 17:30', room: 'Sala 102', day: 'Środa', students: 6, maxStudents: 8, status: 'active', category: 'education', description: 'Kurs języka angielskiego na poziomie B1.' },
  '4': { id: '4', name: 'Zajęcia Plastyczne', volunteer: '—', time: '15:00 – 16:30', room: 'Pracownia', day: 'Czwartek', students: 0, maxStudents: 15, status: 'no_volunteer', category: 'arts', description: 'Zajęcia z rysunku, malarstwa i rzeźby.' },
  '5': { id: '5', name: 'Weekend Workshop', volunteer: 'Maria Kowalska', time: '12:00 – 18:00', room: 'Aula', day: 'Sobota', students: 20, maxStudents: 20, status: 'full', category: 'events', description: 'Warsztaty weekendowe z różnorodnych tematów.' },
};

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

export default function AdminClassDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [classData, setClassData] = useState<ClassData>(CLASSES_DATA[id || '1'] || CLASSES_DATA['1']);
  const [showAlert, setShowAlert] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    volunteer: '',
    time: '',
    room: '',
    day: '',
    maxStudents: 0,
    category: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    setEditForm({
      name: classData.name,
      volunteer: classData.volunteer,
      time: classData.time,
      room: classData.room,
      day: classData.day,
      maxStudents: classData.maxStudents,
      category: classData.category,
      description: classData.description,
    });
    setEditing(true);
  };

  const handleSaveEdit = async () => {
    setLoading(true);
    try {
      // TODO: Update in Supabase
      // const { error } = await supabase.from('classes').update(editForm).eq('id', classData.id);
      // if (error) throw error;

      // For now, update local state
      setClassData({ ...classData, ...editForm });
      setEditing(false);
    } catch (error) {
      alert('Błąd podczas aktualizacji danych zajęć');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-3xl font-black">Szczegóły zajęć</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Class card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center gap-3">
          <div className="size-20 rounded-full bg-[#13ec37]/10 flex items-center justify-center text-[#13ec37] font-bold text-2xl">
            <span className="material-symbols-outlined">school</span>
          </div>
          <div>
            <h2 className="text-xl font-black">{classData.name}</h2>
            <p className="text-slate-500">{classData.day} • {classData.time}</p>
          </div>
          <span className={`px-3 py-1 text-xs font-bold rounded-full ${STATUS_MAP[classData.status].color}`}>{STATUS_MAP[classData.status].label}</span>
        </div>

        {/* Info */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
          <h3 className="font-bold text-lg">Informacje</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Opiekun', value: classData.volunteer },
              { label: 'Sala', value: classData.room },
              { label: 'Uczniowie', value: `${classData.students}/${classData.maxStudents}` },
              { label: 'Kategoria', value: classData.category },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{item.label}</p>
                <p className="font-semibold mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Opis</p>
            <p className="font-semibold mt-0.5">{classData.description}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold text-lg mb-4">Akcje</h3>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/admin/classes/${id}/qr`)} className="bg-[#13ec37] text-[#102213] px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
            <span className="material-symbols-outlined">qr_code</span>
            Pokaż QR kod
          </button>
          <button onClick={() => setShowAlert(true)} className="bg-amber-100 text-amber-600 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-amber-200 transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            Wyślij alert
          </button>
          <button onClick={handleEdit} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-200 transition-colors">
            <span className="material-symbols-outlined">edit</span>
            Edytuj
          </button>
        </div>
      </div>

      {showAlert && (
        <AlertCard
          variant="info"
          title="Alert wysłany!"
          description="Powiadomienie zostało wysłane do wszystkich uczniów w tej klasie."
          actionLabel="OK"
          onAction={() => setShowAlert(false)}
        />
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black">Edytuj zajęcia</h2>
              <button onClick={() => setEditing(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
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
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Opis</label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditing(false)}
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