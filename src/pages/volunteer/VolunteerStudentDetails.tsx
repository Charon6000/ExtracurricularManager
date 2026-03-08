import { useNavigate } from 'react-router-dom';

export default function VolunteerStudentDetails() {
  const navigate = useNavigate();
  return (
    <div className="px-6 py-8 lg:px-20 max-w-2xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Szczegóły ucznia</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="size-16 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-[#102213] text-xl">AN</div>
          <div>
            <h2 className="text-2xl font-black">Adam Nowak</h2>
            <p className="text-slate-500">Klasa 8 • Matematyka</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Rodzic', value: 'Jan Nowak' },
            { label: 'Telefon', value: '+48 123 456 789' },
            { label: 'Frekwencja', value: '92%' },
            { label: 'Zajęcia', value: 'Matematyka, Fizyka' },
          ].map(i => (
            <div key={i.label}>
              <p className="text-xs text-slate-400 font-bold uppercase">{i.label}</p>
              <p className="font-semibold mt-0.5">{i.value}</p>
            </div>
          ))}
        </div>
        <button onClick={() => navigate('/volunteer/attendance')} className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">how_to_reg</span>
          Sprawdź obecność
        </button>
      </div>
    </div>
  );
}
