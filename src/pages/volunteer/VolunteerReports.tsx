import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface ReportRow {
  id: string;
  date: string;
  class_name: string;
  class_time: string;
  summary: string;
  created_at: string;
}

const MONTHS = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paz', 'Lis', 'Gru'];

function formatDate(iso: string) {
  const d = new Date(iso);
  const day = d.getDate();
  const month = MONTHS[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

export default function VolunteerReports() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [reports, setReports] = useState<ReportRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    const fetchReports = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('class_reports')
          .select('id, date, summary, created_at, classes(name, time, end_time)')
          .eq('volunteer_id', user.id)
          .order('date', { ascending: false })
          .order('created_at', { ascending: false });

        if (error) throw error;
        const rows = (data || []) as any[];
        setReports(rows.map(r => {
          const cls = r.classes || {};
          const t = cls.time ? String(cls.time).slice(0, 5) : '';
          const e = cls.end_time ? String(cls.end_time).slice(0, 5) : '';
          const timeStr = e ? `${t} – ${e}` : t;
          return {
            id: r.id,
            date: r.date,
            class_name: cls.name || 'Zajęcia',
            class_time: timeStr,
            summary: r.summary || '',
            created_at: r.created_at,
          };
        }));
      } catch {
        setReports([]);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [user?.id]);

  return (
    <div className="w-full max-w-[900px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-black">Moje raporty</h1>
        <button
          onClick={() => navigate('/volunteer/reports/new')}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl shadow-lg shadow-[#13ec37]/20 hover:opacity-90 transition-all"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Nowy raport
        </button>
      </div>

      {loading ? (
        <p className="text-slate-400">Ładowanie raportów...</p>
      ) : reports.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center gap-4 text-center">
          <span className="material-symbols-outlined text-slate-200 text-5xl">description</span>
          <p className="text-slate-500 font-medium">Brak raportów</p>
          <p className="text-slate-400 text-sm">Dodaj raport, aby podsumować przeprowadzone zajęcia.</p>
          <button
            onClick={() => navigate('/volunteer/reports/new')}
            className="px-6 py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl"
          >
            Utwórz pierwszy raport
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {reports.map(r => (
            <div
              key={r.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#13ec37]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center size-10 rounded-xl bg-[#13ec37]/10 text-[#102213]">
                    <span className="material-symbols-outlined">description</span>
                  </span>
                  <div>
                    <p className="font-bold text-[#102213]">{r.class_name}</p>
                    <p className="text-sm text-slate-500">
                      {formatDate(r.date)}
                      {r.class_time && ` • ${r.class_time}`}
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">{r.summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
