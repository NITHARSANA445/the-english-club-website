import { useState, type FormEvent } from 'react';
import { Award, Flame, Palette, RotateCcw, Save, Volume2, VolumeX } from 'lucide-react';
import { getLevelInfo } from '../services/gamification';
import type {
  AppRoute,
  ClubState,
  DailyGoalMinutes,
  LearningLevel,
  StudentProfile,
  ThemePreset,
} from '../types';
import { AvatarDisplay } from '../components/AvatarDisplay';

interface ProfileSettingsPageProps {
  state: ClubState;
  onUpdateProfile: (patch: Partial<StudentProfile>) => void;
  onNavigate: (route: AppRoute) => void;
  onResetProgress: () => void;
  onSavedNotice: (title: string, detail: string) => void;
}

const LEVELS: LearningLevel[] = ['Beginner', 'Elementary', 'Intermediate', 'Advanced'];
const GOALS: DailyGoalMinutes[] = [10, 15, 20, 30];
const THEMES: Array<{ id: ThemePreset; label: string; description: string; swatch: string }> = [
  { id: 'sakura', label: 'Blush Cream', description: 'Pastel pink & warm paper', swatch: '#C55373' },
  { id: 'lavender', label: 'Lavender Study', description: 'Soft lilac & cool cream', swatch: '#7A5BA8' },
  { id: 'peach', label: 'Peach Morning', description: 'Muted peach & sunlit wood', swatch: '#C06449' },
];

export function ProfileSettingsPage({
  state,
  onUpdateProfile,
  onNavigate,
  onResetProgress,
  onSavedNotice,
}: ProfileSettingsPageProps) {
  const [nameInput, setNameInput] = useState(state.profile.displayName);
  const [levelInput, setLevelInput] = useState<LearningLevel>(state.profile.level);
  const [goalInput, setGoalInput] = useState<DailyGoalMinutes>(state.profile.dailyGoalMinutes);
  const [error, setError] = useState('');
  const [confirmingReset, setConfirmingReset] = useState(false);

  const levelInfo = getLevelInfo(state.xp);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setError('Display name cannot be empty.');
      return;
    }
    setError('');
    onUpdateProfile({
      displayName: cleaned,
      level: levelInput,
      dailyGoalMinutes: goalInput,
    });
    onSavedNotice('Settings saved', 'Your student profile has been updated.');
  };

  return (
    <div className="space-y-6 club-enter">
      <div>
        <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
          Student Profile · Local Storage Mode
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
          Profile & Settings
        </h1>
        <p className="text-sm text-[var(--club-ink-muted)] mt-1">
          Update your display name, daily goal, sound, and cozy classroom theme.
        </p>
      </div>

      {/* Profile Overview */}
      <section className="club-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5 min-w-0">
          <AvatarDisplay character={state.character} size="lg" />
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)] truncate">
              {state.profile.displayName}
            </h2>
            <p className="text-xs text-[var(--club-ink-muted)] mt-0.5">
              {levelInfo.title} · {state.profile.level}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--club-ink)]">
              <span className="font-mono-num font-semibold">{state.xp} XP</span>
              <span className="inline-flex items-center gap-1">
                <Flame size={14} className="text-[var(--club-accent)]" />
                <span className="font-mono-num">{state.streakDays}</span> day streak
              </span>
              <span className="inline-flex items-center gap-1">
                <Award size={14} className="text-[var(--club-gold)]" />
                <span className="font-mono-num">{state.unlockedAchievementIds.length}</span> badges
              </span>
              <span className="font-mono-num">{state.completedActivities.length} activities</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('avatar')}
          className="club-button-secondary px-4 py-2.5 text-sm whitespace-nowrap shrink-0"
        >
          Change Avatar
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Editable Profile Form */}
        <form onSubmit={handleSave} className="lg:col-span-7 club-card p-6 space-y-5">
          <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
            Student Details
          </h3>

          <div>
            <label htmlFor="settings-name" className="block text-xs font-semibold text-[var(--club-ink)] mb-1.5">
              Display name
            </label>
            <input
              id="settings-name"
              type="text"
              maxLength={28}
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError('');
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-[var(--club-border-strong)] bg-[var(--club-canvas)] text-sm text-[var(--club-ink)] focus:border-[var(--club-accent)]"
            />
            {error && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#A6334F]">
                {error}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="settings-level" className="block text-xs font-semibold text-[var(--club-ink)] mb-1.5">
                Learning level
              </label>
              <select
                id="settings-level"
                value={levelInput}
                onChange={(e) => setLevelInput(e.target.value as LearningLevel)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--club-border-strong)] bg-[var(--club-canvas)] text-sm text-[var(--club-ink)]"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="settings-goal" className="block text-xs font-semibold text-[var(--club-ink)] mb-1.5">
                Daily goal
              </label>
              <select
                id="settings-goal"
                value={goalInput}
                onChange={(e) => setGoalInput(Number(e.target.value) as DailyGoalMinutes)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--club-border-strong)] bg-[var(--club-canvas)] text-sm text-[var(--club-ink)]"
              >
                {GOALS.map((mins) => (
                  <option key={mins} value={mins}>
                    {mins} minutes per day
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="club-button-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
            >
              <Save size={16} />
              <span>Save Changes</span>
            </button>
          </div>
        </form>

        {/* Preferences */}
        <section className="lg:col-span-5 space-y-5">
          <div className="club-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {state.profile.soundEnabled ? (
                  <Volume2 size={18} className="text-[var(--club-accent)]" />
                ) : (
                  <VolumeX size={18} className="text-[var(--club-ink-muted)]" />
                )}
                <div>
                  <div className="text-sm font-semibold text-[var(--club-ink)]">Audio Playback</div>
                  <div className="text-xs text-[var(--club-ink-muted)]">
                    Used for listening stories & speaking samples
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={state.profile.soundEnabled}
                onClick={() => onUpdateProfile({ soundEnabled: !state.profile.soundEnabled })}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  state.profile.soundEnabled
                    ? 'bg-[var(--club-accent-soft)] border-[var(--club-accent)] text-[var(--club-accent)]'
                    : 'bg-[var(--club-canvas)] border-[var(--club-border-strong)] text-[var(--club-ink-muted)]'
                }`}
              >
                {state.profile.soundEnabled ? 'On' : 'Muted'}
              </button>
            </div>

            <div className="pt-4 border-t border-[var(--club-border)] space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--club-ink)]">
                <Palette size={17} className="text-[var(--club-accent)]" />
                <span>Theme Preference</span>
              </div>
              <div className="space-y-2">
                {THEMES.map((theme) => {
                  const active = state.profile.theme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onUpdateProfile({ theme: theme.id })}
                      className={`w-full p-3 rounded-xl border flex items-center gap-3 text-left transition-colors ${
                        active
                          ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                          : 'bg-[var(--club-canvas)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full shrink-0"
                        style={{ backgroundColor: theme.swatch }}
                      />
                      <div>
                        <div className="text-xs font-semibold text-[var(--club-ink)]">{theme.label}</div>
                        <div className="text-[11px] text-[var(--club-ink-muted)]">{theme.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Local Storage & Reset */}
          <div className="club-card p-6 space-y-3">
            <h3 className="text-sm font-semibold text-[var(--club-ink)]">Storage & Reset</h3>
            <p className="text-xs text-[var(--club-ink-muted)] leading-relaxed">
              Your progress is stored locally in this browser (`localStorage`). Cloud-synchronised accounts are not yet enabled.
            </p>

            {!confirmingReset ? (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="club-button-secondary inline-flex items-center gap-2 px-4 py-2 text-xs text-[#A6334F] hover:border-[#C2546C] whitespace-nowrap"
              >
                <RotateCcw size={14} />
                <span>Reset Local Progress</span>
              </button>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#FDECEF] border border-[#E5B7C2] space-y-3">
                <p className="text-xs text-[var(--club-ink)]">
                  Are you sure you want to clear all saved XP, streak days, writing history, and badges on this device?
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmingReset(false);
                      onResetProgress();
                      onNavigate('welcome');
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-[#B83C57] text-white text-xs font-semibold whitespace-nowrap"
                  >
                    Yes, reset everything
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="px-3.5 py-1.5 rounded-lg bg-white border border-[var(--club-border-strong)] text-[var(--club-ink)] text-xs font-semibold whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
