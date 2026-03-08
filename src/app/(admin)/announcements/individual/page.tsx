"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { mockUsers } from "@/lib/mock-data";

interface SelectedUser {
  id: string;
  name: string;
  initials: string;
}

export default function IndividualAnnouncementPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [content, setContent] = useState("");
  const [pushNotification, setPushNotification] = useState(true);
  const [sendEmail, setSendEmail] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<SelectedUser[]>([
    { id: "u1", name: "Anna Kowalska (ID: 4821)", initials: "AK" },
    { id: "u2", name: "Marek Nowak (ID: 9912)", initials: "MN" },
  ]);

  const removeUser = (id: string) => {
    setSelectedUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const filteredSuggestions = searchQuery.length > 0
    ? mockUsers.filter(
        (u) =>
          !selectedUsers.find((s) => s.id === u.id) &&
          `${u.firstName} ${u.lastName}`
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
      )
    : [];

  const addUser = (user: (typeof mockUsers)[0]) => {
    setSelectedUsers((prev) => [
      ...prev,
      {
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        initials: user.initials,
      },
    ]);
    setSearchQuery("");
  };

  return (
    <div className="max-w-4xl mx-auto w-full">
      {/* Page heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight mb-2">Wyslij ogloszenie</h1>
        <p className="text-slate-500 dark:text-slate-400">Komunikat zostanie dostarczony bezposrednio do wybranych uzytkownikow platformy.</p>
      </div>

      {/* Form card */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border border-primary/10 shadow-sm space-y-8">
        {/* Search User Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Adresat wiadomosci
            </label>
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full uppercase">
              Wymagane
            </span>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary">
              <MaterialIcon icon="search" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Wyszukaj uzytkownika (Imie, nazwisko lub ID...)"
              className="w-full pl-12 pr-4 py-4 bg-background-light dark:bg-background-dark border-transparent focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl transition-all outline-none text-lg"
            />

            {/* Suggestions dropdown */}
            {filteredSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-primary/10 shadow-lg z-10 overflow-hidden">
                {filteredSuggestions.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => addUser(user)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary/5 transition-colors text-left"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                      {user.initials}
                    </div>
                    <span className="font-medium text-slate-900">
                      {user.firstName} {user.lastName}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Selected Users Preview */}
          <div className="flex flex-wrap gap-2">
            {selectedUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-2 rounded-full"
              >
                <div className="size-6 rounded-full bg-primary/30 text-[10px] flex items-center justify-center font-bold">
                  {user.initials}
                </div>
                <span className="text-sm font-medium">{user.name}</span>
                <button
                  type="button"
                  onClick={() => removeUser(user.id)}
                  className="text-sm text-slate-400 hover:text-red-500"
                >
                  <MaterialIcon icon="close" className="text-sm" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Message Body Section */}
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-wider text-slate-500 block">
            Tresc ogloszenia
          </label>
          <div className="relative">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              placeholder="Wpisz tresc ogloszenia..."
              className="w-full p-4 bg-background-light dark:bg-background-dark border-transparent focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl transition-all outline-none resize-none text-lg leading-relaxed"
            />
            {/* Formatting Tools */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 text-slate-400">
              <button type="button" className="p-2 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                <MaterialIcon icon="format_bold" />
              </button>
              <button type="button" className="p-2 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                <MaterialIcon icon="attach_file" />
              </button>
              <button type="button" className="p-2 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                <MaterialIcon icon="sentiment_satisfied" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-primary/5">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  className="peer hidden"
                  checked={pushNotification}
                  onChange={(e) => setPushNotification(e.target.checked)}
                />
                <div className={`size-6 rounded transition-colors flex items-center justify-center ${pushNotification ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"}`}>
                  {pushNotification && <MaterialIcon icon="check" className="text-white text-lg" />}
                </div>
              </div>
              <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300">
                Powiadomienie Push
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  className="peer hidden"
                  checked={sendEmail}
                  onChange={(e) => setSendEmail(e.target.checked)}
                />
                <div className={`size-6 rounded transition-colors flex items-center justify-center ${sendEmail ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"}`}>
                  {sendEmail && <MaterialIcon icon="check" className="text-white text-lg" />}
                </div>
              </div>
              <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300">
                Wyslij rowniez E-mail
              </span>
            </label>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <Link
              href="/announcements"
              className="flex-1 sm:flex-none px-8 py-4 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 font-bold transition-colors text-center"
            >
              Anuluj
            </Link>
            <button
              type="button"
              className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 text-slate-900 px-10 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-95"
            >
              <MaterialIcon icon="send" />
              Wyslij ogloszenie
            </button>
          </div>
        </div>
      </div>

      {/* Informational Alert */}
      <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800 flex items-start gap-4">
        <MaterialIcon icon="info" className="text-blue-500" />
        <p className="text-sm text-blue-700 dark:text-blue-300">
          Pamietaj, ze ogloszenia indywidualne sa widoczne tylko dla wybranych adresatow w ich panelu klienta. Wiadomosc zostanie zarchiwizowana w sekcji &quot;Wyslane&quot;.
        </p>
      </div>
    </div>
  );
}
