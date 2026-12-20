import type { WardrobeItem } from '../data/avatars';

interface WardrobeItemIconProps {
  category: 'hair' | 'top' | 'bottom' | 'dress' | 'accessory' | 'shoe' | 'background' | 'skin' | 'eye';
  item: WardrobeItem;
}

export function WardrobeItemIcon({ category, item }: WardrobeItemIconProps) {
  const stroke = '#5C403A';

  if (category === 'skin' || category === 'eye') {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10 mx-auto" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill={item.swatch} stroke={stroke} strokeWidth="2" />
        {category === 'eye' && (
          <>
            <circle cx="24" cy="28" r="8" fill={item.secondarySwatch} opacity="0.7" />
            <circle cx="19" cy="19" r="4" fill="#FFFFFF" />
          </>
        )}
      </svg>
    );
  }

  if (category === 'background') {
    return (
      <div
        className="w-full h-11 rounded-xl border border-[var(--club-border)]"
        style={{
          background: `linear-gradient(135deg, ${item.swatch} 0%, ${item.secondarySwatch} 100%)`,
        }}
      />
    );
  }

  if (category === 'top') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto" aria-hidden="true">
        <path d="M12 12 L4 20 L10 25 L14 20 V40 H34 V20 L38 25 L44 20 L36 12 H12 Z" fill={item.swatch} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        <path d="M18 12 Q24 20 30 12" fill={item.secondarySwatch} stroke={stroke} strokeWidth="1.6" />
        {item.accentSwatch && <circle cx="24" cy="21" r="2.6" fill={item.accentSwatch} />}
      </svg>
    );
  }

  if (category === 'bottom') {
    const isPants = item.id === 'casual-trousers';
    const isShorts = item.id === 'shorts';
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto" aria-hidden="true">
        {isPants ? (
          <path d="M12 8 H36 L39 42 H27 L24 22 L21 42 H9 Z" fill={item.swatch} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        ) : isShorts ? (
          <path d="M12 12 H36 L40 34 H27 L24 25 L21 34 H8 Z" fill={item.swatch} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        ) : (
          <>
            <path d="M14 10 H34 L42 38 Q24 43 6 38 Z" fill={item.swatch} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <line x1="20" y1="10" x2="16" y2="39" stroke={item.secondarySwatch} strokeWidth="1.5" />
            <line x1="28" y1="10" x2="32" y2="39" stroke={item.secondarySwatch} strokeWidth="1.5" />
          </>
        )}
      </svg>
    );
  }

  if (category === 'dress') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto" aria-hidden="true">
        <path d="M15 8 H33 L31 21 L41 41 Q24 45 7 41 L17 21 Z" fill={item.swatch} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        <rect x="16" y="19" width="16" height="4" rx="2" fill={item.accentSwatch ?? item.secondarySwatch} />
        <path d="M19 8 Q24 14 29 8" fill={item.secondarySwatch} stroke={stroke} strokeWidth="1.4" />
      </svg>
    );
  }

  if (category === 'shoe') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto" aria-hidden="true">
        <path d="M8 29 C8 22 18 22 28 24 C36 25 40 28 40 34 H8 Z" fill={item.swatch} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        <rect x="8" y="34" width="32" height="5" rx="2.5" fill={item.secondarySwatch} stroke={stroke} strokeWidth="1.8" />
      </svg>
    );
  }

  if (category === 'hair') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto" aria-hidden="true">
        {item.id === 'twin-tails' ? (
          <>
            <path d="M14 14 C6 18 4 30 9 40 C13 36 14 26 16 20 Z" fill={item.swatch} stroke={stroke} strokeWidth="1.8" />
            <path d="M34 14 C42 18 44 30 39 40 C35 36 34 26 32 20 Z" fill={item.swatch} stroke={stroke} strokeWidth="1.8" />
            <circle cx="24" cy="20" r="12" fill={item.swatch} stroke={stroke} strokeWidth="1.8" />
          </>
        ) : item.id === 'ponytail' ? (
          <>
            <path d="M31 15 C42 16 44 30 38 38 C36 30 34 24 30 20 Z" fill={item.swatch} stroke={stroke} strokeWidth="1.8" />
            <circle cx="22" cy="21" r="12" fill={item.swatch} stroke={stroke} strokeWidth="1.8" />
          </>
        ) : item.id === 'short-brown' ? (
          <path d="M11 26 C11 12 17 8 24 8 C31 8 37 12 37 26 C37 32 34 35 30 36 H18 C14 35 11 32 11 26 Z" fill={item.swatch} stroke={stroke} strokeWidth="1.8" />
        ) : (
          <path d="M10 22 C10 10 17 7 24 7 C31 7 38 10 38 22 L40 40 C34 42 14 42 8 40 Z" fill={item.swatch} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
        )}
        <path d="M16 16 Q24 11 31 15" stroke={item.secondarySwatch} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
      </svg>
    );
  }

  // Accessories
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 mx-auto" aria-hidden="true">
      {item.id === 'pink-bow' && (
        <g transform="translate(24,24)" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round">
          <path d="M0 0 C-12 -14 -20 2 -10 10 C-5 13 0 4 0 0 Z" fill={item.swatch} />
          <path d="M0 0 C12 -14 20 2 10 10 C5 13 0 4 0 0 Z" fill={item.swatch} />
          <circle cx="0" cy="1" r="4" fill={item.secondarySwatch} />
        </g>
      )}
      {item.id === 'star-clip' && (
        <path d="M24 8 L28.5 18.5 L40 20 L31.2 27.5 L33.8 39 L24 33 L14.2 39 L16.8 27.5 L8 20 L19.5 18.5 Z" fill={item.swatch} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      )}
      {item.id === 'flower-clip' && (
        <g transform="translate(24,24)" stroke={stroke} strokeWidth="1.4">
          <circle cx="0" cy="-9" r="6" fill={item.swatch} />
          <circle cx="8.5" cy="-2.8" r="6" fill={item.swatch} />
          <circle cx="5.2" cy="7.2" r="6" fill={item.swatch} />
          <circle cx="-5.2" cy="7.2" r="6" fill={item.swatch} />
          <circle cx="-8.5" cy="-2.8" r="6" fill={item.swatch} />
          <circle cx="0" cy="0" r="5" fill={item.secondarySwatch} />
        </g>
      )}
      {item.id === 'round-glasses' && (
        <g fill="none" stroke={item.swatch} strokeWidth="2.8">
          <circle cx="15" cy="25" r="8" fill="#FFFFFF" fillOpacity="0.4" />
          <circle cx="33" cy="25" r="8" fill="#FFFFFF" fillOpacity="0.4" />
          <path d="M23 24 Q24 21 25 24" />
        </g>
      )}
      {item.id === 'headphones' && (
        <g stroke={stroke} strokeWidth="1.8">
          <path d="M12 28 C12 10 36 10 36 28" fill="none" stroke={item.swatch} strokeWidth="5" />
          <rect x="8" y="22" width="8" height="15" rx="4" fill={item.secondarySwatch} />
          <rect x="32" y="22" width="8" height="15" rx="4" fill={item.secondarySwatch} />
        </g>
      )}
      {item.id === 'ribbon' && (
        <g stroke={stroke} strokeWidth="1.8" strokeLinejoin="round">
          <path d="M24 20 L10 32 L16 38 L24 27 L32 38 L38 32 Z" fill={item.swatch} />
          <circle cx="24" cy="20" r="5" fill={item.secondarySwatch} />
        </g>
      )}
      {item.id === 'school-bag' && (
        <g stroke={stroke} strokeWidth="1.8" strokeLinejoin="round">
          <rect x="10" y="16" width="28" height="22" rx="5" fill={item.swatch} />
          <path d="M10 21 Q24 28 38 21 V19 C38 16 35 16 24 16 C13 16 10 16 10 19 Z" fill="#A0705C" />
          <circle cx="24" cy="25" r="2.5" fill="#F5CB69" />
          <path d="M17 16 C17 9 31 9 31 16" fill="none" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
}
