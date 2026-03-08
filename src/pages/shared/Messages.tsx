import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

type ProfileRef = {
  id: string;
  first_name: string;
  last_name: string;
};

type ThreadRow = {
  id: string;
  parent_id: string;
  volunteer_id: string | null;
  updated_at: string;
  parent: ProfileRef | null;
  volunteer: ProfileRef | null;
};

type MessageRow = {
  id: string;
  thread_id: string;
  sender_id: string;
  body: string;
  created_at: string;
  sender: ProfileRef | null;
};

type RawThreadRow = Omit<ThreadRow, 'parent' | 'volunteer'> & {
  parent: ProfileRef[] | null;
  volunteer: ProfileRef[] | null;
};

type RawMessageRow = Omit<MessageRow, 'sender'> & {
  sender: ProfileRef[] | null;
};

type AssignedVolunteer = {
  id: string;
  name: string;
};

function displayName(profile: ProfileRef | null | undefined) {
  if (!profile) return 'Nieznany użytkownik';
  return `${profile.first_name} ${profile.last_name}`.trim();
}

function firstProfile(value: ProfileRef[] | null | undefined): ProfileRef | null {
  if (!value || value.length === 0) return null;
  return value[0];
}

export default function Messages() {
  const { user } = useAuth();
  const [threads, setThreads] = useState<ThreadRow[]>([]);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [draft, setDraft] = useState('');
  const [assignedVolunteers, setAssignedVolunteers] = useState<AssignedVolunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedThread = useMemo(
    () => threads.find((t) => t.id === selectedThreadId) ?? null,
    [threads, selectedThreadId],
  );

  const selectedThreadTitle = useMemo(() => {
    if (!selectedThread || !user) return 'Wiadomości';
    if (user.role === 'parent') {
      if (!selectedThread.volunteer_id) return 'Organizacja';
      return `Wolontariusz: ${displayName(selectedThread.volunteer)}`;
    }
    if (user.role === 'volunteer') {
      return `Rodzic: ${displayName(selectedThread.parent)}`;
    }
    return `${displayName(selectedThread.parent)} ${selectedThread.volunteer ? `↔ ${displayName(selectedThread.volunteer)}` : '↔ Organizacja'}`;
  }, [selectedThread, user]);

  const fetchThreads = async () => {
    if (!user?.id) return;

    let query = supabase
      .from('conversation_threads')
      .select(
        `
          id,
          parent_id,
          volunteer_id,
          updated_at,
          parent:profiles!conversation_threads_parent_id_fkey(id, first_name, last_name),
          volunteer:profiles!conversation_threads_volunteer_id_fkey(id, first_name, last_name)
        `,
      )
      .order('updated_at', { ascending: false });

    if (user.role === 'parent') {
      query = query.eq('parent_id', user.id);
    } else if (user.role === 'volunteer') {
      query = query.eq('volunteer_id', user.id);
    }

    const { data, error: threadsError } = await query;
    if (threadsError) throw threadsError;

    const rows = ((data ?? []) as RawThreadRow[]).map((row) => ({
      ...row,
      parent: firstProfile(row.parent),
      volunteer: firstProfile(row.volunteer),
    }));
    setThreads(rows);
    if (!selectedThreadId && rows.length > 0) {
      setSelectedThreadId(rows[0].id);
    }
  };

  const fetchAssignedVolunteers = async () => {
    if (!user?.id || user.role !== 'parent') return;

    const { data, error: studentsError } = await supabase
      .from('students')
      .select('volunteer_id, volunteer:profiles!students_volunteer_id_fkey(id, first_name, last_name)')
      .eq('parent_id', user.id)
      .not('volunteer_id', 'is', null);

    if (studentsError) throw studentsError;

    const map = new Map<string, AssignedVolunteer>();
    for (const row of data ?? []) {
      const volunteer = (row as any).volunteer as ProfileRef | null;
      if (volunteer?.id && !map.has(volunteer.id)) {
        map.set(volunteer.id, { id: volunteer.id, name: displayName(volunteer) });
      }
    }

    setAssignedVolunteers(Array.from(map.values()));
  };

  const fetchMessages = async (threadId: string) => {
    const { data, error: messagesError } = await supabase
      .from('conversation_messages')
      .select('id, thread_id, sender_id, body, created_at, sender:profiles!conversation_messages_sender_id_fkey(id, first_name, last_name)')
      .eq('thread_id', threadId)
      .order('created_at', { ascending: true });

    if (messagesError) throw messagesError;
    setMessages(
      ((data ?? []) as RawMessageRow[]).map((row) => ({
        ...row,
        sender: firstProfile(row.sender),
      })),
    );
  };

  const ensureThread = async (volunteerId: string | null) => {
    if (!user?.id || user.role !== 'parent') return;

    let lookup = supabase
      .from('conversation_threads')
      .select('id')
      .eq('parent_id', user.id)
      .limit(1);

    if (volunteerId) {
      lookup = lookup.eq('volunteer_id', volunteerId);
    } else {
      lookup = lookup.is('volunteer_id', null);
    }

    const { data: existing, error: existingError } = await lookup.maybeSingle();
    if (existingError) throw existingError;

    if (existing?.id) {
      setSelectedThreadId(existing.id);
      return;
    }

    const { data: created, error: createError } = await supabase
      .from('conversation_threads')
      .insert({ parent_id: user.id, volunteer_id: volunteerId })
      .select('id')
      .single();

    if (createError) throw createError;
    setSelectedThreadId(created.id);
    await fetchThreads();
  };

  const sendMessage = async () => {
    if (!user?.id || !selectedThreadId || !draft.trim()) return;
    setSending(true);
    setError(null);
    try {
      const { error: sendError } = await supabase
        .from('conversation_messages')
        .insert({ thread_id: selectedThreadId, sender_id: user.id, body: draft.trim() });
      if (sendError) throw sendError;
      setDraft('');
      await fetchMessages(selectedThreadId);
      await fetchThreads();
    } catch (e: any) {
      setError(e?.message || 'Nie udało się wysłać wiadomości.');
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (!user?.id) return;
      setLoading(true);
      setError(null);
      try {
        await fetchThreads();
        await fetchAssignedVolunteers();
      } catch (e: any) {
        if (mounted) setError(e?.message || 'Nie udało się pobrać konwersacji.');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    init();

    return () => {
      mounted = false;
    };
  }, [user?.id, user?.role]);

  useEffect(() => {
    if (!selectedThreadId) {
      setMessages([]);
      return;
    }

    fetchMessages(selectedThreadId).catch((e) => setError(e?.message || 'Nie udało się pobrać wiadomości.'));
  }, [selectedThreadId]);

  useEffect(() => {
    if (!user?.id) return;

    const channel = supabase
      .channel(`messages-${user.id}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'conversation_messages' },
        async () => {
          await fetchThreads();
          if (selectedThreadId) {
            await fetchMessages(selectedThreadId);
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user?.id, selectedThreadId]);

  return (
    <div className="max-w-[1080px] mx-auto px-4 md:px-10 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-black flex items-center gap-2">
          <span className="material-symbols-outlined text-[#13ec37]">chat_bubble</span>
          Wiadomości
        </h1>
        <p className="text-slate-500 mt-1">Komunikacja parent ↔ wolontariusz / organizacja w czasie rzeczywistym.</p>
      </div>

      {user?.role === 'parent' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap gap-2">
          <button
            onClick={() => ensureThread(null)}
            className="px-4 py-2 rounded-xl bg-[#13ec37] text-[#102213] font-bold text-sm"
          >
            Napisz do organizacji
          </button>
          {assignedVolunteers.map((v) => (
            <button
              key={v.id}
              onClick={() => ensureThread(v.id)}
              className="px-4 py-2 rounded-xl border border-[#13ec37]/30 text-sm font-semibold hover:bg-[#13ec37]/10"
            >
              Napisz do: {v.name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="text-slate-400 py-10 text-center">Ładowanie konwersacji...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4">
          <aside className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 font-bold">Konwersacje</div>
            {threads.length === 0 ? (
              <div className="p-4 text-sm text-slate-400">Brak aktywnych konwersacji.</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {threads.map((thread) => {
                  const title =
                    user?.role === 'parent'
                      ? thread.volunteer_id
                        ? `Wolontariusz: ${displayName(thread.volunteer)}`
                        : 'Organizacja'
                      : user?.role === 'volunteer'
                        ? `Rodzic: ${displayName(thread.parent)}`
                        : `${displayName(thread.parent)} ${thread.volunteer ? `↔ ${displayName(thread.volunteer)}` : '↔ Organizacja'}`;

                  return (
                    <button
                      key={thread.id}
                      onClick={() => setSelectedThreadId(thread.id)}
                      className={`w-full text-left px-4 py-3 transition-colors ${selectedThreadId === thread.id ? 'bg-[#13ec37]/10' : 'hover:bg-slate-50'}`}
                    >
                      <p className="font-semibold text-sm">{title}</p>
                      <p className="text-xs text-slate-400 mt-1">{new Date(thread.updated_at).toLocaleString('pl-PL')}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          <section className="bg-white rounded-2xl border border-slate-200 flex flex-col min-h-[500px]">
            <div className="px-4 py-3 border-b border-slate-100 font-bold">{selectedThreadTitle}</div>
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              {selectedThreadId ? (
                messages.length === 0 ? (
                  <p className="text-sm text-slate-400">Brak wiadomości. Rozpocznij rozmowę.</p>
                ) : (
                  messages.map((m) => {
                    const own = m.sender_id === user?.id;
                    return (
                      <div key={m.id} className={`flex ${own ? 'justify-end' : 'justify-start'}`}>
                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-2 ${own ? 'bg-[#13ec37] text-[#102213]' : 'bg-slate-100 text-slate-800'}`}
                        >
                          <p className="text-xs opacity-70 mb-1">{displayName(m.sender)}</p>
                          <p className="text-sm whitespace-pre-wrap">{m.body}</p>
                          <p className="text-[10px] opacity-70 mt-1">{new Date(m.created_at).toLocaleString('pl-PL')}</p>
                        </div>
                      </div>
                    );
                  })
                )
              ) : (
                <p className="text-sm text-slate-400">Wybierz konwersację po lewej stronie.</p>
              )}
            </div>
            <div className="p-4 border-t border-slate-100 flex items-end gap-3">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={selectedThreadId ? 'Napisz wiadomość...' : 'Najpierw wybierz konwersację'}
                disabled={!selectedThreadId || sending}
                rows={2}
                className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/20 outline-none resize-none disabled:bg-slate-100"
              />
              <button
                onClick={sendMessage}
                disabled={!selectedThreadId || !draft.trim() || sending}
                className="px-4 py-2.5 rounded-xl bg-[#13ec37] text-[#102213] font-bold disabled:opacity-50"
              >
                Wyślij
              </button>
            </div>
          </section>
        </div>
      )}

      {error && <div className="text-sm text-red-500">{error}</div>}
    </div>
  );
}
