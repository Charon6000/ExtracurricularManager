import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

export default function AdminGenerateUser() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'parent' | 'volunteer'>('parent');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '' });
  const [generated, setGenerated] = useState<{ login: string; password: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const defaultEmail = `${form.firstName.toLowerCase().trim()}.${form.lastName.toLowerCase().trim()}@domskraju.pl`;
    const email = (form.email || defaultEmail).trim().toLowerCase();
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.access_token) {
      setError('Brak aktywnej sesji. Zaloguj się ponownie.');
      setSubmitting(false);
      return;
    }

    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-create-user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email,
        phone: form.phone.trim() || null,
        role,
      }),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      setError(payload?.error || `Nie udalo sie utworzyc konta (${response.status}).`);
      setSubmitting(false);
      return;
    }

    const password = payload?.password as string | undefined;
    const login = payload?.email as string | undefined;
    if (!password || !login) {
      setError('Backend nie zwrocil danych logowania.');
      setSubmitting(false);
      return;
    }

    setGenerated({ login, password });
    window.alert(`Konto utworzone.\n\nLogin: ${login}\nHaslo: ${password}`);
    setSubmitting(false);
  };

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black">Generowanie użytkownika</h1>
          <p className="text-slate-500">Utwórz konto przez backend i pokaż hasło w popupie.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex gap-3 mb-6">
          {(['parent', 'volunteer'] as const).map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                role === r ? 'bg-[#13ec37] text-[#102213] shadow-lg shadow-[#13ec37]/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r === 'parent' ? '👪 Rodzic' : '🤝 Wolontariusz'}
            </button>
          ))}
        </div>

        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { key: 'firstName', label: 'Imię', placeholder: 'Jan', icon: 'person' },
              { key: 'lastName', label: 'Nazwisko', placeholder: 'Kowalski', icon: 'badge' },
            ].map(f => (
              <div key={f.key} className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">{f.label}</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">{f.icon}</span>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    value={(form as any)[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">email</span>
              <input
                type="email"
                placeholder="jan.kowalski@example.com"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Telefon</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">phone</span>
              <input
                type="tel"
                placeholder="+48 123 456 789"
                value={form.phone}
                onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
              />
            </div>
          </div>
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 font-medium">{error}</div>
          )}
          <button type="submit" disabled={submitting} className="mt-2 bg-[#13ec37] text-[#102213] font-bold py-3.5 rounded-xl hover:brightness-105 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
            <span className="material-symbols-outlined">add_circle</span>
            {submitting ? 'Generowanie...' : 'Generuj konto i hasło'}
          </button>
        </form>

        {generated && (
          <div className="mt-6 p-5 bg-[#13ec37]/10 rounded-2xl border border-[#13ec37]/20">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[#13ec37]">check_circle</span>
              <p className="font-bold text-[#102213]">Konto zostało wygenerowane!</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2"><span className="text-slate-500 font-medium w-24">Login:</span><code className="font-bold">{generated.login}</code></div>
              <div className="flex gap-2"><span className="text-slate-500 font-medium w-24">Hasło:</span><code className="font-bold">{generated.password}</code></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
