import { ArrowRight, CheckCircle2, Plus } from 'lucide-react';
import { DAILY_CHALLENGES } from '../data/challenges';
import { getChallengeProgress, getTodayKey } from '../services/gamification';
import type { AppRoute, ClubState, DailyChallengeTemplate } from '../types';
import { TinyStar } from '../components/DecorativeMotifs';
import { ProgressBar } from '../components/ProgressBar';

interface ChallengesPageProps {
  state: ClubState;
  onNavigate: (route: AppRoute) => void;
  onIncrementStep: (challenge: DailyChallengeTemplate) => void;
  onClaimReward: (challenge: DailyChallengeTemplate) => void;
}

const CHALLENGE_ROUTES: Record<DailyChallengeTemplate['kind'], AppRoute> = {
  vocabulary: 'reading',
  'writing-sentences': 'writing',
  listening: 'listening',
  reading: 'reading',
  speaking: 'speaking',
};

export function ChallengesPage({
  state,
  onNavigate,
  onIncrementStep,
  onClaimReward,
}: ChallengesPageProps) {
  const todayKey = getTodayKey();
  const formattedDate = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const statuses = DAILY_CHALLENGES.map((challenge) => ({
    challenge,
    progress: getChallengeProgress(challenge, state, todayKey),
  }));

  const completedCount = statuses.filter((s) => s.progress.complete).length;
  const claimedCount = statuses.filter((s) => s.progress.claimed).length;
  const overallPercent = Math.round((completedCount / DAILY_CHALLENGES.length) * 100);

  return (
    <div className="space-y-6 club-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
            {formattedDate} · Tracked automatically for today
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
            Daily Challenges
          </h1>
          <p className="text-sm text-[var(--club-ink-muted)] mt-1">
            Each mission reward can be claimed once per day. Complete them through practice rooms or self-study check-offs.
          </p>
        </div>
      </div>

      <section className="club-card-soft p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--club-accent)]">
            <TinyStar />
            <span>Today’s Mission Progress</span>
          </div>
          <h2 className="font-display text-xl font-semibold text-[var(--club-ink)]">
            {completedCount === DAILY_CHALLENGES.length
              ? 'All daily missions complete! Wonderful work today.'
              : `${completedCount} of ${DAILY_CHALLENGES.length} missions ready`}
          </h2>
          <ProgressBar
            value={overallPercent}
            label="Daily challenge completion"
            tone={completedCount === DAILY_CHALLENGES.length ? 'sage' : 'accent'}
          />
        </div>
        <div className="text-left sm:text-right shrink-0">
          <div className="font-mono-num text-2xl font-semibold text-[var(--club-ink)]">
            {claimedCount}/{DAILY_CHALLENGES.length}
          </div>
          <div className="text-xs text-[var(--club-ink-muted)]">Rewards claimed</div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statuses.map(({ challenge, progress }) => {
          const percent = Math.round((progress.current / challenge.targetCount) * 100);
          return (
            <article
              key={challenge.id}
              className="club-card p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--club-ink)]">
                      {challenge.title}
                    </h3>
                    <p className="text-xs text-[var(--club-ink-muted)] mt-1">
                      +{challenge.xpReward} XP · {progress.current} / {progress.target} completed
                    </p>
                  </div>
                  {progress.claimed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--club-sage)] shrink-0">
                      <CheckCircle2 size={15} />
                      Claimed
                    </span>
                  ) : progress.complete ? (
                    <span className="text-xs font-semibold text-[var(--club-accent)] shrink-0">
                      Ready
                    </span>
                  ) : null}
                </div>

                <p className="text-sm text-[var(--club-ink-muted)] leading-relaxed">
                  {challenge.description}
                </p>

                <ProgressBar
                  value={percent}
                  label={challenge.title}
                  tone={progress.claimed ? 'sage' : 'accent'}
                  heightClass="h-2"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--club-border)]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(CHALLENGE_ROUTES[challenge.kind])}
                    className="club-button-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap"
                  >
                    <span>Open Room</span>
                    <ArrowRight size={13} />
                  </button>
                  {!progress.complete && challenge.kind === 'vocabulary' && (
                    <button
                      type="button"
                      onClick={() => onIncrementStep(challenge)}
                      className="club-button-secondary inline-flex items-center gap-1 px-3 py-2 text-xs whitespace-nowrap"
                    >
                      <Plus size={13} />
                      <span>Log word</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!progress.complete || progress.claimed}
                  onClick={() => onClaimReward(challenge)}
                  className="club-button-primary px-4 py-2 text-xs disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {progress.claimed ? 'Reward Claimed' : `Claim +${challenge.xpReward} XP`}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
