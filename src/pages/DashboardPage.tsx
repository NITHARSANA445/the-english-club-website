import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck2,
  DoorOpen,
  Flame,
  Headphones,
  Mic,
  PenLine,
  Sparkles,
  Star,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { getOutfitSummaryLabel } from '../data/avatars';
import { LISTENING_LESSONS } from '../data/listening';
import { READING_PASSAGES } from '../data/reading';
import { SPEAKING_PROMPTS } from '../data/speaking';
import { WRITING_PROMPTS } from '../data/writing';
import {
  createEmptyDailyLog,
  getGreeting,
  getLastSevenDaysStats,
  getLevelInfo,
  getLevelProgressPercent,
  getTodayKey,
} from '../services/gamification';
import type { AppRoute, ClubState, SkillCategory } from '../types';
import { AvatarDisplay } from '../components/AvatarDisplay';
import { SakuraPetal, TinyFlower, TinyStar } from '../components/DecorativeMotifs';
import { ProgressBar } from '../components/ProgressBar';
import { WeeklyChart } from '../components/WeeklyChart';

interface DashboardPageProps {
  state: ClubState;
  onNavigate: (route: AppRoute) => void;
}

export function DashboardPage({ state, onNavigate }: DashboardPageProps) {
  const todayKey = getTodayKey();
  const todayLog = state.dailyLogs[todayKey] ?? createEmptyDailyLog(todayKey);
  const greeting = getGreeting();
  const levelInfo = getLevelInfo(state.xp);
  const levelPercent = getLevelProgressPercent(state.xp);
  const goalPercent = Math.min(
    100,
    Math.round((todayLog.minutesCompleted / Math.max(1, state.profile.dailyGoalMinutes)) * 100),
  );
  const weeklyStats = getLastSevenDaysStats(state);

  const countCompletedUnique = (skill: SkillCategory, total: number) => {
    const doneIds = new Set(
      state.completedActivities
        .filter((a) => a.skill === skill)
        .map((a) => a.title),
    );
    return { done: Math.min(doneIds.size, total), total };
  };

  const listeningStats = countCompletedUnique('listening', LISTENING_LESSONS.length);
  const speakingStats = countCompletedUnique('speaking', SPEAKING_PROMPTS.length);
  const readingStats = countCompletedUnique('reading', READING_PASSAGES.length);
  const writingStats = countCompletedUnique('writing', WRITING_PROMPTS.length);

  const recentBadges = ACHIEVEMENTS.filter((a) => state.unlockedAchievementIds.includes(a.id)).slice(0, 4);

  const activityCards: Array<{
    route: AppRoute;
    title: string;
    description: string;
    progressLabel: string;
    progressPercent: number;
    icon: typeof Headphones;
    cardStyle: string;
    iconBg: string;
  }> = [
    {
      route: 'listening',
      title: 'Listening Practice',
      description: 'Short spoken stories with replay controls and comprehension checks.',
      progressLabel: `${listeningStats.done} of ${listeningStats.total} lessons completed`,
      progressPercent: (listeningStats.done / listeningStats.total) * 100,
      icon: Headphones,
      cardStyle: 'club-card-soft',
      iconBg: '#FFFFFF',
    },
    {
      route: 'speaking',
      title: 'Speaking Practice',
      description: 'Conversation prompts, sentence repetition, and voice or text practice.',
      progressLabel: `${speakingStats.done} of ${speakingStats.total} prompts completed`,
      progressPercent: (speakingStats.done / speakingStats.total) * 100,
      icon: Mic,
      cardStyle: 'club-card-lavender',
      iconBg: '#FFFFFF',
    },
    {
      route: 'reading',
      title: 'Reading Practice',
      description: 'Cozy passages with highlighted vocabulary and reading quizzes.',
      progressLabel: `${readingStats.done} of ${readingStats.total} stories completed`,
      progressPercent: (readingStats.done / readingStats.total) * 100,
      icon: BookOpen,
      cardStyle: 'club-card-peach',
      iconBg: '#FFFFFF',
    },
    {
      route: 'writing',
      title: 'Writing Practice',
      description: 'Guided paragraphs, sentence correction, and clear writing feedback.',
      progressLabel: `${writingStats.done} of ${writingStats.total} prompts completed`,
      progressPercent: (writingStats.done / writingStats.total) * 100,
      icon: PenLine,
      cardStyle: 'bg-gradient-to-br from-[#EAF4F0] to-[#FFFFFF] border-[1.5px] border-[var(--club-border)] rounded-[1.5rem] shadow-[var(--club-shadow-soft)]',
      iconBg: '#FFFFFF',
    },
  ];

  const missionDone = Math.min(todayLog.activitiesCompleted, 2);

  return (
    <div className="space-y-8 club-enter">
      {/* Cozy Anime Study-Room Welcome Banner */}
      <section className="relative overflow-hidden rounded-[2rem] border-2 border-[var(--club-border)] bg-gradient-to-br from-[#F7DCE5] via-[#FFF8F0] to-[#E9E0F5] p-6 sm:p-8 shadow-[var(--club-shadow)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--club-accent)]">
              <SakuraPetal className="w-4 h-4" />
              <span>{state.profile.level} · {levelInfo.title} · Saved locally</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--club-ink)] leading-tight">
              {greeting}, {state.profile.displayName}!
            </h1>
            <p className="text-sm sm:text-[15px] text-[var(--club-ink-muted)] max-w-lg leading-relaxed">
              Learn a little. Grow a lot. Speak confidently. Your cozy desk is all set with today’s short English lessons.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('classroom')}
                className="club-button-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
              >
                <DoorOpen size={17} />
                <span>Enter Classroom</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('avatar')}
                className="club-button-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap"
              >
                <Sparkles size={16} />
                <span>Dress Up Character</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('challenges')}
                className="club-button-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap"
              >
                <CalendarCheck2 size={16} />
                <span>Daily Missions</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col items-center md:items-end gap-2">
            <button
              type="button"
              onClick={() => onNavigate('avatar')}
              aria-label="Open Character Studio"
              className="group relative flex flex-col items-center"
            >
              <AvatarDisplay
                character={state.character}
                size="full"
                variant="full"
                className="w-40 sm:w-44 group-hover:-translate-y-1 transition-transform duration-200"
              />
              <span className="mt-2 text-xs font-semibold text-[var(--club-ink)]">
                {state.character.characterName}
              </span>
              <span className="text-[11px] text-[var(--club-ink-muted)]">
                {getOutfitSummaryLabel(state.character)}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Core Metrics Strip — varied pastel stationery surfaces */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="club-card p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--club-ink-muted)] mb-1">
            <span>Daily Progress</span>
            <TinyFlower className="w-4 h-4" />
          </div>
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <span className="font-mono-num text-2xl font-semibold text-[var(--club-ink)]">
              {todayLog.minutesCompleted} / {state.profile.dailyGoalMinutes}
            </span>
            <span className="text-xs text-[var(--club-ink-muted)]">min today</span>
          </div>
          <ProgressBar value={goalPercent} label="Daily goal completion" tone={goalPercent >= 100 ? 'sage' : 'accent'} />
        </div>

        <div className="club-card-lavender p-5">
          <div className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">Total XP</div>
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <span className="font-mono-num text-2xl font-semibold text-[var(--club-ink)]">
              {state.xp}
            </span>
            <span className="text-xs text-[var(--club-ink-muted)] flex items-center gap-1">
              <Star size={12} className="text-[var(--club-gold)]" fill="#F2CA69" />
              {levelInfo.nextXp ? `${levelInfo.nextXp - state.xp} to next` : 'Top level'}
            </span>
          </div>
          <ProgressBar value={levelPercent} label="XP toward next level" tone="gold" />
        </div>

        <div className="club-card-peach p-5">
          <div className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">Current Streak</div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-mono-num text-2xl font-semibold text-[var(--club-ink)]">
              {state.streakDays}
            </span>
            <span className="text-sm text-[var(--club-ink-muted)] inline-flex items-center gap-1">
              <Flame size={15} className="text-[var(--club-accent)]" />
              {state.streakDays === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p className="text-xs text-[var(--club-ink-muted)]">
            {state.streakDays === 0
              ? 'Finish one lesson today to start your streak.'
              : 'Lovely rhythm! Keep practising gently.'}
          </p>
        </div>

        <div className="club-card-soft washi-tape p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--club-accent)] mb-1">
              <span>Daily Mission</span>
              <TinyStar className="w-3.5 h-3.5" />
            </div>
            <p className="text-sm font-semibold text-[var(--club-ink)]">
              Complete two English activities today.
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-[var(--club-ink-muted)]">
            <span className="font-mono-num font-semibold text-[var(--club-ink)]">
              {missionDone} / 2 done
            </span>
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="font-semibold text-[var(--club-accent)] hover:underline"
            >
              View all →
            </button>
          </div>
        </div>
      </section>

      {/* Today's Four Activities */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)]">
            Today’s Activities
          </h2>
          <span className="text-xs text-[var(--club-ink-muted)]">
            Total completed lessons:{' '}
            <strong className="font-mono-num text-[var(--club-ink)]">
              {state.completedActivities.length}
            </strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activityCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.route}
                className={`${card.cardStyle} p-6 flex flex-col justify-between gap-5 hover:border-[var(--club-accent)] transition-all`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border border-[var(--club-border)] text-[var(--club-accent)] shrink-0 shadow-sm"
                      style={{ backgroundColor: card.iconBg }}
                    >
                      <Icon size={21} />
                    </div>
                    <span className="text-xs font-mono-num font-semibold text-[var(--club-ink-muted)]">
                      {Math.round(card.progressPercent)}%
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[var(--club-ink)] mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--club-ink-muted)] leading-relaxed mb-4">
                    {card.description}
                  </p>
                  <ProgressBar value={card.progressPercent} label={card.progressLabel} heightClass="h-2" />
                  <p className="mt-2 text-xs text-[var(--club-ink-muted)]">{card.progressLabel}</p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(card.route)}
                    className="club-button-primary inline-flex items-center gap-2 px-4 py-2 text-sm whitespace-nowrap"
                  >
                    <span>Start Practice</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Weekly Chart & Recent Achievements */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 club-card p-6">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="font-display text-xl font-semibold text-[var(--club-ink)]">
              Weekly Progress
            </h2>
            <span className="text-xs text-[var(--club-ink-muted)]">Last 7 days</span>
          </div>
          <p className="text-xs text-[var(--club-ink-muted)] mb-2">
            Minutes logged from your completed lessons on this device.
          </p>
          <WeeklyChart days={weeklyStats} dailyGoalMinutes={state.profile.dailyGoalMinutes} />
        </div>

        <div className="lg:col-span-5 club-card p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-xl font-semibold text-[var(--club-ink)]">
              Recent Achievements
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('achievements')}
              className="text-xs font-semibold text-[var(--club-accent)] hover:underline whitespace-nowrap"
            >
              View badges
            </button>
          </div>

          {recentBadges.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-[var(--club-surface-soft)]/50 border border-[var(--club-border)]">
              <Award size={28} className="text-[var(--club-accent)] mb-2 opacity-85" />
              <p className="text-sm font-semibold text-[var(--club-ink)] mb-1">
                Your badge shelf is waiting
              </p>
              <p className="text-xs text-[var(--club-ink-muted)] max-w-xs">
                Finish your first listening, speaking, reading, or writing activity to unlock the First Lesson badge.
              </p>
            </div>
          ) : (
            <ul className="space-y-3 flex-1">
              {recentBadges.map((badge) => (
                <li
                  key={badge.id}
                  className="p-3.5 rounded-2xl bg-[var(--club-surface-soft)]/60 border border-[var(--club-border)] flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[var(--club-border)] flex items-center justify-center text-[var(--club-gold)] shrink-0">
                    <Award size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--club-ink)]">{badge.title}</div>
                    <div className="text-xs text-[var(--club-ink-muted)]">{badge.description}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
