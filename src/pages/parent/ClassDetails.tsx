// Parent class details
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { triggerHappyConfetti } from '../../components/AttendanceAnimations';

const DAY_NAMES = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

export default function ParentClassDetails() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [cls, setCls] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [absenceShaking, setAbsenceShaking] = useState(false);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Brak identyfikatora zajęć.');
      return;
    }

    async function fetchClass() {
      setLoading(true);
      setError(null);
      try {
        const { data, error: classError } = await supabase
          .from('classes')
          .select('*, volunteer:profiles!classes_volunteer_id_fkey(first_name, last_name)')
          .eq('id', id)
          .single();

        if (classError) throw classError;
        setCls(data);
      } catch (e: any) {
        setCls(null);
        setError(e?.message || 'Nie udało się załadować zajęć.');
      } finally {
        setLoading(false);
      }
    }

    fetchClass();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
        <div className="text-center text-slate-400 py-12">Ładowanie...</div>
      </div>
    );
  }

  if (!cls) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
        <div className={`text-center py-12 ${error ? 'text-red-500' : 'text-slate-400'}`}>{error || 'Nie znaleziono zajęć'}</div>
      </div>
    );
  }

  const vol = cls.volunteer;
  const volunteerName = vol ? `${vol.first_name} ${vol.last_name}` : '—';
  const timeStr = cls.time ? `${cls.time.slice(0, 5)}${cls.end_time ? ' – ' + cls.end_time.slice(0, 5) : ''}` : '—';
  const dayStr = cls.day_of_week !== null ? DAY_NAMES[cls.day_of_week] : '—';

  const handleConfirmAttendance = () => {
    triggerHappyConfetti();
  };

  const handleReportAbsence = () => {
    setAbsenceShaking(true);
    setTimeout(() => {
      setAbsenceShaking(false);
      navigate('/parent/absence');
    }, 500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Szczegóły zajęć</h1>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="aspect-video bg-slate-200 relative">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoPvD784Avegfv2_EWksU9h8OMGFweV4EcSl6xmkGoSyezqGjmaTEbG40GYJx11_11GSw8EISFsi5vGyqgdiq2XsGfrVy7EVSTg3d6wOQ2KfaR-wqp516htZr5clcfhW33ZHCVEnUMhwAghp2vYfRYnLIeJBIa3vGKU7PAxpbJmF6BbfRB4TmyXA-x0jozlqbmlUamtAC33SeeHUTibgnO-OkUInzqUFjUF8Qr7Rv4UHZx5OYS-tzRwAb6ZBJzILTv-eJUtShyTa16" alt="" className="w-full h-full object-cover" />
          <div className="absolute bottom-4 left-4">
            <span className="bg-[#13ec37] text-[#102213] text-xs font-bold px-3 py-1 rounded-full uppercase">{cls.category || 'Zajęcia'}</span>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-5">
          <h2 className="text-2xl font-black">{cls.name}</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: 'schedule', label: 'Godziny', value: timeStr },
              { icon: 'calendar_today', label: 'Dzień', value: dayStr },
              { icon: 'location_on', label: 'Sala', value: cls.location || '—' },
              { icon: 'person', label: 'Wolontariusz', value: volunteerName },
            ].map(i => (
              <div key={i.label}>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-0.5">{i.label}</p>
                <p className="font-semibold flex items-center gap-1 text-sm">
                  <span className="material-symbols-outlined text-[#13ec37] text-base">{i.icon}</span>
                  {i.value}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={handleConfirmAttendance} className="flex-1 py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">check_circle</span>
              Potwierdź obecność
            </button>
            <button
              onClick={handleReportAbsence}
              className={`flex-1 py-3 bg-red-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-600 transition-colors ${absenceShaking ? 'animate-shake' : ''}`}
            >
              <span className="material-symbols-outlined">cancel</span>
              Zgłoś nieobecność
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
