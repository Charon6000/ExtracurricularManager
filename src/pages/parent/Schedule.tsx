// Parent Schedule
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const DAYS = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt'];
const TODAY = 2;

interface ClassEvent {
  id: string;
  name: string;
  time: string;
  end_time?: string;
  location?: string;
  day_of_week: number;
  status: 'confirmed' | 'pending' | 'absent';
}

export default function ParentSchedule() {
  const [selectedDay, setSelectedDay] = useState(TODAY);
  const navigate = useNavigate();
  const [classes, setClasses] = useState<ClassEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchClasses() {
      setLoading(true);
      setError(null);
      try {
        const { data, error: fetchError } = await supabase
          .from('classes')
          .select('id, name, time, end_time, location, day_of_week')
          .order('time', { ascending: true });

        if (fetchError) throw fetchError;

        // Map to ClassEvent format with default status
        const mappedClasses: ClassEvent[] = (data || []).map(cls => ({
          id: cls.id,
          name: cls.name,
          time: cls.time || '',
          end_time: cls.end_time,
          location: cls.location,
          day_of_week: cls.day_of_week || 0,
          status: 'confirmed' as const, // Default status
        }));

        setClasses(mappedClasses);
      } catch (e: any) {
        setError(e?.message || 'Nie udało się załadować zajęć.');
      } finally {
        setLoading(false);
      }
    }

    fetchClasses();
  }, []);

  const dayEvents = classes.filter(c => c.day_of_week === selectedDay);

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8">
      <h1 className="text-3xl font-black mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">calendar_month</span>
        Grafik zajęć
      </h1>

      {/* Day selector */}
      <div className="grid grid-cols-5 gap-2 mb-8">
        {DAYS.map((d, i) => (
          <button
            key={d}
            onClick={() => setSelectedDay(i)}
            className={`py-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              selectedDay === i
                ? 'bg-[#13ec37] text-[#102213] shadow-lg shadow-[#13ec37]/20'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-[#13ec37]'
            }`}
          >
            <span className="text-xs font-bold uppercase">{d}</span>
            <span className="text-xl font-black">{22 + i}</span>
            {classes.some(c => c.day_of_week === i) && (
              <span className={`size-1.5 rounded-full ${selectedDay === i ? 'bg-[#102213]' : 'bg-[#13ec37]'}`} />
            )}
          </button>
        ))}
      </div>

      {/* Events */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center gap-3">
          <span className="material-symbols-outlined text-slate-200 text-5xl">hourglass_empty</span>
          <p className="text-slate-400 font-medium">Ładowanie zajęć...</p>
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl border border-red-200 p-12 flex flex-col items-center justify-center text-center gap-3">
          <span className="material-symbols-outlined text-red-500 text-5xl">error</span>
          <p className="text-red-500 font-medium">{error}</p>
        </div>
      ) : dayEvents.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center gap-3">
          <span className="material-symbols-outlined text-slate-200 text-5xl">event_busy</span>
          <p className="text-slate-400 font-medium">Brak zajęć w tym dniu</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {dayEvents.map(ev => {
            return (
              <div
                key={ev.id}
                onClick={() => navigate(`/parent/classes/${ev.id}`)}
                className="cursor-pointer bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4 hover:border-[#13ec37] transition-all"
              >
                <div className="min-w-[56px] text-center p-2 bg-[#13ec37]/10 rounded-xl">
                  <p className="text-[11px] font-bold text-slate-400 uppercase mb-0.5">Start</p>
                  <p className="text-base font-black text-[#102213]">{ev.time.slice(0, 5)}</p>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{ev.name}</h3>
                  <p className="text-sm text-slate-500 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">location_on</span>
                    {ev.location || '—'}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  ev.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                  ev.status === 'absent' ? 'bg-red-100 text-red-600' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  {ev.status === 'confirmed' ? 'Potwierdzone' : ev.status === 'absent' ? 'Nieobecny' : 'Oczekuje'}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
