import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { AttendanceBar } from '../../components/AttendanceBar';

interface StudentRow {
  id: string;
  initials: string;
  name: string;
  grade: string;
  subject: string;
  attendance: number;
}

export default function VolunteerStudents() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    const fetchStudents = async () => {
      setLoading(true);
      try {
        const { data: studentsData, error: studentsError } = await supabase
          .from('students')
          .select('id, first_name, last_name, grade, class_enrollments(classes(name))')
          .eq('volunteer_id', user.id)
          .order('last_name', { ascending: true });

        if (studentsError) throw studentsError;
        const list = (studentsData || []) as any[];
        const ids = list.map(s => s.id);
        const attendanceByStudent: Record<string, { total: number; present: number }> = {};
        ids.forEach(id => { attendanceByStudent[id] = { total: 0, present: 0 }; });

        if (ids.length > 0) {
          const { data: attData } = await supabase
            .from('attendance')
            .select('student_id, status')
            .in('student_id', ids);
          (attData || []).forEach((row: any) => {
            if (attendanceByStudent[row.student_id]) {
              attendanceByStudent[row.student_id].total += 1;
              if (row.status === 'present') attendanceByStudent[row.student_id].present += 1;
            }
          });
        }

        setStudents(list.map(s => {
          const firstClass = (s.class_enrollments as any[])?.[0]?.classes;
          const subj = firstClass?.name || '—';
          const att = attendanceByStudent[s.id];
          const pct = att && att.total > 0 ? Math.round((att.present / att.total) * 100) : 0;
          return {
            id: s.id,
            initials: `${(s.first_name || '')[0] || ''}${(s.last_name || '')[0] || ''}`.toUpperCase() || '?',
            name: `${s.first_name || ''} ${s.last_name || ''}`.trim(),
            grade: s.grade || '—',
            subject: subj,
            attendance: pct,
          };
        }));
      } catch {
        setStudents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, [user?.id]);
  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <h1 className="text-3xl font-black">Moi uczniowie</h1>
      {loading ? (
        <p className="text-slate-400">Ładowanie...</p>
      ) : students.length === 0 ? (
        <p className="text-slate-500">Brak przypisanych uczniów.</p>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {students.map(s => (
          <div key={s.id} onClick={() => navigate(`/volunteer/students/${s.id}`)}
            className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all group">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-12 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-[#102213] text-lg">{s.initials}</div>
              <div>
                <p className="font-bold group-hover:text-[#102213]">{s.name}</p>
                <p className="text-sm text-slate-500">{s.grade} • {s.subject}</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-medium">Frekwencja</span>
              </div>
              <AttendanceBar value={s.attendance} showLabel />
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
