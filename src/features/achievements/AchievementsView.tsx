import {
  Award,
  BookOpen,
  Compass,
  Flame,
  Headphones,
  Lock,
  Mic,
  PenLine,
  Sparkles,
  Star,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import { CLUB_LEVELS, getLevelInfo, getLevelProgressPercent } from '../../services/gamification';
import type { AchievementDefinition, ClubState } from '../../types';
import { ProgressBar } from '../../components/ProgressBar';

interface AchievementsViewProps {
  state: ClubState;
}

function BadgeIcon({ iconKey, unlocked }: { iconKey: AchievementDefinition['iconKey']; unlocked: boolean }) {
  const cls = unlocked ? 'text-[var(--club-gold)]' : 'text-[var(--club-ink-muted)] opacity-50';
  switch (iconKey) {
    case 'book':
      return <BookOpen size={20} className={cls} />;
    case 'pen':
      return <PenLine size={20} className={cls} />;
    case 'headphones':
      return <Headphones size={20} className={cls} />;
    case 'compass':
      return <Compass size={20} className={cls} />;
    case 'mic':
      return <Mic size={20} className={cls} />;
    case 'flame':
      return <Flame size={20} className={cls} />;
    case 'star':
      return <Star size={20} className={cls} />;
    default:
      return <Sparkles size={20} className={cls} />;
  }
}

export function AchievementsView({ state }: AchievementsViewProps) {
  const levelInfo = getLevelInfo(state.xp);
  const levelPercent = getLevelProgressPercent(state.xp);
  const unlockedSet = new Set(state.unlockedAchievementIds);

  return (
    <div className="space-y-6 club-enter">
      <div>
        <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
          XP, Levels & Badge Shelf
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
          Achievements & Badges
        </h1>
        <p className="text-sm text-[var(--club-ink-muted)] mt-1">
          Badges unlock automatically once their goal is met—each badge grants its bonus XP only once.
        </p>
      </div>

      {/* Level Progression Card */}
      <section className="club-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--club-gold-soft)] border border-[var(--club-border)] flex items-center justify-center text-[var(--club-gold)]">
              <Award size={24} />
            </div>
            <div>
              <div className="text-xs font-medium text-[var(--club-ink-muted)]">
                Level {levelInfo.levelNumber}
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)]">
                {levelInfo.title}
              </h2>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <div className="font-mono-num text-2xl font-semibold text-[var(--club-ink)]">
              {state.xp} XP
            </div>
            <div className="text-xs text-[var(--club-ink-muted)]">
              {levelInfo.nextXp
                ? `${levelInfo.nextXp - state.xp} XP until next level`
                : 'Highest club level reached!'}
            </div>
          </div>
        </div>

        <ProgressBar value={levelPercent} label="Progress toward next club level" tone="gold" />

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
          {CLUB_LEVELS.map((lvl) => {
            const reached = state.xp >= lvl.minXp;
            return (
              <div
                key={lvl.levelNumber}
                className={`p-3 rounded-xl border text-xs ${
                  reached
                    ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]/40 text-[var(--club-ink)]'
                    : 'bg-[var(--club-canvas)] border-[var(--club-border)] text-[var(--club-ink-muted)]'
                }`}
              >
                <div className="font-semibold truncate">{lvl.title}</div>
                <div className="font-mono-num text-[11px] mt-0.5">{lvl.minXp}+ XP</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Badges Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-semibold text-[var(--club-ink)]">
            Club Badges
          </h2>
          <span className="text-xs font-mono-num text-[var(--club-ink-muted)]">
            {unlockedSet.size} / {ACHIEVEMENTS.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((badge) => {
            const unlocked = unlockedSet.has(badge.id);
            return (
              <article
                key={badge.id}
                className={`p-5 rounded-2xl border flex items-start gap-4 transition-colors ${
                  unlocked
                    ? 'bg-[var(--club-surface)] border-[var(--club-accent)]/45 shadow-[var(--club-shadow-soft)]'
                    : 'bg-[var(--club-canvas)] border-[var(--club-border)] opacity-80'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl border border-[var(--club-border)] flex items-center justify-center shrink-0 ${
                    unlocked ? 'bg-[var(--club-gold-soft)]' : 'bg-[var(--club-surface-soft)]'
                  }`}
                >
                  <BadgeIcon iconKey={badge.iconKey} unlocked={unlocked} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-sm text-[var(--club-ink)] truncate">
                      {badge.title}
                    </h3>
                    {!unlocked && <Lock size={13} className="text-[var(--club-ink-muted)] shrink-0" />}
                  </div>
                  <p className="text-xs text-[var(--club-ink-muted)] mt-1 leading-relaxed">
                    {badge.description}
                  </p>
                  <div className="text-[11px] font-medium mt-2.5 text-[var(--club-ink-muted)]">
                    {unlocked ? (
                      <span className="text-[var(--club-sage)] font-semibold">Unlocked · +{badge.xpBonus} XP awarded</span>
                    ) : (
                      <span>Reward: +{badge.xpBonus} XP</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
