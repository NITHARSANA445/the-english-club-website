import { Info, Users } from 'lucide-react';
import { DEFAULT_CHARACTER, normalizeCharacterSettings } from '../data/avatars';
import { DEMO_LEADERBOARD_PROFILES } from '../data/leaderboard';
import { getLevelInfo } from '../services/gamification';
import type { CharacterSettings, ClubState } from '../types';
import { AvatarDisplay } from '../components/AvatarDisplay';

interface LeaderboardPageProps {
  state: ClubState;
}

interface RankedRow {
  id: string;
  displayName: string;
  character: CharacterSettings;
  xp: number;
  isCurrentUser: boolean;
  isDemo: boolean;
}

export function LeaderboardPage({ state }: LeaderboardPageProps) {
  const rows: RankedRow[] = [
    ...DEMO_LEADERBOARD_PROFILES.map((entry) => ({
      id: entry.id,
      displayName: entry.displayName,
      character: normalizeCharacterSettings({
        ...DEFAULT_CHARACTER,
        ...entry.character,
        characterName: entry.displayName,
      }),
      xp: entry.xp,
      isCurrentUser: false,
      isDemo: true,
    })),
    {
      id: 'current-student',
      displayName: `${state.profile.displayName} (You)`,
      character: state.character,
      xp: state.xp,
      isCurrentUser: true,
      isDemo: false,
    },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="space-y-6 club-enter">
      <div>
        <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
          Club Standings · Demonstration Preview
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
          Leaderboard
        </h1>
        <p className="text-sm text-[var(--club-ink-muted)] mt-1">
          Preview how friendly rankings will look alongside your saved local XP.
        </p>
      </div>

      {/* Honest Demo Notice */}
      <div className="p-4 rounded-2xl club-card-lavender flex items-start gap-3 text-xs text-[var(--club-ink)] leading-relaxed">
        <Info size={16} className="text-[var(--club-accent)] shrink-0 mt-0.5" />
        <p>
          <strong>Sample profiles shown:</strong> Because cloud student accounts are not yet connected in this version, entries marked <em>(Sample)</em> are clearly labelled demonstration profiles—not real friends or live competitors. Connecting Firebase Authentication and Firestore will enable live multi-user rankings.
        </p>
      </div>

      {/* Rankings Table */}
      <section className="club-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--club-border)] bg-[var(--club-surface-soft)]/70 text-xs font-semibold text-[var(--club-ink-muted)]">
                <th className="py-3.5 px-5 w-16">Rank</th>
                <th className="py-3.5 px-4">Student</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">Level</th>
                <th className="py-3.5 px-5 text-right">XP</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => {
                const rank = index + 1;
                const level = getLevelInfo(row.xp);
                return (
                  <tr
                    key={row.id}
                    className={`border-b last:border-b-0 border-[var(--club-border)] ${
                      row.isCurrentUser ? 'bg-[var(--club-accent-soft)]/60' : 'bg-[var(--club-surface)]'
                    }`}
                  >
                    <td className="py-3.5 px-5 font-mono-num text-sm font-semibold text-[var(--club-ink)]">
                      {rank}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <AvatarDisplay character={row.character} size="xs" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[var(--club-ink)] truncate">
                            {row.displayName}
                          </div>
                          <div className="text-[11px] text-[var(--club-ink-muted)] sm:hidden">
                            {level.title}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[var(--club-ink-muted)] hidden sm:table-cell">
                      {level.title}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-num text-sm font-semibold text-[var(--club-ink)]">
                      {row.xp}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Future-Ready Social Learning Section (Coming Soon — no dead buttons!) */}
      <section className="club-card-soft p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="w-11 h-11 rounded-xl bg-[var(--club-surface)] border border-[var(--club-border)] flex items-center justify-center text-[var(--club-accent)] shrink-0">
            <Users size={20} />
          </div>
          <div>
            <div className="text-xs font-semibold text-[var(--club-accent)] mb-1">
              Coming Soon · Future Social Update
            </div>
            <h2 className="font-display text-xl font-semibold text-[var(--club-ink)] mb-1">
              Friends & Shared Classrooms
            </h2>
            <p className="text-sm text-[var(--club-ink-muted)] leading-relaxed">
              Planned additions include inviting friends, joining a cozy classroom with an invitation code, viewing shared study progress, and friendly weekly challenges once cloud accounts are configured.
            </p>
          </div>
        </div>
        <div className="text-xs font-semibold text-[var(--club-ink-muted)] shrink-0">
          Coming Soon
        </div>
      </section>
    </div>
  );
}
