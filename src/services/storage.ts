import { DEFAULT_CHARACTER, normalizeCharacterSettings } from '../data/avatars';
import type { ClubState } from '../types';
import { getTodayKey } from './gamification';

const STORAGE_KEY = 'the_english_club_state_v1';

/**
 * Creates a clean initial local student state.
 * Note: This repository uses browser localStorage for local persistence.
 * In a future cloud-synchronised version, this module can be swapped for
 * Firebase Authentication + Firestore user-scoped collections.
 */
export function createDefaultClubState(): ClubState {
  return {
    profile: {
      displayName: 'Student',
      level: 'Beginner',
      dailyGoalMinutes: 15,
      soundEnabled: true,
      theme: 'sakura',
      joinedDate: getTodayKey(),
      setupCompleted: false,
    },
    character: { ...DEFAULT_CHARACTER },
    xp: 0,
    streakDays: 0,
    lastActiveDate: null,
    completedActivities: [],
    writingHistory: [],
    unlockedAchievementIds: [],
    dailyLogs: {},
    savedVocabulary: [],
  };
}

export function loadClubState(): ClubState {
  const defaults = createDefaultClubState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ClubState>;
    return {
      ...defaults,
      ...parsed,
      profile: {
        ...defaults.profile,
        ...(parsed.profile ?? {}),
      },
      character: normalizeCharacterSettings(parsed.character),
      completedActivities: Array.isArray(parsed.completedActivities) ? parsed.completedActivities : [],
      writingHistory: Array.isArray(parsed.writingHistory) ? parsed.writingHistory : [],
      unlockedAchievementIds: Array.isArray(parsed.unlockedAchievementIds) ? parsed.unlockedAchievementIds : [],
      dailyLogs: parsed.dailyLogs && typeof parsed.dailyLogs === 'object' ? parsed.dailyLogs : {},
      savedVocabulary: Array.isArray(parsed.savedVocabulary) ? parsed.savedVocabulary : [],
    };
  } catch {
    return defaults;
  }
}

export function saveClubState(state: ClubState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function clearClubState(): ClubState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return createDefaultClubState();
}
