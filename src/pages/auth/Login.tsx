import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import type { UserRole } from '../../types';

const ROLE_PATHS: Record<UserRole, string> = { superadmin: '/admin', parent: '/parent', volunteer: '/volunteer' };

export default function Login() {
  const { login, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(ROLE_PATHS[user.role] ?? '/volunteer', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Blad logowania');
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#f6f8f6]">
      <header className="flex items-center justify-between border-b border-[#13ec37]/10 px-6 py-4 md:px-20 lg:px-40 bg-[#f6f8f6]">
        <div className="flex items-center gap-3 text-slate-900">
          <div className="size-8 bg-[#13ec37] rounded flex items-center justify-center text-[#102213]">
            <span className="material-symbols-outlined font-bold">home_pin</span>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight">Dom na Skraju</h2>
        </div>
        <span className="text-sm font-medium text-slate-500">Portal Spolecznosciowy</span>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-[1000px] grid grid-cols-1 md:grid-cols-2 gap-0 items-center bg-white rounded-[2rem] shadow-xl shadow-[#13ec37]/5 overflow-hidden border border-[#13ec37]/5">
          {/* Left visual */}
          <div className="relative h-64 md:h-full min-h-[480px] w-full overflow-hidden hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-br from-[#13ec37]/40 to-[#13ec37]/10 mix-blend-multiply z-10" />
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXx88jPSmmyCg4vlO-2gK78K0jcnANRDGtHrZgw7mschqDnMrC_0iqVZlnswysQAnInzwidO7AVmz6-FecIcR7ac0Pvc1PUqVS0LLtbsPqJFoySv5N-WhXd3xjB5JTvg9hEEnHLzfVr2FBTKEkVHzWVJGMwoLrA8Ty1KJ_IKPNJe9MKJfRi1SUa9NhpQT6LLb3IkysyH4Waq6W4WIpLJRJBuOn0YO-J9K3WczN3v8uAzHNI1MTbvp0pwmbxPY4YpXvf_GdgKrdUCA6')" }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-10 z-20 bg-gradient-to-t from-[#102213]/80 to-transparent">
              <h3 className="text-white text-3xl font-bold mb-2">Budujemy przyszlosc razem</h3>
              <p className="text-[#13ec37] font-medium">Miejsce spotkan, nauki i rozwoju dla calej spolecznosci.</p>
            </div>
          </div>

          {/* Right form */}
          <div className="p-8 md:p-12">
            <div className="flex flex-col gap-2 mb-8">
              <h1 className="text-3xl font-black tracking-tight text-slate-900">Witaj w Domu na Skraju</h1>
              <p className="text-slate-500">Zaloguj sie, aby uzyskac dostep do swojego panelu.</p>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 px-1">Email</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#13ec37] transition-colors">person</span>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Twoj email"
                    autoComplete="email"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-[#13ec37]/50 focus:border-[#13ec37] outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-semibold text-slate-700">Haslo</label>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#13ec37] transition-colors">lock</span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="********"
                    autoComplete="current-password"
                    className="w-full pl-12 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-[#13ec37]/50 focus:border-[#13ec37] outline-none transition-all"
                  />
                  <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#13ec37]">
                    <span className="material-symbols-outlined">{showPass ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-500 font-medium px-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full bg-[#13ec37] text-[#102213] font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-[#13ec37]/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? 'Logowanie...' : 'Zaloguj sie'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>

              <div className="mt-4 p-4 rounded-xl bg-[#13ec37]/5 border border-[#13ec37]/10 flex flex-col gap-2">
                <div className="flex gap-3 items-start">
                  <span className="material-symbols-outlined text-[#13ec37]">info</span>
                  <p className="text-xs text-slate-600">Kliknij aby zaladowac dane logowania:</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Admin', email: 'admin@domnskraju.pl', pass: 'Test123!' },
                    { label: 'Rodzic', email: 'anna.kowalska@email.pl', pass: 'Test123!' },
                    { label: 'Wolontariusz', email: 'marek.nowak@email.pl', pass: 'Test123!' },
                  ].map(c => (
                    <button
                      key={c.email}
                      type="button"
                      onClick={() => { setEmail(c.email); setPassword(c.pass); }}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-[#13ec37] hover:text-[#13ec37] transition-all"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                Nie masz konta?{' '}
                <a href="#" className="text-[#13ec37] font-bold hover:underline">Skontaktuj sie z administracja</a>
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 px-10 text-center">
        <p className="text-xs text-slate-400">&copy; 2024 Fundacja Dom na Skraju. Wszystkie prawa zastrzezone.</p>
      </footer>
    </div>
  );
}
