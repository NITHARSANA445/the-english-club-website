import { DEFAULT_CHARACTER, normalizeCharacterSettings } from '../data/avatars';
import type { CharacterSettings } from '../types';
import { AnimeCharacter } from './AnimeCharacter';

interface AvatarDisplayProps {
  character?: CharacterSettings;
  /** Optional shorthand overrides for demo leaderboard entries or quick previews */
  baseAvatarId?: string;
  hairStyleId?: string;
  outfitId?: string;
  accessoryId?: string;
  backgroundId?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  variant?: 'portrait' | 'full';
  alt?: string;
  className?: string;
}

const SIZE_MAP: Record<NonNullable<AvatarDisplayProps['size']>, string> = {
  xs: 'w-9 h-9 rounded-full',
  sm: 'w-12 h-12 rounded-2xl',
  md: 'w-16 h-16 rounded-2xl',
  lg: 'w-28 h-28 rounded-3xl',
  xl: 'w-44 h-44 sm:w-52 sm:h-52 rounded-[2rem]',
  full: 'w-full max-w-[270px] aspect-[240/340] rounded-[2rem]',
};

export function AvatarDisplay({
  character,
  baseAvatarId,
  hairStyleId,
  outfitId,
  accessoryId,
  backgroundId,
  size = 'md',
  variant,
  className = '',
}: AvatarDisplayProps) {
  const resolved: CharacterSettings = character
    ? normalizeCharacterSettings(character)
    : normalizeCharacterSettings({
        ...DEFAULT_CHARACTER,
        baseAvatarId: baseAvatarId ?? DEFAULT_CHARACTER.baseAvatarId,
        hairStyleId: hairStyleId ?? DEFAULT_CHARACTER.hairStyleId,
        topId: outfitId ?? DEFAULT_CHARACTER.topId,
        accessoryIds: accessoryId && accessoryId !== 'none' ? [accessoryId] : [],
        backgroundId: backgroundId ?? DEFAULT_CHARACTER.backgroundId,
      });

  const resolvedVariant = variant ?? (size === 'full' ? 'full' : 'portrait');

  return (
    <div
      className={`relative shrink-0 overflow-hidden select-none border-2 border-white shadow-[0_10px_22px_-10px_rgba(110,81,75,0.28)] ${SIZE_MAP[size]} ${className}`}
    >
      <AnimeCharacter character={resolved} variant={resolvedVariant} showBackground />
    </div>
  );
}
