import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Book, PenLine, HelpCircle, AlertTriangle, Flame,
} from 'lucide-react';
import type { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
}

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/lessons', label: 'Lessons', icon: BookOpen },
  { to: '/vocabulary', label: 'Vocabulary', icon: Book },
  { to: '/writing', label: 'Writing Lab', icon: PenLine },
  { to: '/quiz', label: 'Quiz', icon: HelpCircle },
  { to: '/mistakes', label: 'Common Mistakes', icon: AlertTriangle },
];

export default function Layout({ progress }: Props) {
  const level = Math.floor(progress.xp / 200) + 1;
  const xpInLevel = progress.xp % 200;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-white border-r border-gray-100 fixed inset-y-0">
        {/* Logo */}
        <div className="flex items-center gap-2 px-5 py-5 border-b border-gray-100">
          <span className="text-2xl">🇬🇧</span>
          <div>
            <div className="font-bold text-gray-900 text-sm leading-tight">English Master</div>
            <div className="text-xs text-gray-400">for Romanian speakers</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* XP / Streak */}
        <div className="px-4 py-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Flame size={16} className="text-orange-500" />
              <span className="text-sm font-medium text-gray-700">{progress.streak} day streak</span>
            </div>
            <span className="text-xs font-semibold text-primary-600">Lv {level}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div
              className="bg-primary-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(xpInLevel / 200) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">{progress.xp} XP total</p>
        </div>
      </aside>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex z-50">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center py-2 text-xs font-medium transition-colors ${
                isActive ? 'text-primary-600' : 'text-gray-400'
              }`
            }
          >
            <Icon size={20} />
            <span className="mt-0.5 leading-none">{label.split(' ')[0]}</span>
          </NavLink>
        ))}
      </nav>

      {/* Main content */}
      <main className="flex-1 md:ml-60 pb-16 md:pb-0">
        <Outlet />
      </main>
    </div>
  );
}
