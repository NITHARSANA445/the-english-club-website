interface ClubLogoProps {
  compact?: boolean;
}

export function ClubLogo({ compact = false }: ClubLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 22 : 24}
        height={compact ? 22 : 24}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="14" cy="14" r="13" fill="var(--club-accent-soft)" stroke="var(--club-border-strong)" strokeWidth="1" />
        <path
          d="M14 7.5C15.6 10.2 18.2 11.4 20.5 12C18.2 13.5 16.4 16 14 20.5C11.6 16 9.8 13.5 7.5 12C9.8 11.4 12.4 10.2 14 7.5Z"
          fill="var(--club-accent)"
          opacity="0.88"
        />
        <circle cx="14" cy="13.2" r="2.1" fill="#FFF9F5" />
      </svg>
      <span
        className={`font-display font-semibold tracking-tight text-[var(--club-ink)] ${
          compact ? 'text-[15px]' : 'text-[16px]'
        }`}
      >
        THE ENGLISH CLUB
      </span>
    </span>
  );
}
