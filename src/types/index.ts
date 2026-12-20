export type LearningLevel = 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced';

export type PracticeDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type DailyGoalMinutes = 10 | 15 | 20 | 30;

export type ThemePreset = 'sakura' | 'lavender' | 'peach';

export type AppRoute =
  | 'welcome'
  | 'setup'
  | 'dashboard'
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'writing'
  | 'challenges'
  | 'classroom'
  | 'avatar'
  | 'achievements'
  | 'leaderboard'
  | 'settings';

export type SkillCategory = 'listening' | 'speaking' | 'reading' | 'writing';

export type OutfitMode = 'separates' | 'dress';

export interface CharacterSettings {
  baseAvatarId: string;
  characterName: string;
  skinToneId: string;
  eyeColorId: string;
  hairStyleId: string;
  outfitMode: OutfitMode;
  topId: string;
  bottomId: string;
  dressId: string;
  shoeId: string;
  accessoryIds: string[];
  backgroundId: string;
  /** Legacy compatibility fields kept synced for older data */
  outfitId: string;
  accessoryId: string;
}

export interface StudentProfile {
  displayName: string;
  level: LearningLevel;
  dailyGoalMinutes: DailyGoalMinutes;
  soundEnabled: boolean;
  theme: ThemePreset;
  joinedDate: string; // YYYY-MM-DD
  setupCompleted: boolean;
}

export interface MultipleChoiceQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ListeningLesson {
  id: string;
  title: string;
  difficulty: PracticeDifficulty;
  durationLabel: string;
  topic: string;
  passage: string;
  xpReward: number;
  estimatedMinutes: number;
  questions: MultipleChoiceQuestion[];
}

export interface SpeakingPrompt {
  id: string;
  title: string;
  difficulty: PracticeDifficulty;
  category: string;
  prompt: string;
  sampleSentence: string;
  helpfulPhrases: string[];
  xpReward: number;
  estimatedMinutes: number;
}

export interface VocabularyWord {
  word: string;
  meaning: string;
  example: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  category: 'Daily life' | 'Education' | 'Technology' | 'Travel' | 'Friendship';
  difficulty: PracticeDifficulty;
  readTime: string;
  passage: string;
  vocabulary: VocabularyWord[];
  xpReward: number;
  estimatedMinutes: number;
  questions: MultipleChoiceQuestion[];
}

export interface WritingPrompt {
  id: string;
  title: string;
  difficulty: PracticeDifficulty;
  mode: 'paragraph' | 'correction' | 'grammar' | 'vocabulary';
  prompt: string;
  guidance: string;
  sampleSentence?: string;
  starterWords: string[];
  xpReward: number;
  estimatedMinutes: number;
}

export interface GrammarIssue {
  original: string;
  suggestion: string;
  explanation: string;
}

export interface VocabularySuggestion {
  basic: string;
  better: string;
  example: string;
}

export interface WritingFeedbackResult {
  encouragement: string;
  correctedText: string;
  grammarIssues: GrammarIssue[];
  vocabularySuggestions: VocabularySuggestion[];
  improvementTip: string;
  estimatedLevel: string;
}

export interface WritingSubmission {
  id: string;
  promptId: string;
  promptTitle: string;
  text: string;
  wordCount: number;
  createdAt: string; // ISO string
  source: 'gemini' | 'local-checklist';
  feedback: WritingFeedbackResult;
}

export interface CompletedActivity {
  id: string;
  skill: SkillCategory;
  title: string;
  score: number; // 0..100
  xpEarned: number;
  minutesSpent: number;
  completedAt: string; // ISO string
  dateKey: string; // YYYY-MM-DD
  perfect: boolean;
}

export interface DailyChallengeTemplate {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  targetCount: number;
  kind: 'vocabulary' | 'writing-sentences' | 'listening' | 'reading' | 'speaking';
}

export interface DailyLog {
  dateKey: string; // YYYY-MM-DD
  minutesCompleted: number;
  xpEarned: number;
  activitiesCompleted: number;
  skillsPracticed: SkillCategory[];
  claimedChallengeIds: string[];
  manualChallengeProgress: Record<string, number>;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
  iconKey: 'book' | 'pen' | 'headphones' | 'compass' | 'mic' | 'flame' | 'star' | 'sparkles';
}

export interface ClubLevelInfo {
  levelNumber: number;
  title: string;
  minXp: number;
  nextXp: number | null;
}

export interface ClubState {
  profile: StudentProfile;
  character: CharacterSettings;
  xp: number;
  streakDays: number;
  lastActiveDate: string | null;
  completedActivities: CompletedActivity[];
  writingHistory: WritingSubmission[];
  unlockedAchievementIds: string[];
  dailyLogs: Record<string, DailyLog>;
  savedVocabulary: string[];
}

export interface DemoLeaderboardEntry {
  id: string;
  displayName: string;
  avatarId: string;
  outfitId: string;
  accessoryId: string;
  backgroundId: string;
  xp: number;
  streakDays: number;
  isDemo: true;
}
