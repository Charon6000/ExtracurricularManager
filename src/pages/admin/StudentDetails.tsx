import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

interface StudentData {
  id: string;
  first_name: string;
  last_name: string;
  grade: string | null;
  parent: { first_name: string; last_name: string; email: string; phone: string | null } | null;
  volunteer: { first_name: string; last_name: string } | null;
  class_enrollments: { classes: { name: string; time: string | null; location: string | null } }[];
}

export default function AdminStudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState<StudentData | null>(null);
  const [attendanceRecords, setAttendanceRecords] = useState<{ status: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Brak identyfikatora ucznia.');
      return;
    }
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: studentError } = await supabase
          .from('students')
          .select('*, parent:profiles!students_parent_id_fkey(first_name, last_name, email, phone), volunteer:profiles!students_volunteer_id_fkey(first_name, last_name), class_enrollments(classes(name, time, location))')
          .eq('id', id)
          .single();

        if (studentError) throw studentError;
        setStudent(data as StudentData | null);

        const { data: attData, error: attendanceError } = await supabase
          .from('attendance')
          .select('status')
          .eq('student_id', id);

        if (attendanceError) throw attendanceError;
        setAttendanceRecords(attData || []);
      } catch (e: any) {
        setStudent(null);
        setAttendanceRecords([]);
        setError(e?.message || 'Nie udało się załadować danych ucznia.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="text-center text-slate-400 py-8">Ładowanie...</div>;
  if (error) return <div className="text-center text-red-500 py-8">{error}</div>;
  if (!student) return <div className="text-center text-slate-400 py-8">Nie znaleziono ucznia.</div>;

  const name = `${student.first_name} ${student.last_name}`;
  const parentName = student.parent ? `${student.parent.first_name} ${student.parent.last_name}` : '—';
  const parentPhone = student.parent?.phone || '—';
  const volunteerName = student.volunteer ? `${student.volunteer.first_name} ${student.volunteer.last_name}` : '—';
  const classes = student.class_enrollments.map(e => e.classes.name);
  const totalAtt = attendanceRecords.length;
  const presentAtt = attendanceRecords.filter(a => a.status === 'present').length;
  const attendancePct = totalAtt > 0 ? Math.round((presentAtt / totalAtt) * 100) : 0;

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-3xl font-black">Szczegóły ucznia</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center text-center gap-3">
          <div className="size-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-2xl">
            {student.first_name[0]}{student.last_name[0]}
          </div>
          <div>
            <h2 className="text-xl font-black">{name}</h2>
            <p className="text-slate-500">{student.grade || ''}</p>
          </div>
          <span className="px-3 py-1 bg-[#13ec37]/10 text-[#102213] text-xs font-bold rounded-full">Aktywny</span>
        </div>

        {/* Info */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
          <h3 className="font-bold text-lg">Informacje</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Rodzic/Opiekun', value: parentName },
              { label: 'Telefon', value: parentPhone },
              { label: 'Wolontariusz', value: volunteerName },
              { label: 'Frekwencja', value: `${attendancePct}%` },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{item.label}</p>
                <p className="font-semibold mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Zajęcia</p>
            <div className="flex flex-wrap gap-2">
              {classes.map((c: string) => (
                <span key={c} className="px-3 py-1 bg-[#13ec37]/10 text-[#102213] text-sm font-bold rounded-full">{c}</span>
              ))}
            </div>
          </div>
          {student.parent?.email && (
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Email rodzica</p>
              <p className="text-sm text-slate-700">{student.parent.email}</p>
            </div>
          )}
        </div>
      </div>

      {/* Attendance chart placeholder */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-[#13ec37]">bar_chart</span>
          Historia frekwencji
        </h3>
        <div className="flex items-end gap-2 h-32">
          {[85, 92, 78, 95, 88, 92, 87, 90, 84, 92, 95, 87].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full bg-[#13ec37] rounded-t-md transition-all" style={{ height: `${v}%` }} />
              <span className="text-[10px] text-slate-400">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
