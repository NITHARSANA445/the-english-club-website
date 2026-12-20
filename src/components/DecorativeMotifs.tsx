export function SakuraPetal({ className = '' }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 2C14 5 16.5 9.2 14.2 14.2C12.8 17.2 10 18.2 10 18.2C10 18.2 7.2 17.2 5.8 14.2C3.5 9.2 6 5 10 2Z"
        fill="#F4C5D3"
      />
      <path d="M10 2V12" stroke="#D98BA3" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function TinyStar({ className = '' }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2Z"
        fill="#E9C77B"
      />
    </svg>
  );
}

export function CozyCloud({ className = '' }: { className?: string }) {
  return (
    <svg width="36" height="20" viewBox="0 0 40 22" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 18H31C34.8 18 37.5 15.6 37.5 12.2C37.5 9.1 35.1 6.7 32 6.5C30.8 3.5 27.9 1.5 24.4 1.5C20.2 1.5 16.7 4.4 16 8.3C15.1 7.9 14.1 7.7 13 7.7C8.6 7.7 5 10.6 5 14.1C5 16.3 6.7 18 9 18Z"
        fill="var(--club-surface)"
        stroke="var(--club-border)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function TinyFlower({ className = '' }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="6.5" r="4" fill="#F9DCE4" />
      <circle cx="17.2" cy="10.2" r="4" fill="#F9DCE4" />
      <circle cx="15.2" cy="16.2" r="4" fill="#F9DCE4" />
      <circle cx="8.8" cy="16.2" r="4" fill="#F9DCE4" />
      <circle cx="6.8" cy="10.2" r="4" fill="#F9DCE4" />
      <circle cx="12" cy="11.8" r="3" fill="#E8C26E" />
    </svg>
  );
}
