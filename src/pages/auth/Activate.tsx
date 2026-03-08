import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Activate() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  if (step === 2) return (
    <div className="min-h-screen bg-[#f6f8f6] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md text-center flex flex-col items-center gap-4">
        <div className="size-20 rounded-full bg-[#13ec37]/20 flex items-center justify-center">
          <span className="material-symbols-outlined text-[#13ec37] text-4xl">check_circle</span>
        </div>
        <h2 className="text-3xl font-black">Konto aktywowane!</h2>
        <p className="text-slate-500">Twoje konto zostało pomyślnie skonfigurowane. Możesz się teraz zalogować.</p>
        <button onClick={() => navigate('/login')} className="mt-4 w-full py-4 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-105 transition-all">
          <span className="material-symbols-outlined">login</span>
          Przejdź do logowania
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f6f8f6] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl p-8 flex flex-col gap-6">
        <div className="text-center">
          <div className="size-14 bg-[#13ec37] rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#102213]">
            <span className="material-symbols-outlined text-3xl">key</span>
          </div>
          <h1 className="text-3xl font-black">Aktywacja konta</h1>
          <p className="text-slate-500 mt-2">Ustaw hasło, aby aktywować swoje konto w portalu Dom na Skraju.</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Nowe hasło</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Minimum 8 znaków"
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Potwierdź hasło</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Powtórz hasło"
              className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
            />
          </div>
        </div>

        <button
          onClick={() => { if (password && password === confirmPassword) setStep(2); }}
          className="w-full py-4 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-105 transition-all disabled:opacity-50"
          disabled={!password || password !== confirmPassword}
        >
          <span className="material-symbols-outlined">check_circle</span>
          Aktywuj konto
        </button>

        <p className="text-xs text-slate-400 text-center">Link aktywacyjny jest jednorazowy i wygasa po 24 godzinach.</p>
      </div>
    </div>
  );
}
