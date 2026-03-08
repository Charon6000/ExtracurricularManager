import { useState } from 'react';

const POSTS = [
  { id: '1', author: 'Anna K.', initials: 'AK', color: 'bg-blue-100 text-blue-700', time: '2h temu', title: 'Polecacie jakieś korepetycje z angielskiego?', content: 'Szukam dobrego nauczyciela dla córki w klasie 6. Macie jakieś polecenia?', likes: 5, comments: 3 },
  { id: '2', author: 'Marek N.', initials: 'MN', color: 'bg-purple-100 text-purple-700', time: '5h temu', title: 'Jutrzejsze warsztaty matematyczne', content: 'Przypominam że jutro warsztaty startują o 15:30. Prosimy o punktualność!', likes: 12, comments: 7 },
  { id: '3', author: 'Jan K.', initials: 'JK', color: 'bg-[#13ec37]/20 text-[#102213]', time: 'Wczoraj', title: 'Wyniki ankiety satysfakcji', content: 'Dziękujemy wszystkim za udział w ankiecie! Wyniki są bardzo pozytywne.', likes: 24, comments: 2 },
];

export default function Forum() {
  const [newPost, setNewPost] = useState('');
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-2">
            <span className="material-symbols-outlined text-[#13ec37]">forum</span>
            Forum społeczności
          </h1>
          <p className="text-slate-500 mt-1">Dyskusje i ogłoszenia dla całej społeczności.</p>
        </div>
        <button onClick={() => setShowForm(f => !f)} className="bg-[#13ec37] text-[#102213] px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined">add</span>
          Nowy post
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-[#13ec37]/30 p-5 flex flex-col gap-3">
          <textarea
            value={newPost}
            onChange={e => setNewPost(e.target.value)}
            placeholder="Co chcesz napisać do społeczności?"
            rows={3}
            className="w-full py-3 px-4 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none resize-none"
          />
          <div className="flex gap-2 justify-end">
            <button onClick={() => setShowForm(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-100 transition-colors">Anuluj</button>
            <button onClick={() => alert('Opublikuj button clicked')} className="px-5 py-2 bg-[#13ec37] text-[#102213] rounded-xl text-sm font-bold hover:brightness-105 transition-all">Opublikuj</button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {POSTS.map(p => (
          <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#13ec37]/30 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className={`size-10 rounded-full flex items-center justify-center font-bold ${p.color}`}>{p.initials}</div>
              <div>
                <p className="font-bold text-sm">{p.author}</p>
                <p className="text-xs text-slate-400">{p.time}</p>
              </div>
            </div>
            <h3 className="font-bold text-lg mb-1">{p.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{p.content}</p>
            <div className="flex items-center gap-4 mt-4 pt-3 border-t border-slate-100">
              <button onClick={() => alert('Like button clicked')} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-[#13ec37] transition-colors">
                <span className="material-symbols-outlined text-lg">thumb_up</span>
                <span>{p.likes}</span>
              </button>
              <button onClick={() => alert('Comment button clicked')} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-[#13ec37] transition-colors">
                <span className="material-symbols-outlined text-lg">chat_bubble</span>
                <span>{p.comments}</span>
              </button>
              <button onClick={() => alert('Share button clicked')} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-[#13ec37] transition-colors ml-auto">
                <span className="material-symbols-outlined text-lg">share</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
