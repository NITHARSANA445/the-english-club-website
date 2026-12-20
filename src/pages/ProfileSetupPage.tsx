import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BASE_AVATARS, DEFAULT_CHARACTER, normalizeCharacterSettings } from '../data/avatars';
import type {
  CharacterSettings,
  DailyGoalMinutes,
  LearningLevel,
  StudentProfile,
} from '../types';
import { AvatarDisplay } from '../components/AvatarDisplay';
import { ClubLogo } from '../components/ClubLogo';
import { SakuraPetal } from '../components/DecorativeMotifs';

interface ProfileSetupPageProps {
  profile: StudentProfile;
  character: CharacterSettings;
  onComplete: (profilePatch: Partial<StudentProfile>, characterPatch: Partial<CharacterSettings>) => void;
  onBack: () => void;
}

const LEVELS: Array<{ value: LearningLevel; description: string }> = [
  { value: 'Beginner', description: 'Short sentences and everyday basics' },
  { value: 'Elementary', description: 'Simple stories and daily conversations' },
  { value: 'Intermediate', description: 'Paragraphs, opinions, and natural flow' },
  { value: 'Advanced', description: 'Rich vocabulary and nuanced ideas' },
];

const GOALS: DailyGoalMinutes[] = [10, 15, 20, 30];

export function ProfileSetupPage({
  profile,
  character,
  onComplete,
  onBack,
}: ProfileSetupPageProps) {
  const [displayName, setDisplayName] = useState(
    profile.setupCompleted ? profile.displayName : '',
  );
  const [level, setLevel] = useState<LearningLevel>(profile.level);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<DailyGoalMinutes>(profile.dailyGoalMinutes);
  const [previewCharacter, setPreviewCharacter] = useState<CharacterSettings>(() =>
    normalizeCharacterSettings(character),
  );
  const [error, setError] = useState<string>('');

  const handleChoosePreset = (avatarId: string) => {
    const found = BASE_AVATARS.find((a) => a.id === avatarId);
    if (!found) return;
    setPreviewCharacter(
      normalizeCharacterSettings({
        ...DEFAULT_CHARACTER,
        baseAvatarId: found.id,
        characterName: found.name,
        ...found.preset,
      }),
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = displayName.trim();
    if (!cleaned) {
      setError('Please enter a friendly display name for your student desk.');
      return;
    }
    if (cleaned.length > 28) {
      setError('Please keep your display name under 28 characters.');
      return;
    }

    setError('');
    onComplete(
      {
        displayName: cleaned,
        level,
        dailyGoalMinutes,
      },
      previewCharacter,
    );
  };

  return (
    <div className="min-h-screen bg-[var(--club-canvas)] paper-dots px-5 sm:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="text-left focus-visible:outline-2 rounded-lg"
          >
            <ClubLogo />
          </button>
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-medium text-[var(--club-ink-muted)] hover:text-[var(--club-accent)]"
          >
            Back
          </button>
        </div>

        <form onSubmit={handleSubmit} className="club-card washi-tape p-6 sm:p-10 club-enter">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8 pb-6 border-b border-[var(--club-border)]">
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--club-accent)] mb-2">
                <SakuraPetal />
                <span>Student Desk Setup</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)] mb-2">
                Set up your study profile
              </h1>
              <p className="text-sm text-[var(--club-ink-muted)] max-w-lg">
                Only a display name, level, and daily goal are needed. You can customise every outfit, hairstyle, and accessory right after entering the club!
              </p>
            </div>
            <AvatarDisplay
              character={previewCharacter}
              size="full"
              variant="full"
              className="w-36 sm:w-40 mx-auto"
            />
          </div>

          <div className="space-y-8">
            {/* Display Name */}
            <div>
              <label
                htmlFor="student-display-name"
                className="block text-sm font-semibold text-[var(--club-ink)] mb-2"
              >
                Display name
              </label>
              <input
                id="student-display-name"
                type="text"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Ananya, Leo, or Sakura"
                maxLength={28}
                className="w-full max-w-md px-4 py-3 rounded-xl border-2 border-[var(--club-border)] bg-[var(--club-surface)] text-[var(--club-ink)] placeholder:text-[var(--club-ink-muted)]/60 focus:border-[var(--club-accent)] transition-all"
              />
              {error && (
                <p role="alert" className="mt-2 text-xs font-medium text-[#A6334F]">
                  {error}
                </p>
              )}
            </div>

            {/* Learning Level */}
            <div>
              <div className="text-sm font-semibold text-[var(--club-ink)] mb-3">
                Preferred learning level
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {LEVELS.map((item) => {
                  const selected = level === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setLevel(item.value)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all flex items-start justify-between gap-3 ${
                        selected
                          ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                          : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-sm text-[var(--club-ink)]">{item.value}</div>
                        <div className="text-xs text-[var(--club-ink-muted)] mt-0.5">{item.description}</div>
                      </div>
                      {selected && (
                        <span className="w-5 h-5 rounded-full bg-[var(--club-accent)] text-white flex items-center justify-center shrink-0">
                          <Check size={12} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Daily Goal */}
            <div>
              <div className="text-sm font-semibold text-[var(--club-ink)] mb-3">
                Daily learning goal
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {GOALS.map((mins) => {
                  const selected = dailyGoalMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setDailyGoalMinutes(mins)}
                      className={`py-3.5 px-4 rounded-2xl border-2 text-center transition-all ${
                        selected
                          ? 'bg-[var(--club-accent-soft)] border-[var(--club-accent)] text-[var(--club-accent)] font-semibold'
                          : 'bg-[var(--club-surface)] border-[var(--club-border)] text-[var(--club-ink)] hover:border-[var(--club-border-strong)]'
                      }`}
                    >
                      <span className="font-mono-num text-base">{mins}</span>{' '}
                      <span className="text-xs">min / day</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Starter Character Presets */}
            <div>
              <div className="text-sm font-semibold text-[var(--club-ink)] mb-3">
                Choose your starter student character
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {BASE_AVATARS.map((av) => {
                  const selected = previewCharacter.baseAvatarId === av.id;
                  const presetChar = normalizeCharacterSettings({
                    ...DEFAULT_CHARACTER,
                    baseAvatarId: av.id,
                    characterName: av.name,
                    ...av.preset,
                  });
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => handleChoosePreset(av.id)}
                      className={`p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-2 ${
                        selected
                          ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                          : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                      }`}
                    >
                      <AvatarDisplay character={presetChar} size="lg" variant="portrait" className="w-20 h-20 rounded-2xl" />
                      <div>
                        <div className="font-semibold text-sm text-[var(--club-ink)]">{av.name}</div>
                        <div className="text-[11px] text-[var(--club-ink-muted)] truncate max-w-[120px]">
                          {av.tagline}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--club-border)] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[var(--club-ink-muted)]">
              Saved locally in this browser. Change clothes any time in Character Studio.
            </p>
            <button
              type="submit"
              className="club-button-primary inline-flex items-center gap-2 px-6 py-3 text-sm whitespace-nowrap"
            >
              <span>Enter the Club</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
