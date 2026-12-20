import type { AchievementDefinition } from '../types';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-lesson',
    title: 'First Lesson',
    description: 'Complete your very first practice activity in any skill.',
    xpBonus: 25,
    iconKey: 'book',
  },
  {
    id: 'first-writing',
    title: 'First Writing',
    description: 'Submit your first paragraph or sentence correction exercise.',
    xpBonus: 30,
    iconKey: 'pen',
  },
  {
    id: 'listening-explorer',
    title: 'Listening Explorer',
    description: 'Complete 2 listening comprehension lessons.',
    xpBonus: 40,
    iconKey: 'headphones',
  },
  {
    id: 'reading-champion',
    title: 'Reading Champion',
    description: 'Finish 2 reading passages and comprehension quizzes.',
    xpBonus: 40,
    iconKey: 'compass',
  },
  {
    id: 'speaking-star',
    title: 'Speaking Star',
    description: 'Complete 2 speaking practice prompts.',
    xpBonus: 40,
    iconKey: 'mic',
  },
  {
    id: 'seven-day-learner',
    title: 'Seven-Day Learner',
    description: 'Build a 7-day consecutive English practice streak.',
    xpBonus: 80,
    iconKey: 'flame',
  },
  {
    id: 'perfect-quiz',
    title: 'Perfect Quiz',
    description: 'Score 100% on any listening or reading quiz.',
    xpBonus: 35,
    iconKey: 'star',
  },
];
