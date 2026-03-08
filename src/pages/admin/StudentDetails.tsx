import { useParams, useNavigate } from 'react-router-dom';

const STUDENT_DATA: Record<string, {
  name: string;
  grade: string;
  parent: string;
  parentPhone: string;
  volunteer: string;
  attendance: number;
  classes: string[];
  notes: string;
}> = {
  '1': { name: 'Adam Nowak', grade: 'Klasa 8', parent: 'Jan Nowak', parentPhone: '+48 123 456 789', volunteer: 'Marek Wiśniak', attendance: 92, classes: ['Matematyka', 'Fizyka'], notes: 'Uczeń bardzo zdolny, wymaga dodatkowych wyzwań.' },
  '2': { name: 'Zosia Kowalska', grade: 'Klasa 6', parent: 'Ewa Kowalska', parentPhone: '+48 987 654 321', volunteer: 'Anna Nowak', attendance: 87, classes: ['Angielski', 'Plastyka'], notes: 'Dobra postawa, aktywna na zajęciach.' },
};

export default function AdminStudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = STUDENT_DATA[id || '1'] || STUDENT_DATA['1'];

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-3xl font-black">Szczegóły ucznia</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center gap-3">
          <div className="size-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-2xl">
            {student.name.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <div>
            <h2 className="text-xl font-black">{student.name}</h2>
            <p className="text-slate-500">{student.grade}</p>
          </div>
          <span className="px-3 py-1 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">Aktywny</span>
        </div>

        {/* Info */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
          <h3 className="font-bold text-lg">Informacje</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Rodzic/Opiekun', value: student.parent },
              { label: 'Telefon', value: student.parentPhone },
              { label: 'Wolontariusz', value: student.volunteer },
              { label: 'Frekwencja', value: `${student.attendance}%` },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{item.label}</p>
                <p className="font-semibold mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Zajęcia</p>
            <div className="flex flex-wrap gap-2">
              {student.classes.map((c: string) => (
                <span key={c} className="px-3 py-1 bg-[#13ec37]/10 text-[#102213] text-sm font-bold rounded-full">{c}</span>
              ))}
            </div>
          </div>
          {student.notes && (
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Notatki</p>
              <p className="text-sm text-slate-700">{student.notes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Attendance chart placeholder */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-[#13ec37]">bar_chart</span>
          Historia frekwencji
        </h3>
        <div className="flex items-end gap-2 h-32">
          {[85, 92, 78, 95, 88, 92, 87, 90, 84, 92, 95, 87].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full bg-[#13ec37] rounded-t-md transition-all" style={{ height: `${v}%` }} />
              <span className="text-[10px] text-slate-400">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold text-lg mb-4">Akcje</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => alert('Edytuj nazwę button clicked')} className="bg-[#13ec37] text-[#102213] px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
            <span className="material-symbols-outlined">edit</span>
            Edytuj nazwę
          </button>
          <button onClick={() => alert('Wypisz z zajęć button clicked')} className="bg-amber-100 text-amber-600 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-amber-200 transition-colors">
            <span className="material-symbols-outlined">logout</span>
            Wypisz z zajęć
          </button>
          <button onClick={() => alert('Usuń ucznia button clicked')} className="bg-rose-100 text-rose-600 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-rose-200 transition-colors">
            <span className="material-symbols-outlined">delete</span>
            Usuń ucznia
          </button>
        </div>
      </div>
    </div>
  );
}
