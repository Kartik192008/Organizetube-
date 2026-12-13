import { useState } from 'react';
import { Search, LogOut, Calendar, Target, School, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

type HeaderProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onHome: () => void;
  user: { email?: string | null; user_metadata?: { full_name?: string | null; avatar_url?: string | null } } | null;
  onSignOut: () => void;
  onCalendar: () => void;
  onOkSchool: () => void;
  onSeason: () => void;
};

export default function Header({
  query,
  onQueryChange,
  onHome,
  user,
  onSignOut,
  onCalendar,
  onOkSchool,
  onSeason,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (fn: () => void) => {
    fn();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-primary-200 bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-3">
          {/* Logo & Desktop Nav */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleNavClick(onHome)}
              className="group flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80"
              aria-label="Organizer home"
            >
              <img src="/logo.png?v=2" alt="Organizer" className="h-8 w-8 object-contain" />
              <span className="font-display text-2xl leading-none text-primary-900">
                organizer
                <span className="text-accent-500">.</span>
              </span>
            </button>

            <nav className="hidden items-center gap-5 md:flex">
              <button
                type="button"
                onClick={onHome}
                className="border-b-2 border-accent-500 pb-1 text-sm font-semibold text-primary-900"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={onCalendar}
                className="flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-900"
              >
                <Calendar className="h-4 w-4" />
                Calendar
              </button>
              <button
                type="button"
                onClick={onSeason}
                className="flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-900"
              >
                <Target className="h-4 w-4" />
                Season
              </button>
              <button
                type="button"
                onClick={onOkSchool}
                className="flex items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-900"
              >
                <School className="h-4 w-4" />
                OkSchool
              </button>
            </nav>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden flex-1 max-w-xs items-center gap-2 md:flex">
            <label className="relative w-full">
              <span className="sr-only">Search your courses</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Search your courses..."
                className="h-9 w-full border border-primary-200 bg-primary-50 pl-9 pr-3 text-sm text-primary-900 placeholder:text-primary-400 transition-colors focus:border-primary-900 focus:bg-surface focus:outline-none"
              />
            </label>
          </div>

          {/* Right Action Items */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-medium text-primary-900">
                    {user.user_metadata?.full_name ?? user.email?.split('@')[0] ?? 'User'}
                  </span>
                  <span className="text-xs text-primary-500">{user.email}</span>
                </div>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-200 text-primary-600 transition-colors hover:bg-primary-100"
                  aria-label="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : null}

            {/* Mobile hamburger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded border border-primary-200 text-primary-600 transition-colors hover:bg-primary-100 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar (always visible under logo on mobile) */}
        <div className="pt-2 pb-1 md:hidden">
          <label className="relative block w-full">
            <span className="sr-only">Search your courses</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search your courses..."
              className="h-9 w-full rounded border border-primary-200 bg-primary-50 pl-9 pr-3 text-sm text-primary-900 placeholder:text-primary-400 transition-colors focus:border-primary-900 focus:bg-surface focus:outline-none"
            />
          </label>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileMenuOpen && (
          <nav className="flex flex-col gap-2 border-t border-primary-200 py-3 md:hidden">
            <button
              type="button"
              onClick={() => handleNavClick(onHome)}
              className="flex items-center gap-2 rounded px-3 py-2 text-left text-sm font-semibold text-primary-900 hover:bg-primary-100"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onCalendar)}
              className="flex items-center gap-2 rounded px-3 py-2 text-left text-sm font-semibold text-primary-600 hover:bg-primary-100 hover:text-primary-900"
            >
              <Calendar className="h-4 w-4" />
              Calendar
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onSeason)}
              className="flex items-center gap-2 rounded px-3 py-2 text-left text-sm font-semibold text-primary-600 hover:bg-primary-100 hover:text-primary-900"
            >
              <Target className="h-4 w-4" />
              Season
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onOkSchool)}
              className="flex items-center gap-2 rounded px-3 py-2 text-left text-sm font-semibold text-primary-600 hover:bg-primary-100 hover:text-primary-900"
            >
              <School className="h-4 w-4" />
              OkSchool
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
