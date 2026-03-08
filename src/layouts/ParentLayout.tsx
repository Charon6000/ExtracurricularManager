import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLogout } from '../hooks/useLogout';
import { getInitials } from '../utils/getInitials';

const NAV = [
  { label: 'Dashboard', icon: 'dashboard', path: '/parent' },
  { label: 'Grafik', icon: 'calendar_month', path: '/parent/schedule' },
  { label: 'Zajęcia', icon: 'auto_stories', path: '/parent/classes' },
  { label: 'Frekwencja', icon: 'bar_chart', path: '/parent/attendance' },
  { label: 'Ogłoszenia', icon: 'campaign', path: '/parent/announcements' },
  { label: 'Forum', icon: 'forum', path: '/parent/forum' },
  { label: 'Kontakt', icon: 'chat_bubble', path: '/parent/contact' },
  { label: 'Ustawienia', icon: 'settings', path: '/parent/alert-settings' },
];

const BOTTOM_NAV = [
  { label: 'Home', icon: 'dashboard', path: '/parent' },
  { label: 'Grafik', icon: 'calendar_today', path: '/parent/schedule' },
  { label: 'Ogłoszenia', icon: 'campaign', path: '/parent/announcements' },
  { label: 'Profil', icon: 'person', path: '/parent/alert-settings' },
];

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const handleLogout = useLogout();

  return (
    <div className="min-h-screen bg-[#f6f8f6] flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-[#13ec37]/10 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 sm:px-5 md:px-6 lg:px-10 bg-[#f6f8f6]/90 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="size-8 bg-[#13ec37] rounded flex items-center justify-center text-[#102213]">
            <span className="material-symbols-outlined font-bold text-lg">home_pin</span>
          </div>
          <h2 className="text-base font-bold tracking-tight">Dom na Skraju</h2>
        </div>
        <div className="flex items-center gap-3">
          <nav className="hidden md:flex items-center gap-6">
            {NAV.slice(0, 4).map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/parent'}
                className={({ isActive }) =>
                  `text-sm font-medium flex items-center gap-1 transition-colors ${isActive ? 'text-[#13ec37]' : 'text-slate-600 hover:text-[#13ec37]'}`
                }
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-sm text-slate-500 hover:text-red-500 transition-colors"
            title="Wyloguj"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
          </button>
          <div className="hidden sm:flex size-9 rounded-full bg-[#13ec37]/20 border-2 border-[#13ec37] items-center justify-center font-bold text-sm text-[#102213]">
            {user?.name ? getInitials(user.name) : ''}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-20 md:pb-0">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-[#13ec37]/10 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 flex justify-around items-center z-50">
        {BOTTOM_NAV.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/parent'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 ${isActive ? 'text-[#13ec37]' : 'text-slate-400'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`p-1 rounded-full ${isActive ? 'bg-[#13ec37]/20' : ''}`}>
                  <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>{item.icon}</span>
                </div>
                <span className="text-[10px] font-bold uppercase">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
