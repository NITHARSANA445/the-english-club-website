import { useState } from 'react';
import { ArrowRight, BookOpen, Headphones, Mic, PenLine, Sparkles } from 'lucide-react';
import { VIRTUAL_CLASSROOM_IMAGE, getOutfitSummaryLabel } from '../data/avatars';
import { createEmptyDailyLog, getTodayKey } from '../services/gamification';
import type { AppRoute, ClubState } from '../types';
import { AnimeCharacter } from '../components/AnimeCharacter';
import { SakuraPetal, TinyStar } from '../components/DecorativeMotifs';
import { ProgressBar } from '../components/ProgressBar';

interface VirtualClassroomPageProps {
  state: ClubState;
  onNavigate: (route: AppRoute) => void;
}

const MOTIVATIONAL_NOTES = [
  'Small calm sessions build lasting confidence. Every sentence you practise counts.',
  'Mistakes are friendly stepping stones—even fluent speakers learned one word at a time.',
  'Take a deep breath, read aloud once, and enjoy the cozy rhythm of English today.',
];

const HOTSPOTS: Array<{
  id: string;
  label: string;
  note: string;
  route: AppRoute;
  positionClass: string;
  icon: typeof BookOpen;
}> = [
  {
    id: 'bookshelf',
    label: 'Bookshelf',
    note: 'Reading Practice',
    route: 'reading',
    positionClass: 'top-[40%] left-[8%]',
    icon: BookOpen,
  },
  {
    id: 'chalkboard',
    label: 'Chalkboard',
    note: 'Daily Challenges',
    route: 'challenges',
    positionClass: 'top-[22%] left-[50%]',
    icon: BookOpen,
  },
  {
    id: 'window',
    label: 'Sunny Window',
    note: 'Listening Practice',
    route: 'listening',
    positionClass: 'top-[38%] right-[9%]',
    icon: Headphones,
  },
  {
    id: 'desk-left',
    label: 'Writing Desk',
    note: 'Writing Practice',
    route: 'writing',
    positionClass: 'bottom-[16%] left-[21%]',
    icon: PenLine,
  },
  {
    id: 'desk-right',
    label: 'Speaking Corner',
    note: 'Speaking Practice',
    route: 'speaking',
    positionClass: 'bottom-[16%] right-[18%]',
    icon: Mic,
  },
];

export function VirtualClassroomPage({ state, onNavigate }: VirtualClassroomPageProps) {
  const [imgError, setImgError] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);
  const todayLog = state.dailyLogs[getTodayKey()] ?? createEmptyDailyLog(getTodayKey());
  const goalPercent = Math.min(
    100,
    Math.round((todayLog.minutesCompleted / Math.max(1, state.profile.dailyGoalMinutes)) * 100),
  );

  return (
    <div className="space-y-6 club-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--club-accent)] mb-1">
            <SakuraPetal className="w-4 h-4" />
            <span>Interactive Anime Study Room · Club Room 2B</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
            Virtual Classroom
          </h1>
          <p className="text-sm text-[var(--club-ink-muted)] mt-1">
            Tap any station around {state.character.characterName}’s classroom to open that practice room.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('avatar')}
          className="club-button-secondary inline-flex items-center gap-2 px-4 py-2 text-sm whitespace-nowrap"
        >
          <Sparkles size={15} />
          <span>Change Outfit</span>
        </button>
      </div>

      {/* Interactive Classroom Scene */}
      <section className="relative rounded-[1.75rem] overflow-hidden border-2 border-[var(--club-border)] bg-[var(--club-surface-soft)] shadow-[var(--club-shadow)]">
        <div className="relative aspect-[16/9] min-h-[290px] w-full">
          {!imgError ? (
            <img
              src={VIRTUAL_CLASSROOM_IMAGE}
              alt="Cozy pastel anime English club classroom with chalkboard, bookshelf, sunny window, plants, and wooden study desks"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#F7DCE5] via-[#FFF8F0] to-[#E9E0F5] flex items-center justify-center">
              <Sparkles size={40} className="text-[var(--club-accent)] opacity-60" />
            </div>
          )}

          {/* Subtle bottom scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--club-ink)]/35 via-transparent to-transparent pointer-events-none" />

          {/* Live Chalkboard Mission Overlay */}
          <div className="hidden md:flex flex-col items-center justify-center text-center pointer-events-none absolute top-[29%] left-[31%] right-[31%] h-[28%] px-4 text-[#FBF8F0]">
            <span className="text-[11px] font-medium tracking-wide opacity-90">
              Today’s Club Mission
            </span>
            <p className="font-display text-sm lg:text-lg font-semibold leading-snug mt-1 drop-shadow-sm">
              Complete two English activities
            </p>
            <span className="mt-1 text-xs font-mono-num opacity-95">
              {Math.min(todayLog.activitiesCompleted, 2)} / 2 completed
            </span>
          </div>

          {/* Your Dressed-Up Full-Body Anime Character Standing Inside the Classroom! */}
          <button
            type="button"
            onClick={() => onNavigate('avatar')}
            title="Click to customise your character outfit"
            className="hidden sm:block absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[15%] max-w-[140px] min-w-[82px] aspect-[240/340] drop-shadow-[0_10px_14px_rgba(73,59,59,0.28)] hover:-translate-y-1 transition-transform cursor-pointer"
          >
            <AnimeCharacter character={state.character} variant="full" showBackground={false} />
          </button>

          {/* Interactive Clickable Station Cards */}
          <div className="hidden sm:block">
            {HOTSPOTS.map((spot) => {
              const Icon = spot.icon;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onNavigate(spot.route)}
                  className={`absolute ${spot.positionClass} -translate-x-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-[var(--club-ink)] border-[1.5px] border-[var(--club-border-strong)] hover:border-[var(--club-accent)] rounded-2xl px-3 py-2 shadow-md transition-all hover:scale-105 flex items-center gap-2 text-left`}
                >
                  <span className="w-7 h-7 rounded-lg bg-[var(--club-surface-soft)] text-[var(--club-accent)] flex items-center justify-center shrink-0">
                    {spot.id === 'chalkboard' ? <TinyStar className="w-3.5 h-3.5" /> : <Icon size={14} />}
                  </span>
                  <span className="leading-tight whitespace-nowrap">
                    <span className="block text-xs font-semibold">{spot.label}</span>
                    <span className="block text-[10px] text-[var(--club-ink-muted)]">{spot.note}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Character Nameplate inside room */}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm border border-[var(--club-border)] rounded-2xl px-3.5 py-2 shadow-md">
            <div className="text-xs font-semibold text-[var(--club-ink)]">
              {state.character.characterName} · {state.profile.displayName}
            </div>
            <div className="text-[10px] text-[var(--club-ink-muted)]">
              {getOutfitSummaryLabel(state.character)}
            </div>
          </div>
        </div>

        {/* Mobile Classroom View with Character + Stations */}
        <div className="sm:hidden p-4 bg-[var(--club-surface)] border-t border-[var(--club-border)] space-y-4">
          <div className="flex items-center gap-4 p-3 rounded-2xl bg-[var(--club-surface-soft)]/60 border border-[var(--club-border)]">
            <div className="w-20 aspect-[240/340] shrink-0">
              <AnimeCharacter character={state.character} variant="full" showBackground={false} />
            </div>
            <div className="min-w-0">
              <div className="font-display text-base font-semibold text-[var(--club-ink)]">
                {state.character.characterName}
              </div>
              <div className="text-xs text-[var(--club-ink-muted)]">
                {getOutfitSummaryLabel(state.character)}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('avatar')}
                className="mt-2 text-xs font-semibold text-[var(--club-accent)] hover:underline"
              >
                Open Character Studio →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => onNavigate(spot.route)}
                className="p-3 rounded-xl bg-[var(--club-canvas)] border border-[var(--club-border)] text-left"
              >
                <div className="text-xs font-semibold text-[var(--club-ink)]">{spot.label}</div>
                <div className="text-[11px] text-[var(--club-ink-muted)]">{spot.note}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Classroom Companion Cards */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-5 club-card p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[var(--club-ink)]">
            Today’s Study Progress
          </h2>
          <ProgressBar
            value={goalPercent}
            label="Daily classroom study progress"
            tone={goalPercent >= 100 ? 'sage' : 'accent'}
          />
          <p className="text-xs text-[var(--club-ink-muted)]">
            You have completed{' '}
            <strong className="font-mono-num text-[var(--club-ink)]">
              {todayLog.activitiesCompleted}
            </strong>{' '}
            {todayLog.activitiesCompleted === 1 ? 'activity' : 'activities'} and earned{' '}
            <strong className="font-mono-num text-[var(--club-ink)]">{todayLog.xpEarned} XP</strong> today.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('listening')}
            className="club-button-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap"
          >
            <span>Enter Practice Rooms</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="md:col-span-7 club-card-lavender washi-tape p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[var(--club-accent)] mb-2">
              Note on the Study Board
            </div>
            <p className="font-display text-lg sm:text-xl text-[var(--club-ink)] leading-relaxed">
              “{MOTIVATIONAL_NOTES[noteIndex]}”
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--club-border)]">
            <span className="text-xs text-[var(--club-ink-muted)]">
              Shared multiplayer classrooms are planned for a future update.
            </span>
            <button
              type="button"
              onClick={() => setNoteIndex((prev) => (prev + 1) % MOTIVATIONAL_NOTES.length)}
              className="text-xs font-semibold text-[var(--club-accent)] hover:underline whitespace-nowrap"
            >
              Next note
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
