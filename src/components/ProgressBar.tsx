interface ProgressBarProps {
  value: number; // 0..100
  label?: string;
  tone?: 'accent' | 'sage' | 'gold';
  heightClass?: string;
}

export function ProgressBar({
  value,
  label,
  tone = 'accent',
  heightClass = 'h-2.5',
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  const fillColor =
    tone === 'sage'
      ? 'var(--club-sage)'
      : tone === 'gold'
      ? 'var(--club-gold)'
      : 'var(--club-accent)';

  return (
    <div
      className={`w-full rounded-full overflow-hidden bg-[var(--club-surface-soft)] border border-[var(--club-border)] ${heightClass}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Progress'}
    >
      <div
        className="h-full rounded-full transition-all duration-300 ease-out"
        style={{
          width: `${clamped}%`,
          backgroundColor: fillColor,
        }}
      />
    </div>
  );
}
