import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { AttendanceBar } from '../../components/AttendanceBar';

interface StudentDetail {
  id: string;
  initials: string;
  name: string;
  grade: string;
  parentName: string;
  parentPhone: string;
  attendance: number;
  classes: string;
}

export default function VolunteerStudentDetails() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<StudentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Brak identyfikatora ucznia.');
      return;
    }

    const fetchStudent = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: studentError } = await supabase
          .from('students')
          .select('id, first_name, last_name, grade, parent_id, class_enrollments(classes(name))')
          .eq('id', id)
          .single();

        if (studentError) throw studentError;
        if (!data) {
          setStudent(null);
          setError('Nie znaleziono ucznia.');
          return;
        }

        // Fetch parent info
        let parentName = '—';
        let parentPhone = '—';
        if (data.parent_id) {
          const { data: parent } = await supabase
            .from('profiles')
            .select('first_name, last_name, phone')
            .eq('id', data.parent_id)
            .single();
          if (parent) {
            parentName = `${parent.first_name} ${parent.last_name}`;
            parentPhone = parent.phone || '—';
          }
        }

        // Calculate attendance
        const { count: totalCount } = await supabase
          .from('attendance')
          .select('*', { count: 'exact', head: true })
          .eq('student_id', id);
        const { count: presentCount } = await supabase
          .from('attendance')
          .select('*', { count: 'exact', head: true })
          .eq('student_id', id)
          .eq('status', 'present');

        const attendancePct = totalCount && totalCount > 0
          ? Math.round(((presentCount ?? 0) / totalCount) * 100)
          : 0;

        // Enrolled classes
        const classNames = (data.class_enrollments as any[])
          ?.map(e => e.classes?.name)
          .filter(Boolean)
          .join(', ') || '—';

        setStudent({
          id: data.id,
          initials: `${data.first_name[0]}${data.last_name[0]}`,
          name: `${data.first_name} ${data.last_name}`,
          grade: data.grade || '',
          parentName,
          parentPhone,
          attendance: attendancePct,
          classes: classNames,
        });
      } catch (e: any) {
        setStudent(null);
        setError(e?.message || 'Nie udało się załadować danych ucznia.');
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  if (loading) {
    return (
      <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-2xl mx-auto">
        <p className="text-slate-400">Ładowanie...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-2xl mx-auto">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }
  if (!student) {
    return (
      <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-2xl mx-auto">
        <p className="text-slate-400">Nie znaleziono ucznia.</p>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-2xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Szczegóły ucznia</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="size-16 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-[#102213] text-xl">{student.initials}</div>
          <div>
            <h2 className="text-2xl font-black">{student.name}</h2>
            <p className="text-slate-500">{student.grade} • {student.classes}</p>
          </div>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-400 font-bold uppercase mb-2">Statystyki</p>
          <div className="flex items-center gap-4 flex-wrap">
            <div>
              <p className="text-2xl font-black text-[#102213]">{student.attendance}%</p>
              <p className="text-xs text-slate-500">frekwencja</p>
            </div>
            <div className="flex-1 min-w-[120px]">
              <AttendanceBar value={student.attendance} showLabel />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Rodzic', value: student.parentName },
            { label: 'Telefon', value: student.parentPhone },
            { label: 'Frekwencja', value: `${student.attendance}%` },
            { label: 'Zajęcia', value: student.classes },
          ].map(i => (
            <div key={i.label}>
              <p className="text-xs text-slate-400 font-bold uppercase">{i.label}</p>
              <p className="font-semibold mt-0.5">{i.value}</p>
            </div>
          ))}
        </div>
        <button onClick={() => navigate('/volunteer/attendance')} className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">how_to_reg</span>
          Sprawdź obecność
        </button>
      </div>
    </div>
  );
}
