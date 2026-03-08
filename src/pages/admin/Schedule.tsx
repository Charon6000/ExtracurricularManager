import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

interface SessionClass {
  id: string;
  name: string;
  end_time: string | null;
  category: string | null;
  volunteer: { first_name: string; last_name: string } | null;
  class_enrollments: { count: number }[] | null;
}

interface ScheduleSession {
  id: string;
  date: string;
  time: string | null;
  class_id: string;
  classes: SessionClass | null;
}

const DAYS_SHORT = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'];

function startOfWeekMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function toYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function categoryColors(category: string | null): string {
  switch (category) {
    case 'education':
      return 'bg-blue-50 border-blue-500';
    case 'therapy':
      return 'bg-purple-50 border-purple-500';
    case 'sports':
      return 'bg-orange-50 border-orange-500';
    case 'events':
      return 'bg-green-50 border-green-500';
    case 'arts':
      return 'bg-pink-50 border-pink-500';
    default:
      return 'bg-slate-50 border-slate-400';
  }
}

export default function AdminSchedule() {
  const navigate = useNavigate();
  const [weekOffset, setWeekOffset] = useState(0);
  const [sessions, setSessions] = useState<ScheduleSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const weekDates = useMemo(() => {
    const start = startOfWeekMonday(new Date());
    start.setDate(start.getDate() + weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [weekOffset]);

  const rangeStart = toYmd(weekDates[0]);
  const rangeEnd = toYmd(weekDates[6]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      const { data, error: loadError } = await supabase
        .from('class_sessions')
        .select('id, date, time, class_id, classes(id, name, end_time, category, volunteer:profiles!classes_volunteer_id_fkey(first_name, last_name), class_enrollments(count))')
        .gte('date', rangeStart)
        .lte('date', rangeEnd)
        .order('date', { ascending: true })
        .order('time', { ascending: true });

      if (loadError) {
        setError(loadError.message || 'Nie udało się pobrać grafiku.');
        setSessions([]);
      } else {
        const normalized = ((data || []) as any[]).map(row => ({
          id: row.id,
          date: row.date,
          time: row.time,
          class_id: row.class_id,
          classes: row.classes || null,
        })) as ScheduleSession[];
        setSessions(normalized);
      }

      setLoading(false);
    };

    void load();
  }, [rangeStart, rangeEnd]);

  const eventsByCol = useMemo(() => {
    return weekDates.map(d => {
      const ymd = toYmd(d);
      return sessions.filter(s => s.date === ymd).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    });
  }, [sessions, weekDates]);

  const totalEvents = eventsByCol.reduce((acc, list) => acc + list.length, 0);
  const weekLabel = `${weekDates[0].toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })} – ${weekDates[6].toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })}`;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Zarządzanie Grafikiem</h1>
          <p className="text-slate-500 mt-1">Tygodniowy harmonogram zajęć i przypisania wolontariuszy.</p>
        </div>
        <button onClick={() => navigate('/admin/classes/new')} className="flex items-center gap-2 bg-[#13ec37] text-[#102213] px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-[#13ec37]/20">
          <span className="material-symbols-outlined">add_circle</span>
          Dodaj zajęcia
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="bg-white py-2 px-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg py-1 px-2 w-[280px] max-w-full justify-between">
            <button onClick={() => setWeekOffset(o => o - 1)} className="p-1 hover:bg-white rounded-md transition-all">
              <span className="material-symbols-outlined text-base">chevron_left</span>
            </button>
            <span className="text-sm font-bold px-2 text-center min-w-[180px] truncate">{weekLabel}</span>
            <button onClick={() => setWeekOffset(o => o + 1)} className="p-1 hover:bg-white rounded-md transition-all">
              <span className="material-symbols-outlined text-base">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-400">Ładowanie...</div>}

      {!loading && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xl bg-white">
          <div className="grid grid-cols-7 min-w-[900px]">
            {DAYS_SHORT.map((d, i) => {
              const date = weekDates[i];
              return (
                <div key={d} className="p-4 border-r last:border-r-0 border-slate-100 text-center bg-slate-50/50 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{d}</p>
                  <p className="text-xl font-black mt-1">{date.getDate()}</p>
                </div>
              );
            })}

            {eventsByCol.map((events, i) => (
              <div key={i} className="min-h-[180px] p-2 border-t border-r last:border-r-0 border-slate-100 space-y-2">
                {events.map(ev => {
                  const classData = ev.classes;
                  const colors = categoryColors(classData?.category || null);
                  const start = ev.time ? ev.time.slice(0, 5) : '—';
                  const end = classData?.end_time ? classData.end_time.slice(0, 5) : '';
                  const timeLabel = end ? `${start} - ${end}` : start;
                  const volunteer = classData?.volunteer ? `${classData.volunteer.first_name} ${classData.volunteer.last_name}` : 'Brak opiekuna';
                  const kidsCount = classData?.class_enrollments?.[0]?.count ?? 0;
                  return (
                    <div key={ev.id} className={`${colors} border-l-4 rounded-lg p-3`}>
                      <p className="text-[10px] font-bold uppercase opacity-70">{timeLabel}</p>
                      <h4 className="font-bold text-sm mt-1">{classData?.name || 'Zajęcia'}</h4>
                      <div className="flex items-center gap-1 mt-2">
                        <span className="material-symbols-outlined text-xs">person</span>
                        <p className="text-xs font-medium text-slate-600">{volunteer}</p>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded-full border border-current/20">{kidsCount} uczn.</span>
                        <button onClick={() => navigate(`/admin/classes/${ev.class_id}`)} className="text-slate-400 hover:text-[#13ec37]">
                          <span className="material-symbols-outlined text-sm">more_vert</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
                {events.length === 0 && <div className="h-full bg-slate-50/30 rounded-lg" />}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-6 items-center justify-between">
        <div className="flex gap-6">
          {[['bg-blue-500', 'Edukacja'], ['bg-purple-500', 'Terapia'], ['bg-orange-500', 'Sport'], ['bg-green-500', 'Wydarzenia'], ['bg-pink-500', 'Sztuka']].map(([c, l]) => (
            <div key={l} className="flex items-center gap-2">
              <span className={`h-3 w-3 rounded-full ${c}`} />
              <span className="text-sm font-medium text-slate-500">{l}</span>
            </div>
          ))}
        </div>
        <p className="text-sm font-semibold text-slate-400"><span className="text-[#13ec37]">Łącznie:</span> {totalEvents} zajęć w tym tygodniu</p>
      </div>
    </div>
  );
}
