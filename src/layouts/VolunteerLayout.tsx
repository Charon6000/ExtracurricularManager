import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLogout } from '../hooks/useLogout';
import { getInitials } from '../utils/getInitials';

const NAV = [
  { label: 'Dashboard', icon: 'dashboard', path: '/volunteer' },
  { label: 'Uczniowie', icon: 'school', path: '/volunteer/students' },
  { label: 'Zajęcia', icon: 'auto_stories', path: '/volunteer/classes' },
  { label: 'Grafik', icon: 'calendar_month', path: '/volunteer/schedule' },
  { label: 'Raporty', icon: 'description', path: '/volunteer/reports' },
  { label: 'Ogłoszenia', icon: 'campaign', path: '/volunteer/announcements' },
  { label: 'Wiadomości', icon: 'chat', path: '/volunteer/messages' },
  { label: 'Forum', icon: 'forum', path: '/volunteer/forum' },
];

const BOTTOM_NAV = [
  { label: 'Dashboard', icon: 'dashboard', path: '/volunteer' },
  { label: 'Grafik', icon: 'calendar_month', path: '/volunteer/schedule' },
  { label: 'Kontakt', icon: 'chat_bubble', path: '/volunteer/messages' },
  { label: 'Opcje', icon: 'settings', path: '/volunteer/settings' },
];

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const handleLogout = useLogout();

  return (
    <div className="min-h-screen bg-[#f6f8f6] flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3 sm:px-5 md:px-6 lg:px-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="size-8 bg-[#13ec37] rounded flex items-center justify-center text-[#102213]">
            <span className="material-symbols-outlined">volunteer_activism</span>
          </div>
          <h2 className="text-base sm:text-lg lg:text-xl font-bold tracking-tight truncate">Portal Wolontariusza</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-6 mr-4">
            {NAV.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/volunteer'}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${isActive ? 'text-[#13ec37]' : 'hover:text-[#13ec37] text-slate-600'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <button onClick={() => alert('Notification bell clicked')} className="size-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-[#13ec37]/20 transition-colors">
            <span className="material-symbols-outlined text-slate-700">notifications</span>
          </button>
          <button
            onClick={handleLogout}
            className="hidden md:flex size-10 rounded-full bg-slate-100 items-center justify-center hover:bg-red-100 text-slate-600 hover:text-red-500 transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
          </button>
          <div className="size-10 rounded-full bg-[#13ec37]/30 border-2 border-[#13ec37] flex items-center justify-center font-bold text-sm text-[#102213]">
            {user?.name ? getInitials(user.name) : ''}
          </div>
        </div>
      </header>

      <main className="flex-1 pb-20 md:pb-0">
        {children}
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-100 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 flex justify-around items-center z-50">
        {BOTTOM_NAV.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/volunteer'}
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
