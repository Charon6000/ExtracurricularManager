import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLogout } from '../hooks/useLogout';
import { getInitials } from '../utils/getInitials';

const NAV = [
  { label: 'Dashboard', icon: 'dashboard', path: '/admin' },
  { label: 'Użytkownicy', icon: 'group', path: '/admin/users' },
  { label: 'Uczniowie', icon: 'school', path: '/admin/students' },
  { label: 'Grafik', icon: 'calendar_today', path: '/admin/schedule' },
  { label: 'Zajęcia', icon: 'auto_stories', path: '/admin/classes' },
  { label: 'Obecność', icon: 'how_to_reg', path: '/admin/attendance' },
  { label: 'Ogłoszenia', icon: 'campaign', path: '/admin/announcements' },
  { label: 'Rodzice', icon: 'family_restroom', path: '/admin/parents' },
  { label: 'Wolontariusze', icon: 'volunteer_activism', path: '/admin/volunteers' },
  { label: 'Wiadomości', icon: 'chat', path: '/admin/messages' },
  { label: 'AI Grafik', icon: 'auto_awesome', path: '/admin/ai-schedule' },
  { label: 'Forum', icon: 'forum', path: '/admin/forum' },
  { label: 'Ustawienia', icon: 'settings', path: '/admin/settings' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { user } = useAuth();
  const handleLogout = useLogout();

  return (
    <div className="flex min-h-screen overflow-hidden bg-[#f6f8f6]">
      {/* Sidebar - hidden on very small screens, shown from sm */}
      <aside className="hidden sm:flex w-52 lg:w-64 bg-white border-r border-slate-200 flex-col shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="size-9 bg-[#13ec37] rounded-lg flex items-center justify-center text-[#102213]">
            <span className="material-symbols-outlined font-bold">home_pin</span>
          </div>
          <div>
            <h1 className="font-extrabold text-base leading-tight">Dom na Skraju</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Panel Admina</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {NAV.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#13ec37] text-[#102213] font-bold shadow-sm shadow-[#13ec37]/30'
                    : 'text-slate-600 hover:bg-[#13ec37]/10 hover:text-[#102213]'
                }`
              }
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-9 rounded-full bg-[#13ec37]/20 border-2 border-[#13ec37] flex items-center justify-center font-bold text-sm text-[#102213]">
              {user?.name ? getInitials(user.name) : ''}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{user?.name}</p>
              <p className="text-xs text-slate-400">Superadmin</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            Wyloguj
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-h-screen sm:min-h-0 sm:h-screen">
        {/* Top bar */}
        <header className="h-14 sm:h-16 bg-white border-b border-slate-200 flex items-center justify-between gap-3 px-4 sm:px-6 shrink-0">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="sm:hidden size-10 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#13ec37]/20"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="relative flex-1 min-w-0 max-w-sm">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
            <input
              type="text"
              placeholder="Szukaj..."
              className="w-full pl-10 pr-4 py-2 bg-slate-100 rounded-xl text-sm border-transparent focus:border-[#13ec37] focus:ring-2 focus:ring-[#13ec37]/30 outline-none transition-all"
            />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => alert('Notification bell clicked')} className="size-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#13ec37]/20 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="text-right">
              <p className="text-xs font-bold">{user?.name}</p>
              <p className="text-[10px] text-slate-400">Zarządzanie placówką</p>
            </div>
          </div>
        </header>

        {/* Mobile nav overlay */}
        {mobileNavOpen && (
          <>
            <div
              className="sm:hidden fixed inset-0 bg-black/40 z-40"
              onClick={() => setMobileNavOpen(false)}
              aria-hidden
            />
            <aside className="sm:hidden fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-slate-200 z-50 flex flex-col overflow-y-auto">
              <div className="p-4 flex items-center justify-between border-b border-slate-100">
                <span className="font-bold">Menu</span>
                <button onClick={() => setMobileNavOpen(false)} className="size-10 rounded-xl hover:bg-slate-100 flex items-center justify-center">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <nav className="p-3 space-y-0.5">
                {NAV.map(item => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/admin'}
                    onClick={() => setMobileNavOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                        isActive ? 'bg-[#13ec37] text-[#102213] font-bold' : 'text-slate-600 hover:bg-[#13ec37]/10'
                      }`
                    }
                  >
                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </aside>
          </>
        )}

        <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
