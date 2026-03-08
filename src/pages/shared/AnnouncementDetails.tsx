import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const CATEGORY_META: Record<string, { icon: string; bg: string; iconColor: string; label: string }> = {
  event: { icon: 'palette', bg: 'bg-orange-100', iconColor: 'text-orange-600', label: 'Wydarzenie' },
  general: { icon: 'campaign', bg: 'bg-blue-100', iconColor: 'text-blue-600', label: 'Ogólne' },
  system: { icon: 'settings', bg: 'bg-slate-100', iconColor: 'text-slate-600', label: 'Systemowe' },
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} minut temu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} godzin temu`;
  const days = Math.floor(hrs / 24);
  return `${days} dni temu`;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  category: string | null;
  created_at: string;
  author: { first_name: string; last_name: string } | null;
}

export default function AnnouncementDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Brak identyfikatora ogłoszenia.');
      return;
    }

    const load = async () => {
      setLoading(true);
      setError(null);
      const { data, error: loadError } = await supabase
        .from('announcements')
        .select('*, author:profiles!announcements_author_id_fkey(first_name, last_name)')
        .eq('id', id)
        .single();

      if (loadError) {
        setAnnouncement(null);
        setError(loadError.message || 'Nie udało się załadować ogłoszenia.');
      } else {
        setAnnouncement(data as Announcement | null);
      }
      setLoading(false);
    };

    void load();
  }, [id]);

  const cat = CATEGORY_META[announcement?.category || 'general'] || CATEGORY_META.general;

  if (loading) return <div className="max-w-2xl mx-auto px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-8 text-center text-slate-400">Ładowanie...</div>;
  if (error) return <div className="max-w-2xl mx-auto px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-8 text-center text-red-500">{error}</div>;
  if (!announcement) return <div className="max-w-2xl mx-auto px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-8 text-center text-slate-400">Nie znaleziono ogłoszenia.</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-5 md:px-6 py-5 sm:py-6 md:py-8 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black">Szczegóły ogłoszenia</h1>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className={`size-14 rounded-xl ${cat.bg} flex items-center justify-center shrink-0`}>
            <span className={`material-symbols-outlined ${cat.iconColor} text-2xl`}>{cat.icon}</span>
          </div>
          <div>
            <h2 className="text-2xl font-black">{announcement.title}</h2>
            <p className="text-sm text-slate-400 mt-1">
              Opublikowano: {timeAgo(announcement.created_at)}
              {announcement.author && ` • ${announcement.author.first_name} ${announcement.author.last_name}`}
              {` • Kategoria: ${cat.label}`}
            </p>
          </div>
        </div>
        <div className="h-px bg-slate-100" />
        {announcement.content.split('\n').filter(Boolean).map((para, i) => (
          <p key={i} className="text-slate-700 leading-relaxed">{para}</p>
        ))}
        <button className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">how_to_reg</span>
          Zarejestruj się
        </button>
      </div>
    </div>
  );
}
