import { normalizeCharacterSettings } from '../data/avatars';
import { useCallback, useEffect, useState } from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import {
  computeNextStreak,
  createEmptyDailyLog,
  getNewlyUnlockedAchievements,
  getTodayKey,
} from '../services/gamification';
import { clearClubState, loadClubState, saveClubState } from '../services/storage';
import type {
  CharacterSettings,
  ClubState,
  CompletedActivity,
  DailyChallengeTemplate,
  SkillCategory,
  StudentProfile,
  WritingSubmission,
} from '../types';

export interface ToastNotice {
  id: string;
  title: string;
  detail: string;
}

export function useClubState() {
  const [state, setState] = useState<ClubState>(() => loadClubState());
  const [toast, setToast] = useState<ToastNotice | null>(null);

  useEffect(() => {
    saveClubState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.profile.theme);
  }, [state.profile.theme]);

  const showToast = useCallback((title: string, detail: string) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToast({ id, title, detail });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 4200);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const applyAchievementsAndXp = useCallback(
    (next: ClubState): { updated: ClubState; bonusXp: number; titles: string[] } => {
      const newlyUnlocked = getNewlyUnlockedAchievements(next);
      if (newlyUnlocked.length === 0) {
        return { updated: next, bonusXp: 0, titles: [] };
      }

      let bonusXp = 0;
      const titles: string[] = [];
      for (const id of newlyUnlocked) {
        const def = ACHIEVEMENTS.find((a) => a.id === id);
        if (def) {
          bonusXp += def.xpBonus;
          titles.push(def.title);
        }
      }

      return {
        updated: {
          ...next,
          xp: next.xp + bonusXp,
          unlockedAchievementIds: [...next.unlockedAchievementIds, ...newlyUnlocked],
        },
        bonusXp,
        titles,
      };
    },
    [],
  );

  const updateProfile = useCallback((patch: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...patch,
      },
    }));
  }, []);

  const updateCharacter = useCallback((patch: Partial<CharacterSettings>) => {
    setState((prev) => ({
      ...prev,
      character: normalizeCharacterSettings({
        ...prev.character,
        ...patch,
      }),
    }));
  }, []);

  const completeOnboarding = useCallback(
    (profilePatch: Partial<StudentProfile>, characterPatch: Partial<CharacterSettings>) => {
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          ...profilePatch,
          setupCompleted: true,
        },
        character: {
          ...prev.character,
          ...characterPatch,
        },
      }));
      showToast('Welcome to the club!', 'Your student desk is ready.');
    },
    [showToast],
  );

  const recordActivity = useCallback(
    (entry: {
      activityKey: string;
      skill: SkillCategory;
      title: string;
      score: number;
      xpReward: number;
      minutesSpent: number;
      perfect: boolean;
    }) => {
      const todayKey = getTodayKey();
      let notificationTitle = '';
      let notificationDetail = '';

      setState((prev) => {
        // Prevent duplicate full XP awards for the exact same lesson on the same day
        const alreadyCompletedToday = prev.completedActivities.some(
          (a) => a.id === `${entry.activityKey}-${todayKey}`,
        );
        const awardedXp = alreadyCompletedToday ? 0 : entry.xpReward;
        const awardedMinutes = alreadyCompletedToday ? 0 : entry.minutesSpent;

        const nextActivity: CompletedActivity = {
          id: `${entry.activityKey}-${todayKey}`,
          skill: entry.skill,
          title: entry.title,
          score: entry.score,
          xpEarned: awardedXp,
          minutesSpent: awardedMinutes,
          completedAt: new Date().toISOString(),
          dateKey: todayKey,
          perfect: entry.perfect,
        };

        const existingLog = prev.dailyLogs[todayKey] ?? createEmptyDailyLog(todayKey);
        const updatedSkills = existingLog.skillsPracticed.includes(entry.skill)
          ? existingLog.skillsPracticed
          : [...existingLog.skillsPracticed, entry.skill];

        const nextLog = {
          ...existingLog,
          minutesCompleted: existingLog.minutesCompleted + awardedMinutes,
          xpEarned: existingLog.xpEarned + awardedXp,
          activitiesCompleted: existingLog.activitiesCompleted + (alreadyCompletedToday ? 0 : 1),
          skillsPracticed: updatedSkills,
        };

        const filteredActivities = alreadyCompletedToday
          ? prev.completedActivities.map((a) =>
              a.id === nextActivity.id ? { ...nextActivity, xpEarned: a.xpEarned, minutesSpent: a.minutesSpent } : a,
            )
          : [nextActivity, ...prev.completedActivities];

        const baseNext: ClubState = {
          ...prev,
          xp: prev.xp + awardedXp,
          streakDays: computeNextStreak(prev.streakDays, prev.lastActiveDate, todayKey),
          lastActiveDate: todayKey,
          completedActivities: filteredActivities,
          dailyLogs: {
            ...prev.dailyLogs,
            [todayKey]: nextLog,
          },
        };

        const { updated, titles } = applyAchievementsAndXp(baseNext);
        if (titles.length > 0) {
          notificationTitle = `Badge unlocked: ${titles[0]}`;
          notificationDetail = alreadyCompletedToday
            ? 'Score updated for today.'
            : `You earned +${awardedXp} XP and your new badge.`;
        } else if (alreadyCompletedToday) {
          notificationTitle = 'Practice refreshed';
          notificationDetail = 'Today’s XP for this lesson was already claimed.';
        } else {
          notificationTitle = `+${awardedXp} XP earned`;
          notificationDetail = `${entry.title} saved to your study journal.`;
        }
        return updated;
      });

      window.setTimeout(() => {
        if (notificationTitle) showToast(notificationTitle, notificationDetail);
      }, 40);
    },
    [applyAchievementsAndXp, showToast],
  );

  const addWritingSubmission = useCallback(
    (submission: WritingSubmission, xpReward: number, minutesSpent: number) => {
      const todayKey = getTodayKey();
      let notificationTitle = '';
      let notificationDetail = '';

      setState((prev) => {
        const alreadyClaimedToday = prev.completedActivities.some(
          (a) => a.id === `write-${submission.promptId}-${todayKey}`,
        );
        const awardedXp = alreadyClaimedToday ? 0 : xpReward;
        const awardedMinutes = alreadyClaimedToday ? 0 : minutesSpent;

        const existingLog = prev.dailyLogs[todayKey] ?? createEmptyDailyLog(todayKey);
        const updatedSkills = existingLog.skillsPracticed.includes('writing')
          ? existingLog.skillsPracticed
          : [...existingLog.skillsPracticed, 'writing' as SkillCategory];

        const nextLog = {
          ...existingLog,
          minutesCompleted: existingLog.minutesCompleted + awardedMinutes,
          xpEarned: existingLog.xpEarned + awardedXp,
          activitiesCompleted: existingLog.activitiesCompleted + (alreadyClaimedToday ? 0 : 1),
          skillsPracticed: updatedSkills,
        };

        const activityEntry: CompletedActivity = {
          id: `write-${submission.promptId}-${todayKey}`,
          skill: 'writing',
          title: submission.promptTitle,
          score: submission.feedback.grammarIssues.length === 0 ? 100 : 85,
          xpEarned: awardedXp,
          minutesSpent: awardedMinutes,
          completedAt: submission.createdAt,
          dateKey: todayKey,
          perfect: submission.feedback.grammarIssues.length === 0,
        };

        const nextActivities = alreadyClaimedToday
          ? prev.completedActivities
          : [activityEntry, ...prev.completedActivities];

        const baseNext: ClubState = {
          ...prev,
          xp: prev.xp + awardedXp,
          streakDays: computeNextStreak(prev.streakDays, prev.lastActiveDate, todayKey),
          lastActiveDate: todayKey,
          writingHistory: [submission, ...prev.writingHistory].slice(0, 30),
          completedActivities: nextActivities,
          dailyLogs: {
            ...prev.dailyLogs,
            [todayKey]: nextLog,
          },
        };

        const { updated, titles } = applyAchievementsAndXp(baseNext);
        if (titles.length > 0) {
          notificationTitle = `Badge unlocked: ${titles[0]}`;
          notificationDetail = `Your writing was saved and rewarded.`;
        } else if (alreadyClaimedToday) {
          notificationTitle = 'Writing saved';
          notificationDetail = 'Added to your history (XP already claimed today for this prompt).';
        } else {
          notificationTitle = `+${awardedXp} XP earned`;
          notificationDetail = 'Writing saved to your study notebook.';
        }
        return updated;
      });

      window.setTimeout(() => {
        if (notificationTitle) showToast(notificationTitle, notificationDetail);
      }, 40);
    },
    [applyAchievementsAndXp, showToast],
  );

  const toggleSavedVocabulary = useCallback((word: string) => {
    setState((prev) => {
      const normalized = word.trim();
      const exists = prev.savedVocabulary.includes(normalized);
      return {
        ...prev,
        savedVocabulary: exists
          ? prev.savedVocabulary.filter((w) => w !== normalized)
          : [...prev.savedVocabulary, normalized],
      };
    });
  }, []);

  const incrementChallengeStep = useCallback((challenge: DailyChallengeTemplate) => {
    const todayKey = getTodayKey();
    setState((prev) => {
      const log = prev.dailyLogs[todayKey] ?? createEmptyDailyLog(todayKey);
      const current = log.manualChallengeProgress[challenge.id] ?? 0;
      const nextVal = Math.min(challenge.targetCount, current + 1);
      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [todayKey]: {
            ...log,
            manualChallengeProgress: {
              ...log.manualChallengeProgress,
              [challenge.id]: nextVal,
            },
          },
        },
      };
    });
  }, []);

  const claimChallengeReward = useCallback(
    (challenge: DailyChallengeTemplate) => {
      const todayKey = getTodayKey();
      let claimed = false;

      setState((prev) => {
        const log = prev.dailyLogs[todayKey] ?? createEmptyDailyLog(todayKey);
        if (log.claimedChallengeIds.includes(challenge.id)) {
          return prev;
        }
        claimed = true;
        const baseNext: ClubState = {
          ...prev,
          xp: prev.xp + challenge.xpReward,
          streakDays: computeNextStreak(prev.streakDays, prev.lastActiveDate, todayKey),
          lastActiveDate: todayKey,
          dailyLogs: {
            ...prev.dailyLogs,
            [todayKey]: {
              ...log,
              xpEarned: log.xpEarned + challenge.xpReward,
              claimedChallengeIds: [...log.claimedChallengeIds, challenge.id],
            },
          },
        };
        return applyAchievementsAndXp(baseNext).updated;
      });

      window.setTimeout(() => {
        if (claimed) {
          showToast('Daily mission claimed', `+${challenge.xpReward} XP added to your total.`);
        }
      }, 40);
    },
    [applyAchievementsAndXp, showToast],
  );

  const resetAllProgress = useCallback(() => {
    const fresh = clearClubState();
    setState(fresh);
    showToast('Progress cleared', 'Local study data has been reset.');
  }, [showToast]);

  return {
    state,
    toast,
    dismissToast,
    showToast,
    updateProfile,
    updateCharacter,
    completeOnboarding,
    recordActivity,
    addWritingSubmission,
    toggleSavedVocabulary,
    incrementChallengeStep,
    claimChallengeReward,
    resetAllProgress,
  };
}
