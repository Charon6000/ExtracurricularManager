import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

type AbsenceRow = {
  student_id: string;
  date_from: string;
  date_to: string;
  reason: string | null;
};

type AttendanceRow = {
  student_id: string;
  status: 'present' | 'absent' | string;
  session?: {
    date?: string;
    class?: {
      name?: string;
    };
  };
};

type HistoryRow = {
  date: string;
  class: string;
  reason: string;
  justified: boolean;
};

export default function ParentAttendance() {
  const { user } = useAuth();
  const monthLabels = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paz', 'Lis', 'Gru'];

  const [totalPresent, setTotalPresent] = useState(0);
  const [totalAbsent, setTotalAbsent] = useState(0);
  const [monthlyData, setMonthlyData] = useState<number[]>(new Array(12).fill(0));
  const [absenceHistory, setAbsenceHistory] = useState<HistoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const parentId = user.id;

    const fetchAttendance = async () => {
      setLoading(true);
      setError(null);
      const startedAt = performance.now();

      try {
        const { data: children, error: childrenError } = await supabase
          .from('students')
          .select('id')
          .eq('parent_id', parentId);

        if (childrenError) throw childrenError;
        const childIds = (children || []).map((c: { id: string }) => c.id);
        console.log('[ParentAttendance] children:', childIds.length);

        if (childIds.length === 0) {
          if (!cancelled) {
            setTotalPresent(0);
            setTotalAbsent(0);
            setMonthlyData(new Array(12).fill(0));
            setAbsenceHistory([]);
          }
          return;
        }

        const { data: records, error: recordsError } = await supabase
          .from('attendance')
          .select('student_id, status, session:class_sessions(date, class:classes(name))')
          .in('student_id', childIds);

        if (recordsError) throw recordsError;
        const attendanceRows = (records || []) as AttendanceRow[];
        console.log('[ParentAttendance] attendance records:', attendanceRows.length);

        const { data: absenceReports, error: absencesError } = await supabase
          .from('absences')
          .select('student_id, date_from, date_to, reason')
          .in('student_id', childIds);

        if (absencesError) throw absencesError;
        const absenceRows = (absenceReports || []) as AbsenceRow[];
        console.log('[ParentAttendance] absence reports:', absenceRows.length);

        let present = 0;
        let absent = 0;
        const monthPresent = new Array(12).fill(0);
        const monthTotal = new Array(12).fill(0);
        const history: HistoryRow[] = [];

        for (const row of attendanceRows) {
          const sessionDate = row.session?.date;
          const month = sessionDate ? new Date(sessionDate).getMonth() : null;

          if (row.status === 'present') {
            present += 1;
            if (month !== null) monthPresent[month] += 1;
          } else {
            absent += 1;
            const report = absenceRows.find(
              (a) =>
                a.student_id === row.student_id &&
                !!sessionDate &&
                a.date_from <= sessionDate &&
                a.date_to >= sessionDate,
            );
            history.push({
              date: sessionDate || '-',
              class: row.session?.class?.name || '-',
              reason: report?.reason || '-',
              justified: !!report,
            });
          }

          if (month !== null) monthTotal[month] += 1;
        }

        if (!cancelled) {
          setTotalPresent(present);
          setTotalAbsent(absent);
          setMonthlyData(monthTotal.map((t, i) => (t > 0 ? Math.round((monthPresent[i] / t) * 100) : 0)));
          setAbsenceHistory(history);
          console.log('[ParentAttendance] done in ms:', Math.round(performance.now() - startedAt));
        }
      } catch (e: any) {
        console.error('[ParentAttendance] error:', e);
        if (!cancelled) setError(e?.message || 'Nie udalo sie zaladowac frekwencji.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchAttendance();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const total = totalPresent + totalAbsent;
  const overallPct = total > 0 ? Math.round((totalPresent / total) * 100) : 0;

  if (loading) {
    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
        <h1 className="text-3xl font-black flex items-center gap-2">
          <span className="material-symbols-outlined text-[#13ec37]">bar_chart</span>
          Frekwencja dziecka
        </h1>
        <div className="text-center text-slate-400 py-12">Ladowanie...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
        <h1 className="text-3xl font-black flex items-center gap-2">
          <span className="material-symbols-outlined text-[#13ec37]">bar_chart</span>
          Frekwencja dziecka
        </h1>
        <div className="text-center text-red-500 py-12">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <h1 className="text-3xl font-black flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">bar_chart</span>
        Frekwencja dziecka
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Ogolna frekwencja', value: `${overallPct}%`, icon: 'query_stats', color: 'text-[#13ec37]' },
          { label: 'Obecnosci', value: String(totalPresent), icon: 'check_circle', color: 'text-green-600' },
          { label: 'Nieobecnosci', value: String(totalAbsent), icon: 'cancel', color: 'text-red-500' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <span className={`material-symbols-outlined text-3xl ${stat.color}`}>{stat.icon}</span>
            <p className="text-2xl sm:text-3xl font-black mt-2">{stat.value}</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-bold text-lg mb-6">Frekwencja miesieczna (%)</h2>
        <div className="flex items-end gap-2 h-40">
          {monthlyData.map((value, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400">{value}%</span>
              <div
                className={`w-full rounded-t-lg transition-all ${value >= 85 ? 'bg-[#13ec37]' : value >= 70 ? 'bg-amber-400' : 'bg-red-400'}`}
                style={{ height: `${value || 1}%` }}
              />
              <span className="text-[10px] text-slate-400">{monthLabels[index]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="font-bold text-lg">Historia nieobecnosci</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {absenceHistory.length === 0 ? (
            <div className="px-5 py-8 text-center text-slate-400">Brak nieobecnosci</div>
          ) : (
            absenceHistory.map((item, idx) => (
              <div key={idx} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-semibold">{item.class}</p>
                  <p className="text-sm text-slate-400">{item.date} • {item.reason}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.justified ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                  {item.justified ? 'Usprawiedliwiona' : 'Nieusprawiedliwiona'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
