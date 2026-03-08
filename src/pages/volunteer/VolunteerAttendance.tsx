import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface StudentRow {
  id: string;
  initials: string;
  name: string;
}

interface SessionInfo {
  id: string;
  className: string;
  date: string;
  time: string;
}

export default function VolunteerAttendance() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session');

  const [students, setStudents] = useState<StudentRow[]>([]);
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [attendance, setAttendance] = useState<Record<string, boolean | null>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
      // If a specific session is provided, load it; otherwise load the latest session for the volunteer's classes
      let targetSessionId = sessionId;

      if (!targetSessionId) {
        const { data: sessions } = await supabase
          .from('class_sessions')
          .select('id, class_id, date, time, classes!inner(name, volunteer_id)')
          .eq('classes.volunteer_id', user.id)
          .order('date', { ascending: false })
          .limit(1);

        if (sessions && sessions.length > 0) {
          targetSessionId = sessions[0].id;
        }
      }

      if (!targetSessionId) {
        setError('Brak zajec do sprawdzenia obecnosci.');
        return;
      }

      // Fetch session info
      const { data: sessionData } = await supabase
        .from('class_sessions')
        .select('id, date, time, classes(name)')
        .eq('id', targetSessionId)
        .single();

      if (sessionData) {
        setSession({
          id: sessionData.id,
          className: (sessionData.classes as any)?.name ?? '',
          date: sessionData.date,
          time: sessionData.time ? sessionData.time.slice(0, 5) : '',
        });
      }

      // Fetch enrolled students for that class session
      const { data: classSession } = await supabase
        .from('class_sessions')
        .select('class_id')
        .eq('id', targetSessionId)
        .single();

      if (classSession) {
        const { data: enrollments } = await supabase
          .from('class_enrollments')
          .select('students(id, first_name, last_name)')
          .eq('class_id', classSession.class_id);

        if (enrollments) {
          const studentList: StudentRow[] = enrollments
            .filter(e => (e.students as any))
            .map(e => {
              const s = e.students as any;
              return {
                id: s.id,
                initials: `${s.first_name[0]}${s.last_name[0]}`,
                name: `${s.first_name} ${s.last_name}`,
              };
            });
          setStudents(studentList);
          setAttendance(Object.fromEntries(studentList.map(s => [s.id, null])));
        }
      }

      // Load existing attendance records for this session
      const { data: existingAttendance } = await supabase
        .from('attendance')
        .select('student_id, status')
        .eq('session_id', targetSessionId);

      if (existingAttendance && existingAttendance.length > 0) {
        const map: Record<string, boolean | null> = {};
        existingAttendance.forEach(a => {
          map[a.student_id] = a.status === 'present';
        });
        setAttendance(prev => ({ ...prev, ...map }));
      }
      } catch (e: any) {
        setError(e?.message || 'Nie udalo sie zaladowac obecnosci.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [sessionId, user?.id]);

  const toggle = (id: string, value: boolean) =>
    setAttendance(prev => ({ ...prev, [id]: prev[id] === value ? null : value }));

  const handleSave = async () => {
    if (!session || !user) return;
    setSaving(true);

    const records = Object.entries(attendance)
      .filter(([, val]) => val !== null)
      .map(([studentId, present]) => ({
        session_id: session.id,
        student_id: studentId,
        status: present ? 'present' : 'absent',
        confirmed_by: user.id,
      }));

    if (records.length > 0) {
      await supabase
        .from('attendance')
        .upsert(records, { onConflict: 'session_id,student_id', ignoreDuplicates: false });
    }

    setSaving(false);
    setSaved(true);
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Sprawdzanie obecności</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <p className="font-bold">{loading ? 'Ladowanie...' : session?.className ?? 'Brak sesji'}</p>
          <p className="text-sm text-slate-500">{session ? `${session.time} • ${session.date}` : ''}</p>
        </div>
        <div className="divide-y divide-slate-100">
          {error && (
            <div className="p-4 text-sm text-red-600">{error}</div>
          )}
          {students.map(s => (
            <div key={s.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-sm text-[#102213]">{s.initials}</div>
                <p className="font-semibold">{s.name}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggle(s.id, true)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${attendance[s.id] === true ? 'bg-[#13ec37] text-[#102213]' : 'bg-slate-100 text-slate-500 hover:bg-green-100'}`}
                >
                  <span className="material-symbols-outlined text-lg">check</span>
                </button>
                <button
                  onClick={() => toggle(s.id, false)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${attendance[s.id] === false ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-red-100'}`}
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-5">
          <button
            onClick={handleSave}
            disabled={saving || saved}
            className="w-full bg-[#13ec37] text-[#102213] font-bold py-3 rounded-xl hover:brightness-105 transition-all disabled:opacity-60"
          >
            {saved ? 'Zapisano!' : saving ? 'Zapisywanie...' : 'Zapisz obecność'}
          </button>
        </div>
      </div>
    </div>
  );
}
