interface WeeklyChartProps {
  days: Array<{ dateKey: string; label: string; minutes: number; xp: number }>;
  dailyGoalMinutes: number;
}

export function WeeklyChart({ days, dailyGoalMinutes }: WeeklyChartProps) {
  const maxMinutes = Math.max(dailyGoalMinutes, ...days.map((d) => d.minutes), 10);

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-40 pt-4">
        {days.map((day) => {
          const heightPercent = Math.max(day.minutes > 0 ? 12 : 4, Math.round((day.minutes / maxMinutes) * 100));
          const metGoal = day.minutes >= dailyGoalMinutes && day.minutes > 0;
          const isToday = day.label === 'Today';

          return (
            <div key={day.dateKey} className="flex flex-col items-center justify-end h-full gap-2 min-w-0">
              <span className="text-[11px] font-mono-num text-[var(--club-ink-muted)] truncate">
                {day.minutes > 0 ? `${day.minutes}m` : '0m'}
              </span>
              <div className="relative w-full max-w-[40px] flex-1 flex items-end rounded-xl bg-[var(--club-surface-soft)] overflow-hidden">
                <div
                  className="w-full rounded-xl transition-all duration-300 ease-out"
                  style={{
                    height: `${heightPercent}%`,
                    backgroundColor: metGoal
                      ? 'var(--club-sage)'
                      : day.minutes > 0
                      ? 'var(--club-accent)'
                      : 'var(--club-border)',
                  }}
                  title={`${day.label}: ${day.minutes} minutes · ${day.xp} XP`}
                />
              </div>
              <span
                className={`text-xs truncate max-w-full ${
                  isToday ? 'font-semibold text-[var(--club-accent)]' : 'text-[var(--club-ink-muted)]'
                }`}
              >
                {day.label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-3 border-t border-[var(--club-border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--club-ink-muted)]">
        <span>Goal target: {dailyGoalMinutes} min/day</span>
        <span>
          Total this week:{' '}
          <strong className="font-mono-num text-[var(--club-ink)]">
            {days.reduce((sum, d) => sum + d.minutes, 0)} min
          </strong>{' '}
          ·{' '}
          <strong className="font-mono-num text-[var(--club-ink)]">
            {days.reduce((sum, d) => sum + d.xp, 0)} XP
          </strong>
        </span>
      </div>
    </div>
  );
}
