import { ACHIEVEMENTS } from '../data/achievements';
import type { ClubLevelInfo, ClubState, DailyChallengeTemplate, DailyLog } from '../types';

export const CLUB_LEVELS: ClubLevelInfo[] = [
  { levelNumber: 1, title: 'New Student', minXp: 0, nextXp: 120 },
  { levelNumber: 2, title: 'Curious Learner', minXp: 120, nextXp: 300 },
  { levelNumber: 3, title: 'Active Student', minXp: 300, nextXp: 550 },
  { levelNumber: 4, title: 'Confident Speaker', minXp: 550, nextXp: 900 },
  { levelNumber: 5, title: 'English Star', minXp: 900, nextXp: null },
];

export function getTodayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayKey(date: Date = new Date()): string {
  const copy = new Date(date);
  copy.setDate(copy.getDate() - 1);
  return getTodayKey(copy);
}

export function getGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function getLevelInfo(xp: number): ClubLevelInfo {
  for (let i = CLUB_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= CLUB_LEVELS[i].minXp) {
      return CLUB_LEVELS[i];
    }
  }
  return CLUB_LEVELS[0];
}

export function getLevelProgressPercent(xp: number): number {
  const level = getLevelInfo(xp);
  if (level.nextXp === null) return 100;
  const span = level.nextXp - level.minXp;
  if (span <= 0) return 100;
  return Math.min(100, Math.max(0, Math.round(((xp - level.minXp) / span) * 100)));
}

export function createEmptyDailyLog(dateKey: string): DailyLog {
  return {
    dateKey,
    minutesCompleted: 0,
    xpEarned: 0,
    activitiesCompleted: 0,
    skillsPracticed: [],
    claimedChallengeIds: [],
    manualChallengeProgress: {},
  };
}

export function computeNextStreak(currentStreak: number, lastActiveDate: string | null, todayKey: string): number {
  if (lastActiveDate === todayKey) {
    return Math.max(1, currentStreak);
  }
  if (lastActiveDate === getYesterdayKey()) {
    return currentStreak + 1;
  }
  return 1;
}

export function getNewlyUnlockedAchievements(state: ClubState): string[] {
  const unlocked = new Set(state.unlockedAchievementIds);
  const listeningCount = state.completedActivities.filter((a) => a.skill === 'listening').length;
  const readingCount = state.completedActivities.filter((a) => a.skill === 'reading').length;
  const speakingCount = state.completedActivities.filter((a) => a.skill === 'speaking').length;
  const writingCount = state.completedActivities.filter((a) => a.skill === 'writing').length + state.writingHistory.length;
  const hasPerfectQuiz = state.completedActivities.some(
    (a) => (a.skill === 'listening' || a.skill === 'reading') && a.perfect,
  );

  const newlyUnlocked: string[] = [];

  for (const achievement of ACHIEVEMENTS) {
    if (unlocked.has(achievement.id)) continue;

    let earned = false;
    switch (achievement.id) {
      case 'first-lesson':
        earned = state.completedActivities.length >= 1;
        break;
      case 'first-writing':
        earned = writingCount >= 1;
        break;
      case 'listening-explorer':
        earned = listeningCount >= 2;
        break;
      case 'reading-champion':
        earned = readingCount >= 2;
        break;
      case 'speaking-star':
        earned = speakingCount >= 2;
        break;
      case 'seven-day-learner':
        earned = state.streakDays >= 7;
        break;
      case 'perfect-quiz':
        earned = hasPerfectQuiz;
        break;
      default:
        earned = false;
    }

    if (earned) {
      newlyUnlocked.push(achievement.id);
    }
  }

  return newlyUnlocked;
}

export function getChallengeProgress(
  challenge: DailyChallengeTemplate,
  state: ClubState,
  todayKey: string,
): { current: number; target: number; complete: boolean; claimed: boolean } {
  const log = state.dailyLogs[todayKey] ?? createEmptyDailyLog(todayKey);
  const todayActivities = state.completedActivities.filter((a) => a.dateKey === todayKey);
  const manual = log.manualChallengeProgress[challenge.id] ?? 0;

  let current = manual;
  if (challenge.kind === 'listening') {
    current = Math.max(manual, todayActivities.filter((a) => a.skill === 'listening').length);
  } else if (challenge.kind === 'reading') {
    current = Math.max(manual, todayActivities.filter((a) => a.skill === 'reading').length);
  } else if (challenge.kind === 'speaking') {
    current = Math.max(manual, todayActivities.filter((a) => a.skill === 'speaking').length);
  } else if (challenge.kind === 'writing-sentences') {
    const todayWrites = state.writingHistory.filter((w) => w.createdAt.slice(0, 10) === todayKey).length;
    current = Math.max(manual, todayWrites, todayActivities.filter((a) => a.skill === 'writing').length);
  } else if (challenge.kind === 'vocabulary') {
    current = Math.max(manual, Math.min(state.savedVocabulary.length, challenge.targetCount));
  }

  const clamped = Math.min(current, challenge.targetCount);
  const complete = clamped >= challenge.targetCount;
  const claimed = log.claimedChallengeIds.includes(challenge.id);

  return { current: clamped, target: challenge.targetCount, complete, claimed };
}

export function getLastSevenDaysStats(state: ClubState): Array<{ dateKey: string; label: string; minutes: number; xp: number }> {
  const days: Array<{ dateKey: string; label: string; minutes: number; xp: number }> = [];
  const weekdayFormatter = new Intl.DateTimeFormat(undefined, { weekday: 'short' });

  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    const key = getTodayKey(date);
    const log = state.dailyLogs[key];
    days.push({
      dateKey: key,
      label: offset === 0 ? 'Today' : weekdayFormatter.format(date),
      minutes: log?.minutesCompleted ?? 0,
      xp: log?.xpEarned ?? 0,
    });
  }

  return days;
}
