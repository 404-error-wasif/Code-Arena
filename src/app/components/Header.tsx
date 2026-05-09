import React from 'react';
import { Link, useLocation } from 'react-router';
import { Code2, Moon, Sun, User, Bell } from 'lucide-react';
import { currentUser } from '../data/mockData';

export function Header() {
  const location = useLocation();
  const [isDark, setIsDark] = React.useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/problems', label: 'Problemset' },
    { path: '/contests', label: 'Contests' },
    { path: '/leaderboard', label: 'Leaderboard' },
    { path: '/submissions', label: 'Submissions' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            aria-label="CodeArena Home"
          >
            <Code2 className="h-8 w-8 text-[#1E56A0]" aria-hidden="true" />
            <span className="text-xl font-bold text-[#1E56A0]">CodeArena</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive(item.path)
                    ? 'bg-[#1E56A0] text-white'
                    : 'text-foreground hover:bg-muted'
                }`}
                aria-current={isActive(item.path) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md hover:bg-muted transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              className="p-2 rounded-md hover:bg-muted transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-[#FF6B6B] rounded-full" aria-label="Unread notifications"></span>
            </button>

            <Link
              to="/dashboard"
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors"
              aria-label={`User profile: ${currentUser.username}`}
            >
              <User className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline font-medium">{currentUser.username}</span>
              <span
                className="hidden sm:inline text-sm text-muted-foreground"
                aria-label={`Rating: ${currentUser.rating}`}
              >
                ({currentUser.rating})
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}