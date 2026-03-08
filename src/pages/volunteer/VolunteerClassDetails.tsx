import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

interface ClassDetail {
  id: string;
  name: string;
  category: string | null;
  time: string;
  location: string;
  students: { name: string; initials: string }[];
}

export default function VolunteerClassDetails() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [classData, setClassData] = useState<ClassDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Brak identyfikatora zajęć.');
      return;
    }

    const fetchClass = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: classError } = await supabase
          .from('classes')
          .select('id, name, category, time, end_time, location, class_enrollments(students(first_name, last_name))')
          .eq('id', id)
          .single();

        if (classError) throw classError;
        if (!data) {
          setClassData(null);
          setError('Nie znaleziono zajęć.');
          return;
        }

        const timeStr = data.time ? data.time.slice(0, 5) : '';
        const endTimeStr = data.end_time ? data.end_time.slice(0, 5) : '';

        const enrolledStudents = (data.class_enrollments as any[])
          ?.filter(e => e.students)
          .map(e => ({
            name: `${e.students.first_name} ${e.students.last_name}`,
            initials: `${e.students.first_name[0]}${e.students.last_name[0]}`,
          })) || [];

        setClassData({
          id: data.id,
          name: data.name,
          category: data.category,
          time: endTimeStr ? `${timeStr} – ${endTimeStr}` : timeStr,
          location: data.location || 'Brak sali',
          students: enrolledStudents,
        });
      } catch (e: any) {
        setClassData(null);
        setError(e?.message || 'Nie udało się załadować zajęć.');
      } finally {
        setLoading(false);
      }
    };

    fetchClass();
  }, [id]);

  if (loading) {
    return (
      <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-lg mx-auto">
        <p className="text-slate-400">Ładowanie...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-lg mx-auto">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }
  if (!classData) {
    return (
      <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-lg mx-auto">
        <p className="text-slate-400">Nie znaleziono zajęć.</p>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 max-w-lg mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Szczegóły zajęć</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="aspect-video bg-slate-200 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60" />
          <div className="absolute bottom-4 left-4">
            <span className="bg-[#13ec37] text-[#102213] text-xs font-bold px-3 py-1 rounded-full">{classData.category || classData.name}</span>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-4">
          <h2 className="text-xl font-black">{classData.name}</h2>
          {classData.students.map((s, i) => (
            <div key={i} className="flex items-center gap-3 py-3 border-y border-slate-100">
              <div className="size-10 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-sm text-[#102213]">
                {s.initials}
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold">Uczeń</p>
                <p className="font-semibold">{s.name}</p>
              </div>
            </div>
          ))}
          {classData.students.length === 0 && (
            <div className="flex items-center gap-3 py-3 border-y border-slate-100">
              <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-400">person</span>
              </div>
              <p className="text-sm text-slate-400">Brak zapisanych uczniów</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><p className="text-slate-400 text-xs">Godzina</p><p className="font-semibold">{classData.time}</p></div>
            <div><p className="text-slate-400 text-xs">Sala</p><p className="font-semibold">{classData.location}</p></div>
          </div>
          <button onClick={() => navigate('/volunteer/attendance')} className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">how_to_reg</span>
            Sprawdź obecność
          </button>
        </div>
      </div>
    </div>
  );
}
