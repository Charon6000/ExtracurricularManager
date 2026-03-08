import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

interface VolunteerOption {
  id: string;
  first_name: string;
  last_name: string;
}

export default function AdminCreateClass() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    volunteerId: '',
    date: '',
    timeStart: '',
    timeEnd: '',
    room: '',
    maxStudents: '',
    description: '',
    category: 'education',
  });

  const [volunteers, setVolunteers] = useState<VolunteerOption[]>([]);
  const [loadingVolunteers, setLoadingVolunteers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof form, val: string) => setForm(p => ({ ...p, [key]: val }));

  useEffect(() => {
    const loadVolunteers = async () => {
      setLoadingVolunteers(true);
      const { data, error: loadError } = await supabase
        .from('profiles')
        .select('id, first_name, last_name')
        .eq('role', 'volunteer')
        .order('last_name', { ascending: true });

      if (loadError) {
        setError(loadError.message || 'Nie udało się pobrać wolontariuszy.');
        setVolunteers([]);
      } else {
        setVolunteers((data || []) as VolunteerOption[]);
      }

      setLoadingVolunteers(false);
    };

    void loadVolunteers();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError('Podaj nazwę zajęć.');
      return;
    }

    if (!form.timeStart || !form.timeEnd) {
      setError('Podaj godzinę rozpoczęcia i zakończenia.');
      return;
    }

    setSubmitting(true);

    if (!form.date) {
      setError('Wybierz datę zajęć.');
      return;
    }

    const selectedDate = form.date;
    const derivedDayOfWeek = new Date(selectedDate).getDay();

    const payload = {
      name: form.name.trim(),
      category: form.category,
      day_of_week: derivedDayOfWeek,
      date: selectedDate,
      time: form.timeStart,
      end_time: form.timeEnd,
      location: form.room.trim() || null,
      volunteer_id: form.volunteerId || null,
      status: 'active',
    };

    const { data: insertedClass, error: insertError } = await supabase
      .from('classes')
      .insert(payload)
      .select('id')
      .single();

    if (insertError) {
      setError(insertError.message || 'Nie udało się utworzyć zajęć.');
      setSubmitting(false);
      return;
    }

    if (selectedDate && insertedClass?.id) {
      const { error: sessionError } = await supabase.from('class_sessions').insert({
        class_id: insertedClass.id,
        date: selectedDate,
        time: form.timeStart,
      });
      if (sessionError) {
        setError(sessionError.message || 'Zajęcia utworzone, ale nie udało się utworzyć sesji w grafiku.');
        setSubmitting(false);
        return;
      }
    }

    navigate('/admin/classes');
  };

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black">Tworzenie zajęć</h1>
          <p className="text-slate-500">Skonfiguruj nowe zajęcia dla wychowanków.</p>
        </div>
      </div>

      <form onSubmit={e => void handleSubmit(e)} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Nazwa zajęć</label>
          <input
            type="text"
            value={form.name}
            onChange={e => update('name', e.target.value)}
            placeholder="np. Warsztaty Matematyczne"
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Kategoria</label>
          <div className="flex flex-wrap gap-2">
            {[
              { val: 'education', label: '📚 Edukacja' },
              { val: 'arts', label: '🎨 Sztuka' },
              { val: 'sports', label: '⚽ Sport' },
              { val: 'therapy', label: '💚 Terapia' },
              { val: 'events', label: '🎉 Wydarzenie' },
            ].map(c => (
              <button
                key={c.val}
                type="button"
                onClick={() => update('category', c.val)}
                className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${form.category === c.val ? 'bg-[#13ec37] text-[#102213] font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Data (kalendarz)</label>
            <input
              type="date"
              value={form.date}
              onChange={e => update('date', e.target.value)}
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Godzina start</label>
            <input
              type="time"
              value={form.timeStart}
              onChange={e => update('timeStart', e.target.value)}
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Godzina koniec</label>
            <input
              type="time"
              value={form.timeEnd}
              onChange={e => update('timeEnd', e.target.value)}
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Sala / Miejsce</label>
            <input
              type="text"
              value={form.room}
              onChange={e => update('room', e.target.value)}
              placeholder="Sala 204"
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Maks. uczniów (opcjonalnie)</label>
            <input
              type="number"
              value={form.maxStudents}
              onChange={e => update('maxStudents', e.target.value)}
              placeholder="15"
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Przypisz wolontariusza</label>
          <select
            value={form.volunteerId}
            onChange={e => update('volunteerId', e.target.value)}
            disabled={loadingVolunteers}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none bg-white disabled:opacity-60"
          >
            <option value="">-- Bez przypisania --</option>
            {volunteers.map(v => (
              <option key={v.id} value={v.id}>{v.first_name} {v.last_name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Opis (opcjonalnie)</label>
          <textarea
            value={form.description}
            onChange={e => update('description', e.target.value)}
            placeholder="Krótki opis zajęć..."
            rows={3}
            className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none"
          />
        </div>

        {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>}

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate(-1)} className="flex-1 py-3 rounded-xl border-2 border-slate-200 font-bold text-slate-600 hover:border-slate-300 transition-all">
            Anuluj
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 py-3 rounded-xl bg-[#13ec37] text-[#102213] font-bold hover:brightness-105 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#13ec37]/20 disabled:opacity-60"
          >
            <span className="material-symbols-outlined">add_circle</span>
            {submitting ? 'Tworzenie...' : 'Utwórz zajęcia'}
          </button>
        </div>
      </form>
    </div>
  );
}
