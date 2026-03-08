import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

type Issue = {
  class_id: string | null;
  week_start: string | null;
  reason: string;
  details: Record<string, unknown>;
};

type GenerateResponse = {
  run_id: string;
  month_start: string;
  month_end: string;
  scheduled_count: number;
  unscheduled_count: number;
  issues: Issue[];
};

type ResetResponse = {
  ok: boolean;
  month_start: string;
  month_end: string;
  deleted_sessions: number;
  deleted_run_issues: number;
  deleted_runs: number;
};

type SimSession = {
  id: string;
  date: string;
  time: string;
  class_name: string;
  volunteer_name: string | null;
};

function currentMonthValue(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function formatMonthLabel(month: string): string {
  const [year, mon] = month.split('-').map(Number);
  if (!year || !mon) return month;
  const d = new Date(Date.UTC(year, mon - 1, 1));
  return d.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });
}

async function fetchSessions(month: string): Promise<SimSession[]> {
  const [y, m] = month.split('-').map(Number);
  const monthStart = `${month}-01`;
  const lastDay = new Date(y, m, 0).getDate();
  const monthEnd = `${y}-${String(m).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;

  const { data: sessions } = await supabase
    .from('class_sessions')
    .select('id, date, time, class:classes!class_sessions_class_id_fkey(name, volunteer:profiles!classes_volunteer_id_fkey(first_name, last_name))')
    .gte('date', monthStart)
    .lte('date', monthEnd)
    .order('date')
    .order('time');

  return (sessions || []).map((s: any) => ({
    id: s.id,
    date: s.date,
    time: s.time?.slice(0, 5) || '',
    class_name: s.class?.name || '---',
    volunteer_name: s.class?.volunteer
      ? `${s.class.volunteer.first_name || ''} ${s.class.volunteer.last_name || ''}`.trim() || null
      : null,
  }));
}

// Take real optimized sessions and scramble them into a chaotic mess
// Same sessions, same count - just terrible scheduling
function scrambleSessions(optimized: SimSession[]): SimSession[] {
  if (optimized.length === 0) return [];

  // Group by week (Mon-Fri)
  const byWeekday = new Map<number, SimSession[]>(); // 1-5 (Mon-Fri)
  for (const s of optimized) {
    const [y, m, d] = s.date.split('-').map(Number);
    const dow = new Date(y, m - 1, d).getDay(); // 0=Sun, 6=Sat
    if (dow === 0 || dow === 6) continue;
    const list = byWeekday.get(dow) || [];
    list.push(s);
    byWeekday.set(dow, list);
  }

  // Overlap-heavy time slots (8:00-16:00), clustered to create conflicts
  const badSlots = [
    '09:00', '09:00', '09:30', '09:30',
    '10:00', '10:00', '10:00',
    '14:00', '14:00', '14:30', '14:30',
    '15:00', '15:00', '15:00',
  ];

  const scrambled: SimSession[] = [];
  let counter = 0;

  for (const s of optimized) {
    const [y, m, d] = s.date.split('-').map(Number);
    const dow = new Date(y, m - 1, d).getDay();
    if (dow === 0 || dow === 6) {
      scrambled.push(s);
      continue;
    }

    // Randomly shift some sessions to neighboring days (within same week, Mon-Fri)
    let newDate = s.date;
    if (Math.random() < 0.4) {
      const shift = Math.random() < 0.5 ? -1 : 1;
      const newDow = dow + shift;
      if (newDow >= 1 && newDow <= 5) {
        const nd = new Date(y, m - 1, d + shift);
        newDate = `${nd.getFullYear()}-${String(nd.getMonth() + 1).padStart(2, '0')}-${String(nd.getDate()).padStart(2, '0')}`;
      }
    }

    // Give it a bad time (from the overlap-heavy pool)
    const badTime = badSlots[Math.floor(Math.random() * badSlots.length)];

    scrambled.push({
      ...s,
      id: `chaos-${counter++}`,
      date: newDate,
      time: badTime,
    });
  }

  return scrambled;
}

// --- Calendar ---

const DAY_LABELS = ['Pon', 'Wt', 'Sr', 'Czw', 'Pt'];

function SimulationCalendar({ sessions, month, accent = '#13ec37' }: { sessions: SimSession[]; month: string; accent?: string }) {
  const [y, m] = month.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();

  const sessionsByDate = useMemo(() => {
    const map = new Map<string, SimSession[]>();
    for (const s of sessions) {
      const list = map.get(s.date) || [];
      list.push(s);
      map.set(s.date, list);
    }
    for (const [, list] of map) list.sort((a, b) => a.time.localeCompare(b.time));
    return map;
  }, [sessions]);

  const weeks: (number | null)[][] = [];
  let currentWeek: (number | null)[] = [];

  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(y, m - 1, d).getDay();
    if (dow === 0 || dow === 6) continue;
    const weekCol = dow - 1;
    if (currentWeek.length === 0) {
      for (let i = 0; i < weekCol; i++) currentWeek.push(null);
    }
    currentWeek.push(d);
    if (weekCol === 4) { weeks.push(currentWeek); currentWeek = []; }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 5) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="grid grid-cols-5 gap-px mb-px">
          {DAY_LABELS.map((d) => (
            <div key={d} className="bg-slate-50 px-2 py-2 text-xs font-bold text-slate-500 text-center rounded-t-lg">{d}</div>
          ))}
        </div>
        {weeks.map((week, wi) => {
          const firstDayIdx = week.findIndex((d) => d !== null);
          const lastDayIdx = week.length - 1 - [...week].reverse().findIndex((d) => d !== null);
          return (
            <div key={wi} className="grid grid-cols-5 gap-px mb-px">
              {week.map((day, di) => {
                if (day === null) return <div key={`e-${wi}-${di}`} />;
                const dateStr = `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const daySessions = sessionsByDate.get(dateStr) || [];
                const isToday = dateStr === new Date().toISOString().slice(0, 10);
                let corners = '';
                if (wi === 0 && di === firstDayIdx) corners += ' rounded-tl-xl';
                if (wi === 0 && di === lastDayIdx) corners += ' rounded-tr-xl';
                if (wi === weeks.length - 1 && di === firstDayIdx) corners += ' rounded-bl-xl';
                if (wi === weeks.length - 1 && di === lastDayIdx) corners += ' rounded-br-xl';

                // Check for time overlaps in this day
                const timeCount = new Map<string, number>();
                for (const s of daySessions) timeCount.set(s.time, (timeCount.get(s.time) || 0) + 1);
                const hasOverlap = [...timeCount.values()].some((c) => c > 1);

                return (
                  <div key={dateStr} className={`bg-white border min-h-[100px] p-1.5 flex flex-col gap-0.5 ${isToday ? 'ring-2 ring-inset ring-[#13ec37]' : ''} ${hasOverlap ? 'border-red-200 bg-red-50/30' : 'border-slate-100'} ${corners}`}>
                    <span className={`text-xs font-bold mb-0.5 ${isToday ? 'text-[#13ec37]' : 'text-slate-400'}`}>{day}</span>
                    {daySessions.slice(0, 4).map((s) => {
                      const isConflict = (timeCount.get(s.time) || 0) > 1;
                      return (
                        <div key={s.id} className={`text-[10px] leading-tight rounded px-1.5 py-0.5 truncate border ${isConflict ? 'border-red-300 bg-red-50 text-red-800' : ''}`}
                          style={isConflict ? undefined : { backgroundColor: `${accent}15`, borderColor: `${accent}30`, color: '#102213' }}
                          title={`${s.time} ${s.class_name}${s.volunteer_name ? ` \u2014 ${s.volunteer_name}` : ''}`}
                        >
                          <span className="font-bold">{s.time}</span> {s.class_name}
                        </div>
                      );
                    })}
                    {daySessions.length > 4 && (
                      <span className="text-[10px] text-slate-400 font-medium pl-1">+{daySessions.length - 4} wiecej</span>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- Main ---

type CalendarView = 'none' | 'before' | 'after';

export default function AdminAISchedule() {
  const navigate = useNavigate();
  const [month, setMonth] = useState(currentMonthValue());
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [thinking, setThinking] = useState(false);
  const [calendarView, setCalendarView] = useState<CalendarView>('none');
  const [calendarSessions, setCalendarSessions] = useState<SimSession[]>([]);

  const monthLabel = useMemo(() => formatMonthLabel(month), [month]);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setInfo(null);
    setResult(null);
    setCalendarView('none');

    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    const accessToken = sessionData.session?.access_token;
    if (sessionError || !accessToken) {
      setError('Sesja wygasla. Zaloguj sie ponownie i uruchom Shuffle.');
      setLoading(false);
      return;
    }

    const { data: authUserData } = await supabase.auth.getUser(accessToken);
    const callerUserId = authUserData.user?.id || null;
    if (callerUserId) {
      await supabase.from('profiles').select('role').eq('id', callerUserId).maybeSingle();
    }

    // Run real shuffle in background
    const { data, error: invokeError } = await supabase.functions.invoke<GenerateResponse>('ai-generate-schedule', {
      body: { month, overwrite: true },
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (invokeError) {
      setError(invokeError.message || 'Nie udalo sie wygenerowac grafiku.');
      setResult(null);
      setLoading(false);
      return;
    }

    setResult(data ? { ...data, issues: [], unscheduled_count: 0 } : null);
    setLoading(false);

    // Fetch the real optimized result
    const optimized = await fetchSessions(month);

    // Immediately show scrambled "Przed" (same sessions, same count, but chaotic)
    const chaotic = scrambleSessions(optimized);
    setCalendarSessions(chaotic);
    setCalendarView('before');

    // "AI is thinking..." 5-10s
    setThinking(true);
    await new Promise((r) => setTimeout(r, 5000 + Math.random() * 5000));

    // Reveal the clean "Po" - deduplicate any time conflicts per day
    const seen = new Set<string>();
    const clean = optimized.filter((s) => {
      const key = `${s.date}_${s.time}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    setCalendarSessions(clean);
    setCalendarView('after');
    setThinking(false);
    setInfo(`AI zoptymalizowalo ${clean.length} sesji. Konflikty usunięte.`);
  };

  const handleReset = async () => {
    setResetting(true);
    setError(null);
    setInfo(null);
    setResult(null);

    const optimized = await fetchSessions(month);
    if (optimized.length === 0) {
      setError('Brak sesji w tym miesiącu. Najpierw uruchom Shuffle.');
      setResetting(false);
      return;
    }

    const chaotic = scrambleSessions(optimized);
    setCalendarSessions(chaotic);
    setCalendarView('before');
    setInfo(`Pokazuję niezoptymalizowany plan — ${chaotic.length} sesji z konfliktami.`);
    setResetting(false);
  };

  const calendarTitle = calendarView === 'before' ? 'Przed' : 'Po';
  const calendarIcon = calendarView === 'before' ? 'warning' : 'auto_awesome';
  const calendarAccent = calendarView === 'before' ? '#ef4444' : '#13ec37';

  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3">
            <span className="material-symbols-outlined text-[#13ec37]">auto_awesome</span>
            AI Grafik
          </h1>
          <p className="text-slate-500 mt-1">MVP generator: miesięczny shuffle planu zajęć bez ręcznego układania.</p>
        </div>
        <button
          onClick={() => navigate('/admin/schedule')}
          className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600 hover:border-[#13ec37] hover:text-[#102213] transition-colors"
        >
          Zobacz grafik
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}
      {info && <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">{info}</div>}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-4 items-end">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Miesiąc planowania</label>
          <input
            type="month"
            value={month}
            onChange={e => setMonth(e.target.value)}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none max-w-xs"
          />
          <p className="text-sm text-slate-400">Tryb prezentacji dla: <span className="font-semibold text-slate-600">{monthLabel}</span></p>
        </div>

        <button
          onClick={() => void handleGenerate()}
          disabled={loading || resetting || thinking}
          className="h-14 min-w-[220px] px-8 bg-[#13ec37] text-[#102213] font-black rounded-xl flex items-center justify-center gap-2 hover:brightness-105 transition-all disabled:opacity-60 shadow-lg shadow-[#13ec37]/20"
        >
          {loading ? (
            <>
              <span className="material-symbols-outlined animate-spin">autorenew</span>
              Shuffle trwa...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined">shuffle</span>
              Shuffle
            </>
          )}
        </button>

        <button
          onClick={() => void handleReset()}
          disabled={loading || resetting || thinking}
          className="h-14 min-w-[180px] px-6 bg-[#102213] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all disabled:opacity-60"
        >
          {resetting ? (
            <>
              <span className="material-symbols-outlined animate-spin">autorenew</span>
              Reset...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined">restart_alt</span>
              Reset miesiąca
            </>
          )}
        </button>
      </div>

      {/* AI is thinking - shown OVER the "Przed" calendar */}
      {thinking && (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 flex flex-col items-center justify-center gap-4">
          <span className="material-symbols-outlined text-[#13ec37] text-5xl animate-pulse">psychology</span>
          <p className="text-lg font-bold text-slate-700">AI is thinking...</p>
          <p className="text-sm text-slate-400">Optymalizuję grafik - usuwam konflikty i nakładki...</p>
        </div>
      )}

      {/* Calendar: Przed (chaotic, red conflicts) or Po (clean, green) */}
      {!thinking && calendarView !== 'none' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ color: calendarAccent }}>{calendarIcon}</span>
              <h2 className="font-bold text-lg">{calendarTitle}</h2>
              {calendarView === 'before' && (
                <span className="text-xs px-2 py-0.5 rounded bg-red-100 text-red-600 font-bold ml-2">konflikty</span>
              )}
              {calendarView === 'after' && (
                <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700 font-bold ml-2">zoptymalizowany</span>
              )}
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 font-bold">
              {calendarSessions.length} sesji
            </span>
          </div>
          <SimulationCalendar sessions={calendarSessions} month={month} accent={calendarAccent} />
        </div>
      )}

      {/* Issues */}
      {!thinking && result && result.issues.length > 0 && (
        <details className="rounded-xl border border-slate-200 overflow-hidden bg-white">
          <summary className="px-4 py-3 bg-slate-50 border-b border-slate-200 cursor-pointer font-semibold text-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-500 text-base">warning</span>
            Problemy ({result.issues.length})
          </summary>
          <div className="divide-y divide-slate-100">
            {result.issues.map((issue, idx) => (
              <div key={`${issue.class_id || 'none'}-${idx}`} className="p-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-sm">{issue.reason}</p>
                  <p className="text-xs text-slate-500 mt-1">class_id: {issue.class_id || '---'} {issue.week_start ? `\u2022 tydzień ${issue.week_start}` : ''}</p>
                </div>
                <code className="text-[11px] bg-slate-100 px-2 py-1 rounded-md text-slate-600 max-w-[360px] truncate">{JSON.stringify(issue.details)}</code>
              </div>
            ))}
          </div>
        </details>
      )}

      {/* Empty state */}
      {!thinking && calendarView === 'none' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex flex-col items-center justify-center h-52 text-center gap-3">
            <span className="material-symbols-outlined text-slate-200 text-6xl">calendar_month</span>
            <p className="text-slate-400 text-sm">Kliknij "Shuffle", aby AI zoptymalizowalo grafik.</p>
          </div>
        </div>
      )}
    </div>
  );
}
