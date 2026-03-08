"use client";

import { useState } from "react";
import { MaterialIcon } from "@/components/material-icon";

type FilterTab = "all" | "pinned" | "newest" | "popular";

const filterButtons: { key: FilterTab; label: string; icon?: string }[] = [
  { key: "all", label: "Wszystkie" },
  { key: "pinned", label: "Przypiete", icon: "push_pin" },
  { key: "newest", label: "Najnowsze" },
  { key: "popular", label: "Popularne" },
];

interface ForumThread {
  id: string;
  author: string;
  time: string;
  category: string;
  title: string;
  description: string;
  votes: number;
  replies: number;
  hasReplyPreview?: boolean;
  hasStats?: boolean;
  views?: number;
}

const threads: ForumThread[] = [
  {
    id: "t1",
    author: "jankowalski",
    time: "5 godzin temu",
    category: "Pomoc Techniczna",
    title: "Jak skonfigurowac powiadomienia e-mail dla nowych watkow?",
    description: "Czy istnieje mozliwosc otrzymywania zbiorczych raportow dziennych zamiast kazdego maila osobno?",
    votes: 124,
    replies: 12,
    hasReplyPreview: true,
  },
  {
    id: "t2",
    author: "eko_fan",
    time: "Wczoraj o 18:30",
    category: "Ekologia",
    title: "Spotkanie sasiedzkie: Sadzenie drzew w parku miejskim",
    description: "Zapraszamy wszystkich chetnych w najblisza sobote o godzinie 10:00 pod glowna brama parku.",
    votes: 85,
    replies: 24,
    hasStats: true,
    views: 450,
  },
  {
    id: "t3",
    author: "kuchcik99",
    time: "2 dni temu",
    category: "Kulinaria",
    title: "Najlepsze lokalne bazary z warzywami?",
    description: "Gdzie kupujecie swieze produkty bezposrednio od rolnikow w naszej okolicy?",
    votes: 42,
    replies: 8,
  },
];

export default function ForumPage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  return (
    <div className="max-w-5xl mx-auto w-full">
      {/* Breadcrumbs */}
      <div className="mb-6 flex items-center gap-2 text-sm font-medium">
        <a className="text-primary hover:underline" href="#">Strona glowna</a>
        <MaterialIcon icon="chevron_right" className="text-xs" />
        <span className="opacity-60">Dyskusje ogolne</span>
      </div>

      {/* Page Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight lg:text-5xl">Tablica ogloszen</h1>
          <p className="mt-2 text-lg opacity-70">Najwazniejsze informacje i dyskusje naszej spolecznosci</p>
        </div>
        <button className="flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 active:scale-95">
          <MaterialIcon icon="add_circle" />
          Dodaj nowy post
        </button>
      </div>

      {/* Filters & Sorting */}
      <div className="mb-8 flex flex-wrap gap-3">
        {filterButtons.map((btn) => (
          <button
            key={btn.key}
            onClick={() => setActiveFilter(btn.key)}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              activeFilter === btn.key
                ? "bg-primary text-slate-900 font-bold"
                : "bg-white dark:bg-slate-800 shadow-sm hover:bg-primary/10 border border-primary/10"
            }`}
          >
            {btn.icon && (
              <MaterialIcon icon={btn.icon} className={`text-[18px] ${activeFilter === btn.key ? "" : "text-primary"}`} />
            )}
            {btn.label}
            {(btn.key === "newest" || btn.key === "popular") && activeFilter !== btn.key && (
              <MaterialIcon icon="expand_more" className="text-[18px]" />
            )}
          </button>
        ))}
      </div>

      {/* Thread List */}
      <div className="space-y-4">
        {/* Featured/Pinned Post */}
        <div className="group relative overflow-hidden rounded-xl border-2 border-primary bg-primary/5 p-6 transition-all hover:bg-primary/10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-3">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-primary">
                  <MaterialIcon icon="push_pin" className="text-sm" />
                  Wazne ogloszenie
                </span>
                <span className="text-xs opacity-50">&bull; 2 godziny temu</span>
              </div>
              <h3 className="mb-2 text-xl font-bold group-hover:text-primary transition-colors">
                [WAZNE] Nowe zasady moderacji i regulamin forum 2024
              </h3>
              <p className="mb-4 text-sm leading-relaxed opacity-80 line-clamp-2">
                Zapraszamy do zapoznania sie z zaktualizowanym regulaminem naszej spolecznosci. Wprowadzilismy kilka kluczowych zmian dotyczacych kultury wypowiedzi oraz kategoryzacji postow...
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div className="h-8 w-8 rounded-full border-2 border-background-light bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">AK</div>
                  <div className="h-8 w-8 rounded-full border-2 border-background-light bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">MN</div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background-light bg-slate-200 text-[10px] font-bold text-slate-600">+12</div>
                </div>
                <span className="text-xs font-semibold opacity-60">48 odpowiedzi &bull; 1.2k wyswietlen</span>
              </div>
            </div>
            <div className="hidden h-24 w-40 overflow-hidden rounded-lg sm:block">
              <div className="h-full w-full bg-primary/20"></div>
            </div>
          </div>
        </div>

        {/* Regular Threads */}
        {threads.map((thread) => (
          <div
            key={thread.id}
            className="group flex items-start gap-4 rounded-xl border border-primary/10 bg-white p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-md dark:bg-slate-900/50"
          >
            {/* Vote counter */}
            <div className="flex flex-col items-center gap-1 rounded-lg bg-primary/10 p-2 min-w-[50px]">
              <MaterialIcon icon="expand_less" className="text-primary" />
              <span className="text-sm font-bold">{thread.votes}</span>
              <MaterialIcon icon="expand_more" className="opacity-30" />
            </div>

            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2 text-xs opacity-50">
                <span className="font-bold text-primary">@{thread.author}</span>
                <span>&bull;</span>
                <span>{thread.time} w</span>
                <span className="underline">{thread.category}</span>
              </div>
              <h3 className="mb-2 text-lg font-bold group-hover:text-primary transition-colors">
                {thread.title}
              </h3>
              <p className="mb-3 text-sm opacity-70 line-clamp-1">
                {thread.description}
              </p>

              {/* Reply preview for first thread */}
              {thread.hasReplyPreview && (
                <div className="flex items-center gap-3 rounded-lg bg-primary/5 p-2 text-xs">
                  <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-[8px] font-bold text-primary">E</div>
                  <span className="font-semibold text-primary">EkspertForum:</span>
                  <span className="truncate italic opacity-80">&quot;Sprawdz w Ustawienia -&gt; Powiadomienia -&gt; Czestotliwosc...&quot;</span>
                </div>
              )}

              {/* Stats for threads that have them */}
              {thread.hasStats && (
                <div className="flex items-center gap-4 text-[11px] font-semibold opacity-60">
                  <span className="flex items-center gap-1">
                    <MaterialIcon icon="chat_bubble" className="text-sm" /> {thread.replies}
                  </span>
                  <span className="flex items-center gap-1">
                    <MaterialIcon icon="visibility" className="text-sm" /> {thread.views}
                  </span>
                </div>
              )}
            </div>

            <div className="hidden text-right sm:block">
              <div className="text-sm font-bold">{thread.replies}</div>
              <div className="text-[10px] uppercase tracking-wider opacity-50">Odpowiedzi</div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-12 flex items-center justify-center gap-2">
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-slate-800 hover:bg-primary/20 transition-colors">
          <MaterialIcon icon="chevron_left" />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-bold text-slate-900">1</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-slate-800 hover:bg-primary/20 transition-colors">2</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-slate-800 hover:bg-primary/20 transition-colors">3</button>
        <span className="px-2">...</span>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-slate-800 hover:bg-primary/20 transition-colors">12</button>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-slate-800 hover:bg-primary/20 transition-colors">
          <MaterialIcon icon="chevron_right" />
        </button>
      </div>
    </div>
  );
}
