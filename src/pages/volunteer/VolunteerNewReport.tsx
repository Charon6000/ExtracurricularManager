import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface ClassOption {
  id: string;
  name: string;
  time: string;
}

export default function VolunteerNewReport() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [classes, setClasses] = useState<ClassOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    classId: '',
    date: new Date().toISOString().slice(0, 10),
    summary: '',
  });

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    const fetchClasses = async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('classes')
          .select('id, name, time, end_time')
          .eq('volunteer_id', user.id)
          .order('time', { ascending: true });

        if (err) throw err;
        const rows = (data || []) as any[];
        setClasses(rows.map(c => {
          const timeStr = c.time ? String(c.time).slice(0, 5) : '';
          const endStr = c.end_time ? String(c.end_time).slice(0, 5) : '';
          const time = endStr ? `${timeStr} – ${endStr}` : timeStr;
          return { id: c.id, name: c.name || 'Zajęcia', time };
        }));
        if (rows.length > 0) {
          setForm(prev => (prev.classId ? prev : { ...prev, classId: rows[0].id }));
        }
      } catch {
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, [user?.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.classId || !form.summary.trim()) {
      setError('Wybierz zajęcia i wpisz podsumowanie.');
      return;
    }
    if (!user?.id) return;
    setSubmitting(true);
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      const volunteerId = authUser?.id ?? user.id;
      if (!volunteerId) {
        setError('Nie jesteś zalogowany. Odśwież stronę i spróbuj ponownie.');
        setSubmitting(false);
        return;
      }
      const { error: insertError } = await supabase
        .from('class_reports')
        .insert({
          volunteer_id: volunteerId,
          class_id: form.classId,
          date: form.date,
          summary: form.summary.trim(),
        });

      if (insertError) throw insertError;
      navigate('/volunteer/reports', { state: { reportSuccess: true } });
    } catch (e: unknown) {
      const msg = (e as { message?: string })?.message || 'Nie udało się zapisać raportu.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <p className="text-slate-400">Ładowanie zajęć...</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-5 py-6 sm:py-8 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-black">Nowy raport</h1>
          <p className="text-sm text-slate-500">Podsumuj dzisiejsze zajęcia</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Zajęcia</label>
          <select
            value={form.classId}
            onChange={e => setForm(f => ({ ...f, classId: e.target.value }))}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none bg-white"
            required
          >
            <option value="">-- Wybierz zajęcia --</option>
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.time})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Data</label>
          <input
            type="date"
            value={form.date}
            onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Podsumowanie zajęć</label>
          <textarea
            rows={5}
            value={form.summary}
            onChange={e => setForm(f => ({ ...f, summary: e.target.value }))}
            placeholder="Opisz przebieg zajęć, postępy uczniów, uwagi..."
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none"
            required
          />
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 py-3 rounded-xl border-2 border-slate-200 font-bold text-slate-600 hover:border-slate-300 transition-all"
          >
            Anuluj
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 py-3 rounded-xl bg-[#13ec37] text-[#102213] font-bold hover:brightness-105 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#13ec37]/20 disabled:opacity-60"
          >
            <span className="material-symbols-outlined">send</span>
            {submitting ? 'Zapisywanie...' : 'Zapisz raport'}
          </button>
        </div>
      </form>

      {classes.length === 0 && (
        <p className="text-slate-500 text-sm text-center">
          Nie masz przypisanych zajęć. Raporty można tworzyć tylko dla swoich zajęć.
        </p>
      )}
    </div>
  );
}
