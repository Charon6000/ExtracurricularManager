// Parent attendance
export default function ParentAttendance() {
  const months = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'];
  const data = [85, 92, 78, 95, 88, 92, 87, 90, 84, 92, 95, 87];

  return (
    <div className="max-w-[960px] mx-auto px-4 md:px-10 py-8 flex flex-col gap-6">
      <h1 className="text-3xl font-black flex items-center gap-2">
        <span className="material-symbols-outlined text-[#13ec37]">bar_chart</span>
        Frekwencja dziecka
      </h1>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Ogólna frekwencja', value: '89%', icon: 'query_stats', color: 'text-[#13ec37]' },
          { label: 'Obecności', value: '47', icon: 'check_circle', color: 'text-green-600' },
          { label: 'Nieobecności', value: '6', icon: 'cancel', color: 'text-red-500' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
            <span className={`material-symbols-outlined text-3xl ${s.color}`}>{s.icon}</span>
            <p className="text-3xl font-black mt-2">{s.value}</p>
            <p className="text-xs text-slate-400 font-semibold mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-bold text-lg mb-6">Frekwencja miesięczna (%)</h2>
        <div className="flex items-end gap-2 h-40">
          {data.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-[10px] font-bold text-slate-400">{v}%</span>
              <div
                className={`w-full rounded-t-lg transition-all ${v >= 85 ? 'bg-[#13ec37]' : v >= 70 ? 'bg-amber-400' : 'bg-red-400'}`}
                style={{ height: `${v}%` }}
              />
              <span className="text-[10px] text-slate-400">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="font-bold text-lg">Historia nieobecności</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { date: '15 Maj 2024', class: 'Matematyka', reason: 'Choroba', justified: true },
            { date: '8 Maj 2024', class: 'Angielski', reason: 'Wizyta lekarska', justified: true },
            { date: '29 Kwi 2024', class: 'Fizyka', reason: '—', justified: false },
          ].map(a => (
            <div key={a.date} className="px-5 py-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{a.class}</p>
                <p className="text-sm text-slate-400">{a.date} • {a.reason}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${a.justified ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {a.justified ? 'Usprawiedliwiona' : 'Nieusprawiedliwiona'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
