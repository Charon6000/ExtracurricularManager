import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface EnrolledStudent {
  student_id: string;
  student: { id: string; first_name: string; last_name: string };
}

interface SessionClass {
  id: string;
  name: string;
  time: string | null;
  day_of_week: number | null;
}

const DAY_NAMES = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

export default function AdminAttendance() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionIdParam = searchParams.get('session');
  const { user } = useAuth();
  const [students, setStudents] = useState<(EnrolledStudent & { present: boolean | null })[]>([]);
  const [sessionClass, setSessionClass] = useState<SessionClass | null>(null);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        let targetSessionId = sessionIdParam;

        if (!targetSessionId) {
          const { data: latestSession, error: latestSessionError } = await supabase
            .from('class_sessions')
            .select('id')
            .order('date', { ascending: false })
            .order('time', { ascending: false })
            .limit(1)
            .maybeSingle();

          if (latestSessionError) throw latestSessionError;
          targetSessionId = latestSession?.id ?? null;
        }

        if (!targetSessionId) {
          setActiveSessionId(null);
          setSessionClass(null);
          setStudents([]);
          setError('Brak sesji do sprawdzenia obecności.');
          return;
        }

        setActiveSessionId(targetSessionId);

        const { data: session, error: sessionError } = await supabase
          .from('class_sessions')
          .select('id, class_id, classes(id, name, time, day_of_week)')
          .eq('id', targetSessionId)
          .single();

        if (sessionError) throw sessionError;

        const cls = (session as any)?.classes as SessionClass | null;
        const classId = (session as any)?.class_id as string | null;
        setSessionClass(cls);

        if (!classId) {
          setStudents([]);
          return;
        }

        const [{ data: enrollments, error: enrollmentsError }, { data: existingAtt, error: existingAttError }] = await Promise.all([
          supabase
            .from('class_enrollments')
            .select('student_id, student:students!class_enrollments_student_id_fkey(id, first_name, last_name)')
            .eq('class_id', classId),
          supabase
            .from('attendance')
            .select('student_id, status')
            .eq('session_id', targetSessionId),
        ]);

        if (enrollmentsError) throw enrollmentsError;
        if (existingAttError) throw existingAttError;

        const attMap = new Map((existingAtt || []).map(a => [a.student_id, a.status]));

        setStudents(
          ((enrollments as unknown as EnrolledStudent[]) || []).map(e => ({
            ...e,
            present: attMap.has(e.student_id) ? attMap.get(e.student_id) === 'present' : null,
          }))
        );
      } catch (e: any) {
        setError(e?.message || 'Nie udało się załadować obecności.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [sessionIdParam]);

  const togglePresence = async (studentId: string, value: boolean) => {
    if (!activeSessionId || !user) return;

    const current = students.find(s => s.student_id === studentId)?.present ?? null;
    const nextValue = current === value ? null : value;

    setStudents(prev => prev.map(s => s.student_id === studentId ? { ...s, present: nextValue } : s));

    const rowFilter = supabase
      .from('attendance')
      .delete()
      .eq('session_id', activeSessionId)
      .eq('student_id', studentId);

    if (nextValue === null) {
      const { error: deleteError } = await rowFilter;
      if (deleteError) {
        setError(deleteError.message || 'Nie udało się zapisać obecności.');
        setStudents(prev => prev.map(s => s.student_id === studentId ? { ...s, present: current } : s));
      }
      return;
    }

    const { error: upsertError } = await supabase
      .from('attendance')
      .upsert([
        {
          session_id: activeSessionId,
          student_id: studentId,
          status: nextValue ? 'present' : 'absent',
          confirmed_by: user.id,
        },
      ], { onConflict: 'session_id,student_id', ignoreDuplicates: false });

    if (upsertError) {
      setError(upsertError.message || 'Nie udało się zapisać obecności.');
      setStudents(prev => prev.map(s => s.student_id === studentId ? { ...s, present: current } : s));
      return;
    }

    if (error) {
      setError(null);
    }
  };

  const presentCount = students.filter(s => s.present === true).length;
  const absentCount = students.filter(s => s.present === false).length;
  const unknownCount = students.filter(s => s.present === null).length;

  if (loading) return <div className="text-center text-slate-400 py-8">Ładowanie...</div>;
  if (error) return <div className="text-center text-red-500 py-8">{error}</div>;

  const classLabel = sessionClass
    ? `${sessionClass.name} • ${sessionClass.day_of_week != null ? DAY_NAMES[sessionClass.day_of_week] : ''} ${sessionClass.time ? sessionClass.time.slice(0, 5) : ''}`
    : '';

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black">Panel obecności</h1>
          <p className="text-slate-500">{classLabel}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Obecni', value: presentCount, icon: 'check_circle', color: 'text-green-600 bg-green-50' },
          { label: 'Nieobecni', value: absentCount, icon: 'cancel', color: 'text-red-600 bg-red-50' },
          { label: 'Niepotwierdzeni', value: unknownCount, icon: 'help', color: 'text-amber-600 bg-amber-50' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col items-center gap-2 text-center">
            <div className={`size-12 rounded-full flex items-center justify-center ${s.color}`}>
              <span className="material-symbols-outlined text-xl">{s.icon}</span>
            </div>
            <p className="text-2xl font-black">{s.value}</p>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Student list */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="font-bold text-lg">Lista uczniów</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {students.map(s => {
            const name = `${s.student.first_name} ${s.student.last_name}`;
            const avatar = `${s.student.first_name[0]}${s.student.last_name[0]}`;
            return (
              <div key={s.student_id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-sm text-[#102213]">{avatar}</div>
                  <p className="font-semibold">{name}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => void togglePresence(s.student_id, true)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${s.present === true ? 'bg-[#13ec37] text-[#102213]' : 'bg-slate-100 text-slate-500 hover:bg-green-100 hover:text-green-700'}`}>
                    <span className="material-symbols-outlined text-lg">check</span>
                  </button>
                  <button onClick={() => void togglePresence(s.student_id, false)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${s.present === false ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-red-100 hover:text-red-600'}`}>
                    <span className="material-symbols-outlined text-lg">close</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
