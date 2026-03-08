export default function AdminSettings() {
  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-black">Ustawienia systemu</h1>
        <p className="text-slate-500 mt-1">Konfiguracja placówki i systemu zarządzania.</p>
      </div>

      {[
        {
          title: 'Informacje o placówce',
          icon: 'home_pin',
          fields: [
            { label: 'Nazwa placówki', value: 'Dom na Skraju', type: 'text' },
            { label: 'Adres', value: 'ul. Leśna 1, Warszawa', type: 'text' },
            { label: 'Email kontaktowy', value: 'kontakt@domskraju.pl', type: 'email' },
            { label: 'Telefon', value: '+48 22 123 45 67', type: 'tel' },
          ],
        },
        {
          title: 'Powiadomienia',
          icon: 'notifications',
          fields: [
            { label: 'Email powiadomień', value: 'admin@domskraju.pl', type: 'email' },
          ],
        },
      ].map(section => (
        <div key={section.title} className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-bold text-lg flex items-center gap-2 mb-5">
            <span className="material-symbols-outlined text-[#13ec37]">{section.icon}</span>
            {section.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.fields.map(f => (
              <div key={f.label} className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">{f.label}</label>
                <input
                  type={f.type}
                  defaultValue={f.value}
                  className="py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Toggles */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-bold text-lg flex items-center gap-2 mb-5">
          <span className="material-symbols-outlined text-[#13ec37]">tune</span>
          Funkcje systemu
        </h2>
        <div className="flex flex-col divide-y divide-slate-100">
          {[
            { label: 'Potwierdzenia obecności', desc: 'Rodzice mogą potwierdzać obecność dzieci', on: true },
            { label: 'QR skaner obecności', desc: 'Skanowanie QR przez wolontariuszy', on: true },
            { label: 'AI generator grafiku', desc: 'Automatyczne planowanie zajęć', on: false },
            { label: 'Forum społecznościowe', desc: 'Dostęp do forum dla wszystkich ról', on: true },
          ].map(toggle => (
            <div key={toggle.label} className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold">{toggle.label}</p>
                <p className="text-sm text-slate-400">{toggle.desc}</p>
              </div>
              <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-all ${toggle.on ? 'bg-[#13ec37]' : 'bg-slate-200'}`}>
                <div className={`absolute top-1 size-4 rounded-full bg-white shadow transition-all ${toggle.on ? 'left-7' : 'left-1'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => alert('Zapisz zmiany button clicked')} className="self-start bg-[#13ec37] text-[#102213] font-bold px-8 py-3 rounded-xl hover:brightness-105 transition-all flex items-center gap-2">
        <span className="material-symbols-outlined">save</span>
        Zapisz zmiany
      </button>
    </div>
  );
}
