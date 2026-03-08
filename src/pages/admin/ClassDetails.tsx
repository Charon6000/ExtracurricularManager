import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { AlertCard } from '../shared/AlertCard';

const CLASSES_DATA: Record<string, {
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
}> = {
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

export default function AdminClassDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const classData = CLASSES_DATA[id || '1'] || CLASSES_DATA['1'];
  const [showAlert, setShowAlert] = useState(false);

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
          <button onClick={() => alert('Edytuj button clicked')} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-200 transition-colors">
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
    </div>
  );
}