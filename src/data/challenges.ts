import type { DailyChallengeTemplate } from '../types';

export const DAILY_CHALLENGES: DailyChallengeTemplate[] = [
  {
    id: 'chal-five-words',
    title: 'Learn five new English words',
    description: 'Save 5 vocabulary words from Reading passages or tap them off as you study.',
    xpReward: 35,
    targetCount: 5,
    kind: 'vocabulary',
  },
  {
    id: 'chal-five-sentences',
    title: 'Write five sentences',
    description: 'Complete a writing practice exercise or log sentences in your notebook.',
    xpReward: 40,
    targetCount: 1,
    kind: 'writing-sentences',
  },
  {
    id: 'chal-listening',
    title: 'Complete one listening activity',
    description: 'Listen to any passage and submit your comprehension answers.',
    xpReward: 35,
    targetCount: 1,
    kind: 'listening',
  },
  {
    id: 'chal-reading',
    title: 'Read a short passage',
    description: 'Finish one Reading Practice story and review the quiz.',
    xpReward: 35,
    targetCount: 1,
    kind: 'reading',
  },
  {
    id: 'chal-speaking',
    title: 'Practise speaking for one minute',
    description: 'Record or type one Speaking Practice response aloud.',
    xpReward: 35,
    targetCount: 1,
    kind: 'speaking',
  },
];
