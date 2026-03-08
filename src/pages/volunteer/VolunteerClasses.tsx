import { useNavigate } from 'react-router-dom';
import { CLASSES } from './_data';

export default function VolunteerClasses() {
  const navigate = useNavigate();
  return (
    <div className="px-6 py-8 lg:px-20 max-w-[1440px] mx-auto flex flex-col gap-6">
      <h1 className="text-3xl font-black">Moje zajęcia</h1>
      <div className="flex flex-col gap-3">
        {CLASSES.map(c => (
          <div key={c.id} onClick={() => navigate(`/volunteer/classes/${c.id}`)}
            className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all group flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-12 bg-[#13ec37]/10 rounded-xl flex items-center justify-center text-[#102213]">
                <span className="material-symbols-outlined">auto_stories</span>
              </div>
              <div>
                <h3 className="font-bold text-lg group-hover:text-[#102213]">{c.name}</h3>
                <div className="flex gap-3 text-sm text-slate-500 mt-0.5">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">schedule</span>{c.time}</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span>{c.day}</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">location_on</span>{c.room}</span>
                </div>
              </div>
            </div>
            <button
              onClick={e => { e.stopPropagation(); navigate('/volunteer/attendance'); }}
              className="px-4 py-2 bg-[#13ec37]/10 text-[#102213] rounded-xl text-sm font-bold hover:bg-[#13ec37] transition-colors"
            >
              Sprawdź obecność
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
