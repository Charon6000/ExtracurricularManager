"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { StatusBadge } from "@/components/status-badge";
import { RoleBadge } from "@/components/role-badge";
import { mockUsers } from "@/lib/mock-data";

type FilterTab = "all" | "parent" | "volunteer" | "inactive";

const tabs: { key: FilterTab; label: string; count: number }[] = [
  { key: "all", label: "Wszyscy", count: 42 },
  { key: "parent", label: "Rodzice", count: 28 },
  { key: "volunteer", label: "Wolontariusze", count: 14 },
];

function getAvatarClasses(role: string, status: string) {
  if (status === "blocked") return "bg-primary/20 text-primary";
  if (role === "volunteer") return "bg-purple-100 dark:bg-purple-900/30 text-purple-600";
  if (status === "pending") return "bg-slate-100 dark:bg-slate-800 text-slate-500";
  return "bg-primary/20 text-primary";
}

export default function UsersPage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");

  const filteredUsers = mockUsers.filter((user) => {
    if (activeFilter === "all") return user.status !== "blocked";
    if (activeFilter === "parent") return user.role === "parent" && user.status !== "blocked";
    if (activeFilter === "volunteer") return user.role === "volunteer" && user.status !== "blocked";
    if (activeFilter === "inactive") return user.status === "blocked";
    return true;
  });

  return (
    <div className="p-8 overflow-y-auto flex-1">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Zarzadzanie uzytkownikami</h2>
        <p className="text-slate-500 dark:text-slate-400">Przegladaj, filtruj i edytuj konta uzytkownikow w systemie.</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key)}
            className={`px-5 py-2 rounded-full text-sm flex items-center gap-2 transition-colors ${
              activeFilter === tab.key
                ? "bg-primary text-slate-900 font-bold"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium hover:border-primary"
            }`}
          >
            {tab.label} <span className={`px-2 rounded-md ${activeFilter === tab.key ? "bg-slate-900/10" : "bg-slate-100 dark:bg-slate-700"}`}>{tab.count}</span>
          </button>
        ))}

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2 self-center" />

        <button
          onClick={() => setActiveFilter("inactive")}
          className={`px-5 py-2 rounded-full text-sm flex items-center gap-2 transition-colors ${
            activeFilter === "inactive"
              ? "bg-primary text-slate-900 font-bold"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium hover:border-primary"
          }`}
        >
          Nieaktywni
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
              <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-slate-500">
                Uzytkownik
              </th>
              <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-slate-500">
                Rola
              </th>
              <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-slate-500">
                Zajecia
              </th>
              <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-slate-500">
                Status
              </th>
              <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-slate-500 text-right">
                Akcje
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`size-10 rounded-full flex items-center justify-center font-bold ${getAvatarClasses(user.role, user.status)}`}
                    >
                      {user.initials}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-sm text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-6 py-4">
                  {user.classes.length > 0 ? (
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {user.classes.join(", ")}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-400 italic">Brak przypisanych</p>
                  )}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={user.status} />
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      className="p-2 text-slate-400 hover:text-primary transition-colors"
                      title={user.status === "blocked" ? "Odblokuj" : "Wyślij Magic Link"}
                    >
                      <MaterialIcon icon={user.status === "blocked" ? "lock_open" : "magic_button"} />
                    </button>
                    <Link
                      href={`/users/${user.id}/edit`}
                      className="p-2 text-slate-400 hover:text-blue-500 transition-colors"
                      title="Edytuj"
                    >
                      <MaterialIcon icon="edit" />
                    </Link>
                    <button
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                      title="Usun"
                    >
                      <MaterialIcon icon="delete" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Pokazano 1-{filteredUsers.length} z {filteredUsers.length} uzytkownikow
          </p>
          <div className="flex gap-2">
            <button
              className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-primary disabled:opacity-50"
              disabled
            >
              <MaterialIcon icon="chevron_left" />
            </button>
            <button className="px-3.5 py-1 rounded-lg bg-primary text-slate-900 font-bold">
              1
            </button>
            <button className="px-3.5 py-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-medium">
              2
            </button>
            <button className="px-3.5 py-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-medium">
              3
            </button>
            <button className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-primary">
              <MaterialIcon icon="chevron_right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
