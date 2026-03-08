import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { getInitials } from '../../utils/getInitials';

interface StudentRow {
  id: string;
  first_name: string;
  last_name: string;
  grade: string | null;
  parent: { first_name: string; last_name: string } | null;
  volunteer: { first_name: string; last_name: string } | null;
}

interface StudentRowRaw {
  id: string;
  first_name: string;
  last_name: string;
  grade: string | null;
  parent: { first_name: string; last_name: string }[] | null;
  volunteer: { first_name: string; last_name: string }[] | null;
}

const AVATAR_COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-pink-100 text-pink-700',
  'bg-purple-100 text-purple-700',
  'bg-green-100 text-green-700',
  'bg-orange-100 text-orange-700',
];

export default function AdminStudents() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [attendanceByStudent, setAttendanceByStudent] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      const [studentsRes, attendanceRes] = await Promise.all([
        supabase
          .from('students')
          .select('id, first_name, last_name, grade, parent:profiles!students_parent_id_fkey(first_name, last_name), volunteer:profiles!students_volunteer_id_fkey(first_name, last_name)')
          .order('last_name', { ascending: true }),
        supabase
          .from('attendance')
          .select('student_id, status'),
      ]);

      if (studentsRes.error) {
        setStudents([]);
        setError(studentsRes.error.message || 'Nie udało się pobrać listy uczniów.');
        setLoading(false);
        return;
      }

      if (attendanceRes.error) {
        setError(attendanceRes.error.message || 'Nie udało się pobrać frekwencji.');
      }

      const attendanceMap: Record<string, { total: number; present: number }> = {};
      (attendanceRes.data || []).forEach((row: { student_id: string; status: string }) => {
        if (!attendanceMap[row.student_id]) {
          attendanceMap[row.student_id] = { total: 0, present: 0 };
        }
        attendanceMap[row.student_id].total += 1;
        if (row.status === 'present') {
          attendanceMap[row.student_id].present += 1;
        }
      });

      const pctMap: Record<string, number> = {};
      Object.entries(attendanceMap).forEach(([studentId, stats]) => {
        pctMap[studentId] = stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0;
      });

      const normalized = ((studentsRes.data || []) as StudentRowRaw[]).map(s => ({
        id: s.id,
        first_name: s.first_name,
        last_name: s.last_name,
        grade: s.grade,
        parent: s.parent?.[0] || null,
        volunteer: s.volunteer?.[0] || null,
      }));

      setAttendanceByStudent(pctMap);
      setStudents(normalized);
      setLoading(false);
    };

    void load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return students;

    return students.filter(s => {
      const name = `${s.first_name} ${s.last_name}`.toLowerCase();
      const grade = (s.grade || '').toLowerCase();
      const parent = s.parent ? `${s.parent.first_name} ${s.parent.last_name}`.toLowerCase() : '';
      const volunteer = s.volunteer ? `${s.volunteer.first_name} ${s.volunteer.last_name}`.toLowerCase() : '';
      return name.includes(q) || grade.includes(q) || parent.includes(q) || volunteer.includes(q);
    });
  }, [search, students]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Lista uczniów</h1>
          <p className="text-slate-500 mt-1">Przeglądaj i zarządzaj wychowankami placówki.</p>
        </div>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

      <div className="relative max-w-xl">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Szukaj ucznia..."
          className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
        />
      </div>

      {loading && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-400">Ładowanie...</div>}

      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((s, index) => {
            const name = `${s.first_name} ${s.last_name}`;
            const parentName = s.parent ? `${s.parent.first_name} ${s.parent.last_name}` : '—';
            const volunteerName = s.volunteer ? `${s.volunteer.first_name} ${s.volunteer.last_name}` : '—';
            const attendance = attendanceByStudent[s.id] ?? 0;
            return (
              <div
                key={s.id}
                onClick={() => navigate(`/admin/students/${s.id}`)}
                className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md hover:shadow-[#13ec37]/10 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`size-12 rounded-full flex items-center justify-center font-bold text-lg ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`}>
                      {getInitials(name)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 group-hover:text-[#102213]">{name}</p>
                      <p className="text-sm text-slate-500">{s.grade || '—'}</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-300 group-hover:text-[#13ec37] transition-colors">arrow_forward_ios</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Rodzic:</span>
                    <span className="font-medium">{parentName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Wolontariusz:</span>
                    <span className="font-medium">{volunteerName}</span>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400 font-medium">Frekwencja</span>
                      <span className={`font-bold ${attendance >= 85 ? 'text-green-600' : attendance >= 70 ? 'text-amber-600' : 'text-red-600'}`}>{attendance}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${attendance >= 85 ? 'bg-[#13ec37]' : attendance >= 70 ? 'bg-amber-400' : 'bg-red-400'}`}
                        style={{ width: `${attendance}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-400">Brak wyników.</div>}
        </div>
      )}
    </div>
  );
}
