import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

const DAY_NAMES = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

interface ClassRow {
  id: string;
  name: string;
  time: string;
  day: string;
  room: string;
}

export default function VolunteerClasses() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    const fetchClasses = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('classes')
          .select('id, name, time, end_time, location, day_of_week')
          .eq('volunteer_id', user.id)
          .order('time', { ascending: true });

        if (error) throw error;
        const rows = (data || []) as any[];
        setClasses(rows.map(c => {
          const timeStr = c.time ? String(c.time).slice(0, 5) : '--:--';
          const endStr = c.end_time ? String(c.end_time).slice(0, 5) : '';
          const time = endStr ? `${timeStr} – ${endStr}` : timeStr;
          const dayNum = c.day_of_week != null ? Number(c.day_of_week) : 0;
          const day = DAY_NAMES[dayNum] ?? DAY_NAMES[dayNum - 1] ?? '—';
          return {
            id: c.id,
            name: c.name || 'Zajęcia',
            time,
            day,
            room: c.location || 'Brak sali',
          };
        }));
      } catch {
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, [user?.id]);

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <h1 className="text-3xl font-black">Moje zajęcia</h1>
      {loading ? (
        <p className="text-slate-400">Ładowanie...</p>
      ) : classes.length === 0 ? (
        <p className="text-slate-500">Brak przypisanych zajęć.</p>
      ) : (
      <div className="flex flex-col gap-3">
        {classes.map(c => (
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
      )}
    </div>
  );
}
