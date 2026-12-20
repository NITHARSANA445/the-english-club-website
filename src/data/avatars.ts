import type { CharacterSettings } from '../types';

export const HERO_CLASSROOM_IMAGE = '/src/assets/images/hero_anime_classroom_1797780668159.jpg';
export const VIRTUAL_CLASSROOM_IMAGE = '/src/assets/images/virtual_classroom_scene_1797780669271.jpg';

export interface BaseAvatarOption {
  id: string;
  name: string;
  tagline: string;
  imageUrl: string;
  cropClass: string;
  fallbackBg: string;
  preset: Pick<
    CharacterSettings,
    'skinToneId' | 'eyeColorId' | 'hairStyleId' | 'outfitMode' | 'topId' | 'bottomId' | 'dressId' | 'shoeId' | 'accessoryIds' | 'backgroundId'
  >;
}

export const BASE_AVATARS: BaseAvatarOption[] = [
  {
    id: 'sakura',
    name: 'Mina',
    tagline: 'Blush sweater & pleated skirt',
    imageUrl: '/src/assets/images/avatar_sakura_1797780669657.jpg',
    cropClass: 'object-cover object-top scale-105',
    fallbackBg: 'from-[#F7DCE5] to-[#FFF8F0]',
    preset: {
      skinToneId: 'porcelain',
      eyeColorId: 'warm-brown',
      hairStyleId: 'short-brown',
      outfitMode: 'separates',
      topId: 'pink-sweater',
      bottomId: 'pleated-pink',
      dressId: 'pink-dress',
      shoeId: 'pink-shoes',
      accessoryIds: ['pink-bow'],
      backgroundId: 'blush-cloud',
    },
  },
  {
    id: 'haru',
    name: 'Haru',
    tagline: 'Lavender knit & trousers',
    imageUrl: '/src/assets/images/avatar_haru_1797780668386.jpg',
    cropClass: 'object-cover object-center scale-[1.18]',
    fallbackBg: 'from-[#E9E0F5] to-[#FFF8F0]',
    preset: {
      skinToneId: 'warm-cream',
      eyeColorId: 'amber',
      hairStyleId: 'short-brown',
      outfitMode: 'separates',
      topId: 'lavender-sweater',
      bottomId: 'casual-trousers',
      dressId: 'lavender-dress',
      shoeId: 'white-sneakers',
      accessoryIds: ['headphones'],
      backgroundId: 'lavender-sky',
    },
  },
  {
    id: 'hana',
    name: 'Hana',
    tagline: 'Twin tails & cozy cardigan',
    imageUrl: '/src/assets/images/avatar_hana_1797780666730.jpg',
    cropClass: 'object-cover object-top scale-105',
    fallbackBg: 'from-[#F9D9C5] to-[#FFF8F0]',
    preset: {
      skinToneId: 'peach-glow',
      eyeColorId: 'hazel',
      hairStyleId: 'twin-tails',
      outfitMode: 'separates',
      topId: 'cream-cardigan',
      bottomId: 'school-skirt',
      dressId: 'floral-dress',
      shoeId: 'brown-shoes',
      accessoryIds: ['round-glasses', 'star-clip'],
      backgroundId: 'peach-tea',
    },
  },
  {
    id: 'sora',
    name: 'Sora',
    tagline: 'Wavy hair & pastel dress',
    imageUrl: '/src/assets/images/avatar_sora_1797780669637.jpg',
    cropClass: 'object-cover object-top scale-105',
    fallbackBg: 'from-[#E9E0F5] to-[#F7DCE5]',
    preset: {
      skinToneId: 'porcelain',
      eyeColorId: 'soft-indigo',
      hairStyleId: 'wavy',
      outfitMode: 'dress',
      topId: 'white-shirt',
      bottomId: 'lavender-skirt',
      dressId: 'lavender-dress',
      shoeId: 'school-shoes',
      accessoryIds: ['star-clip', 'school-bag'],
      backgroundId: 'study-desk',
    },
  },
];

export interface WardrobeItem {
  id: string;
  label: string;
  description: string;
  swatch: string;
  secondarySwatch: string;
  accentSwatch?: string;
}

export const SKIN_TONES: WardrobeItem[] = [
  { id: 'porcelain', label: 'Porcelain', description: 'Soft rosy ivory', swatch: '#FDE8DE', secondarySwatch: '#F2C9BA' },
  { id: 'warm-cream', label: 'Warm Cream', description: 'Light warm peach', swatch: '#F9DEC9', secondarySwatch: '#E4B79C' },
  { id: 'peach-glow', label: 'Honey Peach', description: 'Golden light tan', swatch: '#EFC6A8', secondarySwatch: '#D49E7D' },
  { id: 'caramel', label: 'Warm Caramel', description: 'Rich cozy bronze', swatch: '#C99474', secondarySwatch: '#A66F52' },
];

export const EYE_COLORS: WardrobeItem[] = [
  { id: 'warm-brown', label: 'Cocoa Brown', description: 'Warm anime brown', swatch: '#6E4A42', secondarySwatch: '#A77B6F' },
  { id: 'soft-indigo', label: 'Dusk Indigo', description: 'Gentle slate blue', swatch: '#56648F', secondarySwatch: '#92A2D4' },
  { id: 'hazel', label: 'Honey Hazel', description: 'Warm golden hazel', swatch: '#8A6740', secondarySwatch: '#CFA36A' },
  { id: 'amber', label: 'Soft Amber', description: 'Sunny light brown', swatch: '#9A6340', secondarySwatch: '#DF9F6C' },
  { id: 'rose-plum', label: 'Berry Plum', description: 'Dreamy muted rose', swatch: '#7D4D69', secondarySwatch: '#C98CAE' },
];

export const HAIR_STYLE_OPTIONS: WardrobeItem[] = [
  { id: 'long-brown', label: 'Long Brown Hair', description: 'Flowing chestnut locks', swatch: '#7A5246', secondarySwatch: '#A67A68' },
  { id: 'short-brown', label: 'Short Brown Hair', description: 'Cute soft bob cut', swatch: '#865C4E', secondarySwatch: '#B48876' },
  { id: 'twin-tails', label: 'Twin Tails', description: 'Bouncy ribbon twin tails', swatch: '#7F564A', secondarySwatch: '#B18373' },
  { id: 'ponytail', label: 'Ponytail', description: 'Cheerful side ponytail', swatch: '#6F4A3E', secondarySwatch: '#9E7363' },
  { id: 'long-black', label: 'Long Black Hair', description: 'Sleek silky dark hair', swatch: '#3C3238', secondarySwatch: '#6D6172' },
  { id: 'wavy', label: 'Wavy Hair', description: 'Soft romantic waves', swatch: '#8E625C', secondarySwatch: '#C2948D' },
];

export const TOP_OPTIONS: WardrobeItem[] = [
  { id: 'pink-sweater', label: 'Pink School Sweater', description: 'Blush knit over white collar', swatch: '#F4C6D7', secondarySwatch: '#FFF8F0', accentSwatch: '#C86485' },
  { id: 'lavender-sweater', label: 'Lavender School Sweater', description: 'Lilac knit vest & shirt', swatch: '#D6C6EE', secondarySwatch: '#FFFDFB', accentSwatch: '#7F63AA' },
  { id: 'white-shirt', label: 'White School Shirt', description: 'Crisp uniform blouse & tie', swatch: '#FFFDFB', secondarySwatch: '#F7DCE5', accentSwatch: '#C55779' },
  { id: 'cream-cardigan', label: 'Cream Cardigan', description: 'Cozy buttoned knit layer', swatch: '#F6E8D8', secondarySwatch: '#F4C6D7', accentSwatch: '#9D7361' },
  { id: 'pink-hoodie', label: 'Pink Hoodie', description: 'Relaxed pocket pullover', swatch: '#F3C2D2', secondarySwatch: '#FAE4EC', accentSwatch: '#BD6482' },
  { id: 'blue-shirt', label: 'Blue Casual Shirt', description: 'Pastel sky button shirt', swatch: '#C9DDF0', secondarySwatch: '#F7FAFE', accentSwatch: '#6386AD' },
  { id: 'winter-sweater', label: 'Cozy Winter Sweater', description: 'Chunky knit turtleneck', swatch: '#EED6CB', secondarySwatch: '#F7DCE5', accentSwatch: '#8C5E58' },
];

export const BOTTOM_OPTIONS: WardrobeItem[] = [
  { id: 'school-skirt', label: 'School Skirt', description: 'Classic cocoa pleated skirt', swatch: '#6E514B', secondarySwatch: '#583F3A', accentSwatch: '#F4C6D7' },
  { id: 'pleated-pink', label: 'Pleated Pink Skirt', description: 'Blush pleats with cream hem', swatch: '#EFAFC6', secondarySwatch: '#D58DA8', accentSwatch: '#FFF8F0' },
  { id: 'lavender-skirt', label: 'Lavender Skirt', description: 'Soft lilac pleated skirt', swatch: '#CFC0E8', secondarySwatch: '#AE9AD1', accentSwatch: '#FFF8F0' },
  { id: 'casual-trousers', label: 'Casual Trousers', description: 'Warm oat wide study pants', swatch: '#D7C3B4', secondarySwatch: '#BA9E8C', accentSwatch: '#6E514B' },
  { id: 'shorts', label: 'Shorts', description: 'Cute tailored cream shorts', swatch: '#B99888', secondarySwatch: '#9A7868', accentSwatch: '#FFF8F0' },
];

export const DRESS_OPTIONS: WardrobeItem[] = [
  { id: 'pink-dress', label: 'Pink School Dress', description: 'Pinafore dress & crisp blouse', swatch: '#F1BDD0', secondarySwatch: '#FFFDFB', accentSwatch: '#C25B7E' },
  { id: 'lavender-dress', label: 'Lavender Dress', description: 'Flared lilac ribbon dress', swatch: '#D8C8F0', secondarySwatch: '#B9A3DE', accentSwatch: '#FFF8F0' },
  { id: 'floral-dress', label: 'Floral Dress', description: 'Cream tea dress with petals', swatch: '#FFF5EB', secondarySwatch: '#F4C6D7', accentSwatch: '#E8B85C' },
  { id: 'winter-dress', label: 'Cozy Winter Dress', description: 'Plum-berry sweater dress', swatch: '#C98A9E', secondarySwatch: '#F6E8D8', accentSwatch: '#6E514B' },
];

export const ACCESSORY_OPTIONS: WardrobeItem[] = [
  { id: 'pink-bow', label: 'Pink Hair Bow', description: 'Oversized blush ribbon bow', swatch: '#F0A4BE', secondarySwatch: '#D67C9B' },
  { id: 'star-clip', label: 'Star Hair Clip', description: 'Shining gold star pin', swatch: '#F5CB69', secondarySwatch: '#C99634' },
  { id: 'flower-clip', label: 'Flower Hair Clip', description: 'Sweet sakura daisy clip', swatch: '#F7C2D4', secondarySwatch: '#F1CB6B' },
  { id: 'round-glasses', label: 'Round Glasses', description: 'Thin warm-gold study frames', swatch: '#A67A5B', secondarySwatch: '#FFFDFB' },
  { id: 'headphones', label: 'Headphones', description: 'Pastel listening club set', swatch: '#E9E0F5', secondarySwatch: '#F4C6D7' },
  { id: 'ribbon', label: 'Ribbon', description: 'Satin collar neck ribbon', swatch: '#DF85A5', secondarySwatch: '#F7DCE5' },
  { id: 'school-bag', label: 'Small School Bag', description: 'Warm-brown leather satchel', swatch: '#8D6150', secondarySwatch: '#F4C6D7' },
];

export const SHOE_OPTIONS: WardrobeItem[] = [
  { id: 'school-shoes', label: 'School Shoes', description: 'Classic cocoa loafers', swatch: '#5E423D', secondarySwatch: '#FFFDFB' },
  { id: 'pink-shoes', label: 'Pink Shoes', description: 'Cute blush Mary Janes', swatch: '#E59BB5', secondarySwatch: '#FFF8F0' },
  { id: 'white-sneakers', label: 'White Sneakers', description: 'Cream casual trainers', swatch: '#FFFDFB', secondarySwatch: '#F4C6D7' },
  { id: 'brown-shoes', label: 'Brown Shoes', description: 'Warm caramel lace-ups', swatch: '#96684E', secondarySwatch: '#F6E8D8' },
];

export const BACKGROUND_OPTIONS: WardrobeItem[] = [
  { id: 'blush-cloud', label: 'Blush Cloud', description: 'Soft pink sky & tiny stars', swatch: '#F7DCE5', secondarySwatch: '#FFF8F0' },
  { id: 'lavender-sky', label: 'Lavender Sky', description: 'Dreamy lilac pastel glow', swatch: '#E9E0F5', secondarySwatch: '#FAF6FF' },
  { id: 'peach-tea', label: 'Peach Morning', description: 'Warm sunlit peach & petals', swatch: '#F9D9C5', secondarySwatch: '#FFF8F0' },
  { id: 'study-desk', label: 'Cozy Study Room', description: 'Window light & pastel books', swatch: '#FDF0E8', secondarySwatch: '#F7DCE5' },
  { id: 'sage-garden', label: 'Garden Breeze', description: 'Fresh mint & daisy sprigs', swatch: '#E5F2EB', secondarySwatch: '#FFF9F3' },
  { id: 'stationery-dots', label: 'Notebook Grid', description: 'Cream dot-grid stationery', swatch: '#FFF8F0', secondarySwatch: '#E8CFD6' },
];

export const DEFAULT_CHARACTER: CharacterSettings = {
  baseAvatarId: 'sakura',
  characterName: 'Mina',
  skinToneId: 'porcelain',
  eyeColorId: 'warm-brown',
  hairStyleId: 'short-brown',
  outfitMode: 'separates',
  topId: 'pink-sweater',
  bottomId: 'pleated-pink',
  dressId: 'pink-dress',
  shoeId: 'pink-shoes',
  accessoryIds: ['pink-bow', 'round-glasses'],
  backgroundId: 'blush-cloud',
  outfitId: 'pink-sweater',
  accessoryId: 'pink-bow',
};

export function getBaseAvatar(id: string): BaseAvatarOption {
  return BASE_AVATARS.find((item) => item.id === id) ?? BASE_AVATARS[0];
}

export function normalizeCharacterSettings(
  input?: Partial<CharacterSettings> | null,
): CharacterSettings {
  const base = { ...DEFAULT_CHARACTER };
  if (!input) return base;

  const hairValid = HAIR_STYLE_OPTIONS.some((h) => h.id === input.hairStyleId)
    ? input.hairStyleId!
    : base.hairStyleId;
  const topValid = TOP_OPTIONS.some((t) => t.id === input.topId) ? input.topId! : base.topId;
  const bottomValid = BOTTOM_OPTIONS.some((b) => b.id === input.bottomId)
    ? input.bottomId!
    : base.bottomId;
  const dressValid = DRESS_OPTIONS.some((d) => d.id === input.dressId)
    ? input.dressId!
    : base.dressId;
  const shoeValid = SHOE_OPTIONS.some((s) => s.id === input.shoeId) ? input.shoeId! : base.shoeId;
  const bgValid = BACKGROUND_OPTIONS.some((bg) => bg.id === input.backgroundId)
    ? input.backgroundId!
    : base.backgroundId;
  const skinValid = SKIN_TONES.some((s) => s.id === input.skinToneId)
    ? input.skinToneId!
    : base.skinToneId;
  const eyeValid = EYE_COLORS.some((e) => e.id === input.eyeColorId)
    ? input.eyeColorId!
    : base.eyeColorId;

  const rawAccessories = Array.isArray(input.accessoryIds)
    ? input.accessoryIds.filter((id) => ACCESSORY_OPTIONS.some((a) => a.id === id))
    : input.accessoryId && ACCESSORY_OPTIONS.some((a) => a.id === input.accessoryId)
    ? [input.accessoryId]
    : base.accessoryIds;

  const mode = input.outfitMode === 'dress' ? 'dress' : 'separates';

  return {
    baseAvatarId: BASE_AVATARS.some((a) => a.id === input.baseAvatarId)
      ? input.baseAvatarId!
      : base.baseAvatarId,
    characterName: typeof input.characterName === 'string' && input.characterName.trim()
      ? input.characterName.trim().slice(0, 24)
      : base.characterName,
    skinToneId: skinValid,
    eyeColorId: eyeValid,
    hairStyleId: hairValid,
    outfitMode: mode,
    topId: topValid,
    bottomId: bottomValid,
    dressId: dressValid,
    shoeId: shoeValid,
    accessoryIds: Array.from(new Set(rawAccessories)),
    backgroundId: bgValid,
    outfitId: mode === 'dress' ? dressValid : topValid,
    accessoryId: rawAccessories[0] ?? 'none',
  };
}

export function generateRandomOutfit(current: CharacterSettings): CharacterSettings {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const useDress = Math.random() < 0.38;

  // Pick 1–3 compatible accessories (avoid crowding both glasses AND nothing? Actually glasses + clip + bag look adorable!)
  const pool = [...ACCESSORY_OPTIONS].sort(() => Math.random() - 0.5);
  const accCount = 1 + Math.floor(Math.random() * 2); // 1 or 2 cute accessories
  const chosenAcc = pool.slice(0, accCount).map((a) => a.id);

  const chosenTop = pick(TOP_OPTIONS).id;
  const chosenBottom = pick(BOTTOM_OPTIONS).id;
  const chosenDress = pick(DRESS_OPTIONS).id;

  return {
    ...current,
    hairStyleId: pick(HAIR_STYLE_OPTIONS).id,
    eyeColorId: pick(EYE_COLORS).id,
    outfitMode: useDress ? 'dress' : 'separates',
    topId: chosenTop,
    bottomId: chosenBottom,
    dressId: chosenDress,
    shoeId: pick(SHOE_OPTIONS).id,
    accessoryIds: chosenAcc,
    backgroundId: pick(BACKGROUND_OPTIONS).id,
    outfitId: useDress ? chosenDress : chosenTop,
    accessoryId: chosenAcc[0] ?? 'none',
  };
}

export function getOutfitSummaryLabel(character: CharacterSettings): string {
  if (character.outfitMode === 'dress') {
    const dress = DRESS_OPTIONS.find((d) => d.id === character.dressId)?.label ?? 'School Dress';
    const shoe = SHOE_OPTIONS.find((s) => s.id === character.shoeId)?.label ?? 'School Shoes';
    return `${dress} · ${shoe}`;
  }
  const top = TOP_OPTIONS.find((t) => t.id === character.topId)?.label ?? 'School Sweater';
  const bottom = BOTTOM_OPTIONS.find((b) => b.id === character.bottomId)?.label ?? 'School Skirt';
  return `${top} · ${bottom}`;
}
