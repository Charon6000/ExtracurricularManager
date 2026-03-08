import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminGenerateUser() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'parent' | 'volunteer'>('parent');
  const [form, setForm] = useState<Record<string, string>>({ firstName: '', lastName: '', email: '', phone: '' });
  const [generated, setGenerated] = useState<{ login: string; password: string; link: string } | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerated({
      login: form.email || `${form.firstName.toLowerCase()}.${form.lastName.toLowerCase()}@domskraju.pl`,
      password: Math.random().toString(36).slice(2, 10),
      link: `https://domskraju.pl/activate/${Math.random().toString(36).slice(2, 16)}`,
    });
  };

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black">Generowanie użytkownika</h1>
          <p className="text-slate-500">Utwórz konto i wyślij link aktywacyjny.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        {/* Role selector */}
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
                    value={form[f.key]}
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
          <button type="submit" className="mt-2 bg-[#13ec37] text-[#102213] font-bold py-3.5 rounded-xl hover:brightness-105 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">add_circle</span>
            Generuj konto i link aktywacyjny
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
              <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200">
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">Link aktywacyjny</p>
                <p className="text-xs break-all text-[#13ec37] font-medium">{generated.link}</p>
              </div>
              <button onClick={() => alert('Wyślij na email button clicked')} className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 bg-[#102213] text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all">
                <span className="material-symbols-outlined text-lg">send</span>
                Wyślij na email
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
