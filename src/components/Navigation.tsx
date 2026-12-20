import { useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarCheck2,
  DoorOpen,
  Headphones,
  LayoutDashboard,
  Menu,
  Mic,
  PenLine,
  Settings,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import type { AppRoute, CharacterSettings, StudentProfile } from '../types';
import { getLevelInfo } from '../services/gamification';
import { AvatarDisplay } from './AvatarDisplay';
import { ClubLogo } from './ClubLogo';

interface NavigationProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  profile: StudentProfile;
  character: CharacterSettings;
  xp: number;
}

interface NavGroup {
  label: string;
  items: Array<{ route: AppRoute; label: string; icon: typeof LayoutDashboard }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Study Desk',
    items: [
      { route: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { route: 'challenges', label: 'Daily Challenges', icon: CalendarCheck2 },
      { route: 'classroom', label: 'Virtual Classroom', icon: DoorOpen },
    ],
  },
  {
    label: 'English Practice',
    items: [
      { route: 'listening', label: 'Listening', icon: Headphones },
      { route: 'speaking', label: 'Speaking', icon: Mic },
      { route: 'reading', label: 'Reading', icon: BookOpen },
      { route: 'writing', label: 'Writing', icon: PenLine },
    ],
  },
  {
    label: 'Club Life',
    items: [
      { route: 'avatar', label: 'Character Studio', icon: Sparkles },
      { route: 'achievements', label: 'Achievements', icon: Award },
      { route: 'leaderboard', label: 'Leaderboard', icon: Trophy },
      { route: 'settings', label: 'Profile & Settings', icon: Settings },
    ],
  },
];

export function Navigation({
  activeRoute,
  onNavigate,
  profile,
  character,
  xp,
}: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const levelInfo = getLevelInfo(xp);

  const handleSelect = (route: AppRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-[var(--club-surface)] border-r border-[var(--club-border)] px-4 py-6 overflow-y-auto">
        <button
          type="button"
          onClick={() => handleSelect('welcome')}
          className="text-left px-2 mb-6 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-lg"
          aria-label="Go to welcome page"
        >
          <ClubLogo compact />
        </button>

        {/* Mini student profile card */}
        <button
          type="button"
          onClick={() => handleSelect('settings')}
          className="flex items-center gap-3 p-3 mb-6 rounded-2xl bg-[var(--club-surface-soft)] border border-[var(--club-border)] text-left hover:border-[var(--club-accent)] transition-colors"
        >
          <AvatarDisplay character={character} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-sm text-[var(--club-ink)] truncate">
              {profile.displayName}
            </div>
            <div className="text-xs text-[var(--club-ink-muted)] truncate">
              {levelInfo.title} · <span className="font-mono-num">{xp} XP</span>
            </div>
          </div>
        </button>

        <nav aria-label="Primary navigation" className="flex-1 space-y-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-2 text-[11px] font-semibold tracking-wide text-[var(--club-ink-muted)]">
                {group.label}
              </div>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeRoute === item.route;
                  return (
                    <li key={item.route}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item.route)}
                        aria-current={active ? 'page' : undefined}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[var(--club-accent-soft)] text-[var(--club-accent)] font-semibold'
                            : 'text-[var(--club-ink-muted)] hover:bg-[var(--club-surface-soft)] hover:text-[var(--club-ink)]'
                        }`}
                      >
                        <Icon size={18} className="shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-6 pt-4 border-t border-[var(--club-border)] px-2 text-[11px] text-[var(--club-ink-muted)] leading-relaxed">
          Saved locally on this device. Cloud sync ready for future Firebase accounts.
        </div>
      </aside>

      {/* Mobile Compact Top Header (< 15% viewport height) */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between gap-3 px-4 h-14 bg-[var(--club-surface)]/95 backdrop-blur-sm border-b border-[var(--club-border)]">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="text-left focus-visible:outline-2 rounded-lg shrink-0"
          aria-label="Go to dashboard"
        >
          <ClubLogo compact />
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('settings')}
            aria-label="Open profile and settings"
            className="rounded-full"
          >
            <AvatarDisplay character={character} size="xs" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="w-11 h-11 rounded-xl flex items-center justify-center border border-[var(--club-border)] bg-[var(--club-surface)] text-[var(--club-ink)]"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="flex-1 bg-[var(--club-ink)]/30 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="w-[min(300px,84vw)] h-full bg-[var(--club-surface)] border-l border-[var(--club-border)] flex flex-col p-4 overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <ClubLogo compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--club-ink)] hover:bg-[var(--club-surface-soft)]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-3 p-3 mb-5 rounded-2xl bg-[var(--club-surface-soft)] border border-[var(--club-border)]">
              <AvatarDisplay character={character} size="sm" />
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate text-[var(--club-ink)]">
                  {profile.displayName}
                </div>
                <div className="text-xs text-[var(--club-ink-muted)] truncate">
                  {levelInfo.title} · <span className="font-mono-num">{xp} XP</span>
                </div>
              </div>
            </div>

            <nav aria-label="Mobile navigation" className="space-y-5 flex-1">
              {NAV_GROUPS.map((group) => (
                <div key={group.label}>
                  <div className="px-3 mb-1.5 text-[11px] font-semibold text-[var(--club-ink-muted)]">
                    {group.label}
                  </div>
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = activeRoute === item.route;
                      return (
                        <li key={item.route}>
                          <button
                            type="button"
                            onClick={() => handleSelect(item.route)}
                            className={`w-full flex items-center gap-3 px-3 min-h-[44px] rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                              active
                                ? 'bg-[var(--club-accent-soft)] text-[var(--club-accent)] font-semibold'
                                : 'text-[var(--club-ink-muted)] hover:bg-[var(--club-surface-soft)] hover:text-[var(--club-ink)]'
                            }`}
                          >
                            <Icon size={18} className="shrink-0" />
                            <span>{item.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="mt-6 pt-3 border-t border-[var(--club-border)]">
              <button
                type="button"
                onClick={() => handleSelect('welcome')}
                className="w-full py-2.5 text-sm font-medium text-[var(--club-ink-muted)] hover:text-[var(--club-accent)]"
              >
                Back to Welcome Page
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
