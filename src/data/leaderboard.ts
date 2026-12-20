import type { CharacterSettings, DemoLeaderboardEntry } from '../types';

/**
 * Clearly labelled demonstration student profiles.
 * These are sample entries for previewing the leaderboard layout before
 * Firebase Authentication and Firestore are connected for real multiplayer rankings.
 */
export interface DemoLeaderboardItem extends DemoLeaderboardEntry {
  character: Partial<CharacterSettings>;
}

export const DEMO_LEADERBOARD_PROFILES: DemoLeaderboardItem[] = [
  {
    id: 'demo-aiko',
    displayName: 'Aiko (Sample)',
    avatarId: 'sakura',
    outfitId: 'pink-sweater',
    accessoryId: 'pink-bow',
    backgroundId: 'blush-cloud',
    xp: 620,
    streakDays: 9,
    isDemo: true,
    character: {
      hairStyleId: 'long-black',
      eyeColorId: 'rose-plum',
      skinToneId: 'porcelain',
      outfitMode: 'dress',
      dressId: 'pink-dress',
      accessoryIds: ['pink-bow'],
      backgroundId: 'blush-cloud',
    },
  },
  {
    id: 'demo-ren',
    displayName: 'Ren (Sample)',
    avatarId: 'haru',
    outfitId: 'lavender-sweater',
    accessoryId: 'round-glasses',
    backgroundId: 'lavender-sky',
    xp: 480,
    streakDays: 6,
    isDemo: true,
    character: {
      hairStyleId: 'short-brown',
      eyeColorId: 'soft-indigo',
      skinToneId: 'warm-cream',
      outfitMode: 'separates',
      topId: 'lavender-sweater',
      bottomId: 'casual-trousers',
      accessoryIds: ['round-glasses'],
      backgroundId: 'lavender-sky',
    },
  },
  {
    id: 'demo-mei',
    displayName: 'Mei (Sample)',
    avatarId: 'hana',
    outfitId: 'cream-cardigan',
    accessoryId: 'flower-clip',
    backgroundId: 'peach-tea',
    xp: 310,
    streakDays: 4,
    isDemo: true,
    character: {
      hairStyleId: 'twin-tails',
      eyeColorId: 'hazel',
      skinToneId: 'peach-glow',
      outfitMode: 'separates',
      topId: 'cream-cardigan',
      bottomId: 'pleated-pink',
      accessoryIds: ['flower-clip'],
      backgroundId: 'peach-tea',
    },
  },
  {
    id: 'demo-yuto',
    displayName: 'Yuto (Sample)',
    avatarId: 'sora',
    outfitId: 'blue-shirt',
    accessoryId: 'headphones',
    backgroundId: 'sage-garden',
    xp: 185,
    streakDays: 3,
    isDemo: true,
    character: {
      hairStyleId: 'ponytail',
      eyeColorId: 'amber',
      skinToneId: 'warm-cream',
      outfitMode: 'separates',
      topId: 'blue-shirt',
      bottomId: 'shorts',
      accessoryIds: ['headphones'],
      backgroundId: 'sage-garden',
    },
  },
  {
    id: 'demo-nina',
    displayName: 'Nina (Sample)',
    avatarId: 'sakura',
    outfitId: 'winter-sweater',
    accessoryId: 'star-clip',
    backgroundId: 'stationery-dots',
    xp: 90,
    streakDays: 1,
    isDemo: true,
    character: {
      hairStyleId: 'wavy',
      eyeColorId: 'warm-brown',
      skinToneId: 'caramel',
      outfitMode: 'dress',
      dressId: 'winter-dress',
      accessoryIds: ['star-clip'],
      backgroundId: 'stationery-dots',
    },
  },
];
