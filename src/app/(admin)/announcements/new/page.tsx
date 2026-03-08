"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";

type RecipientType = "parents" | "volunteers" | "all";

const recipientOptions: {
  key: RecipientType;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    key: "parents",
    label: "Rodzice",
    description: "Tylko opiekunowie",
    icon: "family_restroom",
  },
  {
    key: "volunteers",
    label: "Wolontariusze",
    description: "Tylko pomocnicy",
    icon: "volunteer_activism",
  },
  {
    key: "all",
    label: "Wszyscy",
    description: "Publiczne ogloszenie",
    icon: "groups",
  },
];

export default function NewAnnouncementPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedRecipients, setSelectedRecipients] = useState<RecipientType[]>(["all"]);

  const toggleRecipient = (key: RecipientType) => {
    setSelectedRecipients((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  return (
    <div className="max-w-[960px] mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 px-4 md:px-10 py-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center size-10 rounded-full bg-primary/20 text-primary">
            <MaterialIcon icon="campaign" />
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight">Dodaj ogloszenie</h2>
        </div>
        <Link
          href="/announcements"
          className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-slate-900 dark:text-slate-100 hover:bg-primary/20 transition-colors"
        >
          <MaterialIcon icon="close" />
        </Link>
      </div>

      <div className="py-8 px-4 md:px-10 space-y-8">
        {/* Title Input Section */}
        <section className="flex flex-col gap-3">
          <label className="flex flex-col gap-2">
            <span className="text-base font-semibold leading-normal">Tytul ogloszenia</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Wpisz krotki i jasny tytul"
              className="form-input flex w-full rounded-xl border-primary/20 bg-white dark:bg-slate-900/50 focus:border-primary focus:ring-primary h-14 placeholder:text-slate-400 px-5 text-base font-normal"
            />
          </label>
        </section>

        {/* Rich Text Editor Section */}
        <section className="flex flex-col gap-3">
          <h3 className="text-base font-semibold leading-normal">Tresc ogloszenia</h3>
          <div className="flex flex-col border border-primary/20 bg-white dark:bg-slate-900/50 rounded-xl overflow-hidden focus-within:border-primary transition-colors">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-3 border-b border-primary/10 bg-primary/5">
              <div className="flex items-center gap-1">
                <button type="button" className="p-2 hover:bg-primary/20 rounded-lg text-slate-700 dark:text-slate-300">
                  <MaterialIcon icon="format_bold" className="text-[20px]" />
                </button>
                <button type="button" className="p-2 hover:bg-primary/20 rounded-lg text-slate-700 dark:text-slate-300">
                  <MaterialIcon icon="format_italic" className="text-[20px]" />
                </button>
                <button type="button" className="p-2 hover:bg-primary/20 rounded-lg text-slate-700 dark:text-slate-300">
                  <MaterialIcon icon="format_list_bulleted" className="text-[20px]" />
                </button>
                <button type="button" className="p-2 hover:bg-primary/20 rounded-lg text-slate-700 dark:text-slate-300">
                  <MaterialIcon icon="link" className="text-[20px]" />
                </button>
                <div className="w-px h-6 bg-primary/20 mx-1"></div>
                <button type="button" className="p-2 hover:bg-primary/20 rounded-lg text-slate-700 dark:text-slate-300">
                  <MaterialIcon icon="image" className="text-[20px]" />
                </button>
              </div>
              <div className="text-xs text-slate-400 font-medium px-2">{content.length} / 2000</div>
            </div>
            {/* Textarea Area */}
            <div className="flex min-h-[250px] p-5">
              <div className="mr-4 mt-1 hidden sm:block">
                <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden border-2 border-primary/20" />
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={2000}
                placeholder="Napisz tresc ogloszenia, podaj szczegoly i wazne informacje..."
                className="flex-1 bg-transparent border-none focus:ring-0 resize-none text-base placeholder:text-slate-400 p-0 leading-relaxed"
              />
            </div>
          </div>
        </section>

        {/* Audience Selection Section */}
        <section className="flex flex-col gap-4">
          <h3 className="text-base font-semibold leading-normal">Wybor odbiorcow</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recipientOptions.map((option) => (
              <label
                key={option.key}
                className="relative flex items-center p-4 border border-primary/20 bg-white dark:bg-slate-900/50 rounded-xl cursor-pointer hover:border-primary transition-all group"
              >
                <input
                  type="checkbox"
                  className="peer hidden"
                  name="audience"
                  value={option.key}
                  checked={selectedRecipients.includes(option.key)}
                  onChange={() => toggleRecipient(option.key)}
                />
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                    <MaterialIcon icon={option.icon} />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{option.label}</p>
                    <p className="text-xs text-slate-500">{option.description}</p>
                  </div>
                </div>
                <div className={`ml-auto text-primary transition-opacity ${selectedRecipients.includes(option.key) ? "opacity-100" : "opacity-0"}`}>
                  <MaterialIcon icon="check_circle" />
                </div>
              </label>
            ))}
          </div>
        </section>

        {/* Footer / Submit Section */}
        <footer className="pt-8 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MaterialIcon icon="info" className="text-sm" />
            <span>Ogloszenie zostanie zatwierdzone przez moderatora.</span>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              href="/announcements"
              className="flex-1 sm:flex-none px-8 h-12 rounded-full border border-primary/30 font-bold hover:bg-primary/5 transition-colors flex items-center justify-center"
            >
              Anuluj
            </Link>
            <button
              type="button"
              className="flex-1 sm:flex-none px-10 h-12 rounded-full bg-primary text-slate-900 font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center"
            >
              Opublikuj
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
