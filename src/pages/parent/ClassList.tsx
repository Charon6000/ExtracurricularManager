// Parent class list
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

const DAY_NAMES = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

interface ClassWithAttendance {
  id: string;
  name: string;
  time: string;
  end_time?: string;
  day_of_week: number;
  location?: string;
  volunteer_name: string;
  attendance_percentage: number;
}

export default function ParentClassList() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [classes, setClasses] = useState<ClassWithAttendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    async function fetchClasses() {
      setLoading(true);
      setError(null);
      try {
        // Get parent's children
        const { data: children, error: childrenError } = await supabase
          .from('students')
          .select('id')
          .eq('parent_id', user!.id);

        if (childrenError) throw childrenError;
        const childIds = (children || []).map(c => c.id);

        if (childIds.length === 0) {
          setClasses([]);
          return;
        }

        // Get enrollments for these children
        const { data: enrollments, error: enrollmentsError } = await supabase
          .from('class_enrollments')
          .select('class_id, student_id')
          .in('student_id', childIds);

        if (enrollmentsError) throw enrollmentsError;
        const classIds = [...new Set((enrollments || []).map(e => e.class_id))];

        if (classIds.length === 0) {
          setClasses([]);
          return;
        }

        // Get class details
        const { data: classData, error: classError } = await supabase
          .from('classes')
          .select('id, name, time, end_time, day_of_week, location, volunteer_id')
          .in('id', classIds);

        if (classError) throw classError;

        // Get volunteer info separately
        const volunteerIds = [...new Set((classData || []).map(cls => cls.volunteer_id).filter(id => id))];
        const { data: volunteers, error: volunteersError } = volunteerIds.length > 0 ? await supabase
          .from('profiles')
          .select('id, first_name, last_name')
          .in('id', volunteerIds) : { data: [], error: null };

        if (volunteersError) throw volunteersError;
        const volunteerMap = (volunteers || []).reduce((acc, v) => {
          acc[v.id] = `${v.first_name} ${v.last_name}`;
          return acc;
        }, {} as Record<string, string>);

        // Calculate attendance for each class
        const classesWithAttendance: ClassWithAttendance[] = await Promise.all(
          (classData || []).map(async (cls) => {
            // Get attendance records for this class and parent's children
            const { data: attendanceData, error: attendanceError } = await supabase
              .from('attendance')
              .select('status')
              .eq('class_id', cls.id)
              .in('student_id', childIds);

            if (attendanceError) {
              console.error('Error fetching attendance:', attendanceError);
              return {
                id: cls.id,
                name: cls.name,
                time: cls.time || '',
                end_time: cls.end_time,
                day_of_week: cls.day_of_week || 0,
                location: cls.location,
                volunteer_name: cls.volunteer_id ? volunteerMap[cls.volunteer_id] || '—' : '—',
                attendance_percentage: 0,
              };
            }

            const records = attendanceData || [];
            const present = records.filter(r => r.status === 'present').length;
            const total = records.length;
            const attendance_percentage = total > 0 ? Math.round((present / total) * 100) : 0;

            return {
              id: cls.id,
              name: cls.name,
              time: cls.time || '',
              end_time: cls.end_time,
              day_of_week: cls.day_of_week || 0,
              location: cls.location,
              volunteer_name: cls.volunteer_id ? volunteerMap[cls.volunteer_id] || '—' : '—',
              attendance_percentage,
            };
          })
        );

        setClasses(classesWithAttendance);
      } catch (e: any) {
        setClasses([]);
        setError(e?.message || 'Nie udało się załadować listy zajęć.');
      } finally {
        setLoading(false);
      }
    }

    fetchClasses();
  }, [user?.id]);

  if (loading) {
    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8">
        <div className="text-center text-slate-400 py-12">Ładowanie...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8">
        <div className="text-center text-red-500 py-12">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8">
      <h1 className="text-3xl font-black mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">auto_stories</span>
        Lista zapisanych zajęć
      </h1>
      {classes.length === 0 ? (
        <div className="text-center text-slate-400 py-12">Brak zapisanych zajęć</div>
      ) : (
        <div className="flex flex-col gap-4">
          {classes.map(c => {
            const timeStr = c.time ? `${c.time.slice(0, 5)}${c.end_time ? ' – ' + c.end_time.slice(0, 5) : ''}` : '—';
            const dayStr = c.day_of_week !== null ? DAY_NAMES[c.day_of_week] : '—';
            return (
              <div
                key={c.id}
                onClick={() => navigate(`/parent/classes/${c.id}`)}
                className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-xl group-hover:text-[#102213]">{c.name}</h3>
                  <span className="px-3 py-1 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">Zapisany</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">person</span>{c.volunteer_name}</div>
                  <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">schedule</span>{timeStr}</div>
                  <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">calendar_today</span>{dayStr}</div>
                  <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">location_on</span>{c.location || '—'}</div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400 font-medium">Frekwencja dziecka</span>
                    <span className={`font-bold ${c.attendance_percentage >= 85 ? 'text-green-600' : 'text-amber-600'}`}>{c.attendance_percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#13ec37] h-full rounded-full" style={{ width: `${c.attendance_percentage}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
