import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { triggerHappyConfetti } from '../../components/AttendanceAnimations';

const ANNOUNCEMENTS = [
  { icon: 'palette', color: 'bg-[#13ec37]/10 text-[#13ec37]', title: 'Nowe warsztaty weekendowe', desc: 'Rejestracja otwarta na sobotnią plastykę.', time: '2h temu' },
  { icon: 'restaurant', color: 'bg-orange-100 text-orange-600', title: 'Aktualizacja menu tygodniowego', desc: 'Nowe menu na przyszły tydzień opublikowane.', time: 'Wczoraj' },
  { icon: 'groups', color: 'bg-blue-100 text-blue-600', title: 'Zebranie rodzicielskie', desc: 'Czwartek wieczór o 18:00.', time: '2 dni' },
];

export default function ParentDashboard() {
  const navigate = useNavigate();
  const [absenceShaking, setAbsenceShaking] = useState(false);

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
    <div className="w-full max-w-[960px] mx-auto px-4 sm:px-5 md:px-6 lg:px-10 py-5 sm:py-6 md:py-8">
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-tight">Witaj z powrotem!</h1>
        <p className="text-[#13ec37] font-medium">Oto co dzieje się z Twoim dzieckiem dzisiaj.</p>
      </div>

      {/* Upcoming Activity */}
      <section className="mb-10">
        <h2 className="text-lg sm:text-[22px] font-bold leading-tight mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-[#13ec37]">event_upcoming</span>
          Nadchodzące zajęcia Twojego dziecka
        </h2>
        <div className="group relative overflow-hidden rounded-2xl border border-[#13ec37]/10 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-1/3 aspect-video md:aspect-auto bg-slate-200 overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoPvD784Avegfv2_EWksU9h8OMGFweV4EcSl6xmkGoSyezqGjmaTEbG40GYJx11_11GSw8EISFsi5vGyqgdiq2XsGfrVy7EVSTg3d6wOQ2KfaR-wqp516htZr5clcfhW33ZHCVEnUMhwAghp2vYfRYnLIeJBIa3vGKU7PAxpbJmF6BbfRB4TmyXA-x0jozlqbmlUamtAC33SeeHUTibgnO-OkUInzqUFjUF8Qr7Rv4UHZx5OYS-tzRwAb6ZBJzILTv-eJUtShyTa16"
                alt="Zajęcia"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex justify-between items-start">
                  <p className="text-lg sm:text-2xl font-bold">Korepetycje z matematyki</p>
                  <span className="bg-[#13ec37]/10 text-[#102213] text-xs font-bold px-3 py-1 rounded-full uppercase">Dziś</span>
                </div>
                <div className="flex flex-col gap-2 text-slate-500 mt-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">schedule</span>
                    <p>14:00 – 16:00</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">location_on</span>
                    <p>Sala 204, Budynek główny</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button onClick={handleConfirmAttendance} className="flex items-center justify-center gap-2 rounded-full h-12 px-5 bg-[#13ec37] text-[#102213] text-sm sm:text-base font-bold transition-transform active:scale-95 shadow-lg shadow-[#13ec37]/20">
                  <span className="material-symbols-outlined text-xl">check_circle</span>
                  Potwierdź obecność
                </button>
                <button
                  onClick={handleReportAbsence}
                  className={`flex items-center justify-center gap-2 rounded-full h-12 px-5 bg-red-500 text-white text-sm sm:text-base font-bold transition-colors active:scale-95 hover:bg-red-600 ${absenceShaking ? 'animate-shake' : ''}`}
                >
                  <span className="material-symbols-outlined text-xl">cancel</span>
                  Zgłoś nieobecność
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[22px] font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-[#13ec37]">notifications</span>
            Ostatnie ogłoszenia
          </h2>
          <button onClick={() => navigate('/parent/announcements')} className="text-[#13ec37] text-sm font-bold hover:underline">Zobacz wszystkie</button>
        </div>
        <div className="grid gap-4">
          {ANNOUNCEMENTS.map(a => (
            <div key={a.title} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#13ec37]/5 shadow-sm hover:border-[#13ec37]/20 transition-all cursor-pointer">
              <div className={`size-12 rounded-xl flex items-center justify-center ${a.color}`}>
                <span className="material-symbols-outlined">{a.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold">{a.title}</h3>
                <p className="text-sm text-slate-500">{a.desc}</p>
              </div>
              <span className="text-xs text-slate-400 shrink-0">{a.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
