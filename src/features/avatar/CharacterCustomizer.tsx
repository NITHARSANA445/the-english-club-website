import { useEffect, useState } from 'react';
import { Check, RotateCcw, Save, Shuffle } from 'lucide-react';
import {
  ACCESSORY_OPTIONS,
  BACKGROUND_OPTIONS,
  BASE_AVATARS,
  BOTTOM_OPTIONS,
  DEFAULT_CHARACTER,
  DRESS_OPTIONS,
  EYE_COLORS,
  HAIR_STYLE_OPTIONS,
  SHOE_OPTIONS,
  SKIN_TONES,
  TOP_OPTIONS,
  generateRandomOutfit,
  getOutfitSummaryLabel,
  normalizeCharacterSettings,
  type WardrobeItem,
} from '../../data/avatars';
import type { CharacterSettings } from '../../types';
import { AvatarDisplay } from '../../components/AvatarDisplay';
import { SakuraPetal, TinyStar } from '../../components/DecorativeMotifs';
import { WardrobeItemIcon } from '../../components/WardrobeItemIcon';

interface CharacterCustomizerProps {
  character: CharacterSettings;
  onSave: (patch: Partial<CharacterSettings>) => void;
  onSavedNotice: (title: string, detail: string) => void;
}

type StudioTab = 'tops' | 'bottoms' | 'dresses' | 'hair' | 'accessories' | 'shoes' | 'style';

const STUDIO_TABS: Array<{ id: StudioTab; label: string }> = [
  { id: 'tops', label: 'Tops' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'dresses', label: 'Dresses' },
  { id: 'hair', label: 'Hairstyles' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'style', label: 'Backdrop & Face' },
];

export function CharacterCustomizer({
  character,
  onSave,
  onSavedNotice,
}: CharacterCustomizerProps) {
  const [draft, setDraft] = useState<CharacterSettings>(() => normalizeCharacterSettings(character));
  const [activeTab, setActiveTab] = useState<StudioTab>('tops');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Sync draft when saved state changes externally (e.g. full progress reset)
  useEffect(() => {
    setDraft(normalizeCharacterSettings(character));
    setHasUnsavedChanges(false);
  }, [character]);

  const updateDraft = (updater: (prev: CharacterSettings) => CharacterSettings) => {
    setDraft((prev) => {
      const next = normalizeCharacterSettings(updater(prev));
      setHasUnsavedChanges(true);
      return next;
    });
  };

  const handleSave = () => {
    const cleaned = normalizeCharacterSettings({
      ...draft,
      characterName: draft.characterName.trim() || 'Mina',
    });
    onSave(cleaned);
    setHasUnsavedChanges(false);
    onSavedNotice(
      'Outfit saved',
      `${cleaned.characterName} is now wearing ${getOutfitSummaryLabel(cleaned)} across the whole club!`,
    );
  };

  const handleRandom = () => {
    updateDraft((prev) => generateRandomOutfit(prev));
  };

  const handleReset = () => {
    const resetState: CharacterSettings = {
      ...DEFAULT_CHARACTER,
      characterName: draft.characterName.trim() || DEFAULT_CHARACTER.characterName,
    };
    setDraft(resetState);
    onSave(resetState);
    setHasUnsavedChanges(false);
    onSavedNotice('Outfit reset', 'Restored the default student uniform.');
  };

  const toggleAccessory = (accessoryId: string) => {
    updateDraft((prev) => {
      const exists = prev.accessoryIds.includes(accessoryId);
      const nextIds = exists
        ? prev.accessoryIds.filter((id) => id !== accessoryId)
        : [...prev.accessoryIds, accessoryId];
      return {
        ...prev,
        accessoryIds: nextIds,
        accessoryId: nextIds[0] ?? 'none',
      };
    });
  };

  const applyPreset = (avatarId: string) => {
    const found = BASE_AVATARS.find((a) => a.id === avatarId);
    if (!found) return;
    updateDraft((prev) => ({
      ...prev,
      baseAvatarId: found.id,
      ...found.preset,
    }));
  };

  const activeHairLabel = HAIR_STYLE_OPTIONS.find((h) => h.id === draft.hairStyleId)?.label ?? '';
  const activeAccessoryLabels = draft.accessoryIds
    .map((id) => ACCESSORY_OPTIONS.find((a) => a.id === id)?.label)
    .filter(Boolean);
  const activeBgLabel = BACKGROUND_OPTIONS.find((b) => b.id === draft.backgroundId)?.label ?? '';

  const renderWardrobeGrid = (
    items: WardrobeItem[],
    category: 'top' | 'bottom' | 'dress' | 'hair' | 'accessory' | 'shoe' | 'background' | 'skin' | 'eye',
    isSelected: (id: string) => boolean,
    onSelect: (id: string) => void,
    columnsClass = 'grid-cols-2 sm:grid-cols-3',
  ) => (
    <div className={`grid ${columnsClass} gap-3`}>
      {items.map((item) => {
        const selected = isSelected(item.id);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-pressed={selected}
            className={`relative p-3.5 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-2 ${
              selected
                ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)] shadow-sm -translate-y-0.5'
                : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)] hover:-translate-y-0.5'
            }`}
          >
            {selected && (
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--club-accent)] text-white flex items-center justify-center shadow-sm"
              >
                <Check size={12} strokeWidth={3} />
              </span>
            )}
            <WardrobeItemIcon category={category} item={item} />
            <div className="min-w-0 w-full">
              <div className="text-xs font-semibold text-[var(--club-ink)] leading-snug">
                {item.label}
              </div>
              <div className="text-[11px] text-[var(--club-ink-muted)] truncate mt-0.5">
                {item.description}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6 club-enter">
      {/* Studio Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--club-accent)] mb-1">
            <SakuraPetal className="w-4 h-4" />
            <span>Interactive Dress-Up Room</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
            Character Studio
          </h1>
          <p className="text-sm text-[var(--club-ink-muted)] mt-1">
            Mix and match hairstyles, tops, bottoms, dresses, accessories, shoes, and cozy backgrounds live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRandom}
            className="club-button-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap"
          >
            <Shuffle size={16} />
            <span>Random Outfit</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="club-button-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap"
          >
            <RotateCcw size={15} />
            <span>Reset Outfit</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="club-button-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
          >
            <Save size={16} />
            <span>{hasUnsavedChanges ? 'Save Outfit *' : 'Save Outfit'}</span>
          </button>
        </div>
      </div>

      {/* Two-Column Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Live Character Preview */}
        <aside className="lg:col-span-5 lg:sticky lg:top-6 club-card washi-tape p-6 sm:p-7 flex flex-col items-center text-center gap-5">
          <div className="w-full flex items-center justify-between text-xs text-[var(--club-ink-muted)]">
            <span className="inline-flex items-center gap-1 font-medium text-[var(--club-accent)]">
              <TinyStar className="w-3.5 h-3.5" />
              Live Preview
            </span>
            <span>{draft.outfitMode === 'dress' ? 'Dress outfit' : 'Top + bottom'}</span>
          </div>

          <AvatarDisplay
            character={draft}
            size="full"
            variant="full"
            className="mx-auto"
          />

          <div className="w-full space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)]">
              {draft.characterName.trim() || 'Mina'}
            </h2>
            <p className="text-xs font-medium text-[var(--club-ink-muted)]">
              {getOutfitSummaryLabel(draft)}
            </p>
            <p className="text-[11px] text-[var(--club-ink-muted)]">
              {activeHairLabel} · {activeBgLabel}
              {activeAccessoryLabels.length > 0 ? ` · ${activeAccessoryLabels.join(', ')}` : ''}
            </p>
          </div>

          {/* Change Name */}
          <div className="w-full text-left pt-4 border-t border-[var(--club-border)]">
            <label
              htmlFor="studio-character-name"
              className="block text-xs font-semibold text-[var(--club-ink)] mb-1.5"
            >
              Character name
            </label>
            <input
              id="studio-character-name"
              type="text"
              maxLength={24}
              value={draft.characterName}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  characterName: e.target.value,
                }))
              }
              placeholder="Give your student a cute name"
              className="w-full px-4 py-2.5 rounded-xl border-2 border-[var(--club-border)] bg-[var(--club-canvas)] text-sm text-[var(--club-ink)] focus:border-[var(--club-accent)] transition-colors"
            />
          </div>

          {/* Status line */}
          <p className="text-[11px] text-[var(--club-ink-muted)]">
            {hasUnsavedChanges
              ? 'Unsaved look — click Save Outfit to update your Dashboard, Classroom, and Sidebar.'
              : 'Saved look is synced across your Dashboard, Classroom, and Sidebar.'}
          </p>
        </aside>

        {/* RIGHT COLUMN: Categories & Clothing Items */}
        <section className="lg:col-span-7 club-card p-5 sm:p-7 space-y-6">
          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Outfit categories"
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--club-surface-lavender)]/65 border border-[var(--club-border)]"
          >
            {STUDIO_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all ${
                    active
                      ? 'bg-[var(--club-surface)] text-[var(--club-accent)] shadow-sm'
                      : 'text-[var(--club-ink-muted)] hover:text-[var(--club-ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          {activeTab === 'tops' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
                  Tops ({TOP_OPTIONS.length})
                </h3>
                <span className="text-xs text-[var(--club-ink-muted)]">
                  Choosing a top pairs with your selected bottom.
                </span>
              </div>
              {renderWardrobeGrid(
                TOP_OPTIONS,
                'top',
                (id) => draft.outfitMode === 'separates' && draft.topId === id,
                (id) =>
                  updateDraft((prev) => ({
                    ...prev,
                    outfitMode: 'separates',
                    topId: id,
                    outfitId: id,
                  })),
              )}
            </div>
          )}

          {activeTab === 'bottoms' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
                  Bottoms ({BOTTOM_OPTIONS.length})
                </h3>
                <span className="text-xs text-[var(--club-ink-muted)]">
                  Pairs neatly with any top in your wardrobe.
                </span>
              </div>
              {renderWardrobeGrid(
                BOTTOM_OPTIONS,
                'bottom',
                (id) => draft.outfitMode === 'separates' && draft.bottomId === id,
                (id) =>
                  updateDraft((prev) => ({
                    ...prev,
                    outfitMode: 'separates',
                    bottomId: id,
                  })),
              )}
            </div>
          )}

          {activeTab === 'dresses' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
                  Dresses ({DRESS_OPTIONS.length})
                </h3>
                <span className="text-xs text-[var(--club-ink-muted)]">
                  One-piece dresses replace your current top and bottom.
                </span>
              </div>
              {renderWardrobeGrid(
                DRESS_OPTIONS,
                'dress',
                (id) => draft.outfitMode === 'dress' && draft.dressId === id,
                (id) =>
                  updateDraft((prev) => ({
                    ...prev,
                    outfitMode: 'dress',
                    dressId: id,
                    outfitId: id,
                  })),
                'grid-cols-2',
              )}
            </div>
          )}

          {activeTab === 'hair' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
                  Hairstyles ({HAIR_STYLE_OPTIONS.length})
                </h3>
                <span className="text-xs text-[var(--club-ink-muted)]">
                  Updates both front bangs and back hair together.
                </span>
              </div>
              {renderWardrobeGrid(
                HAIR_STYLE_OPTIONS,
                'hair',
                (id) => draft.hairStyleId === id,
                (id) => updateDraft((prev) => ({ ...prev, hairStyleId: id })),
              )}
            </div>
          )}

          {activeTab === 'accessories' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
                    Accessories ({ACCESSORY_OPTIONS.length})
                  </h3>
                  <p className="text-xs text-[var(--club-ink-muted)] mt-0.5">
                    Tap to combine multiple accessories at once! ({draft.accessoryIds.length} worn)
                  </p>
                </div>
                {draft.accessoryIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        accessoryIds: [],
                        accessoryId: 'none',
                      }))
                    }
                    className="text-xs font-semibold text-[var(--club-accent)] hover:underline whitespace-nowrap"
                  >
                    Remove all
                  </button>
                )}
              </div>
              {renderWardrobeGrid(
                ACCESSORY_OPTIONS,
                'accessory',
                (id) => draft.accessoryIds.includes(id),
                toggleAccessory,
              )}
            </div>
          )}

          {activeTab === 'shoes' && (
            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
                Shoes ({SHOE_OPTIONS.length})
              </h3>
              {renderWardrobeGrid(
                SHOE_OPTIONS,
                'shoe',
                (id) => draft.shoeId === id,
                (id) => updateDraft((prev) => ({ ...prev, shoeId: id })),
                'grid-cols-2',
              )}
            </div>
          )}

          {activeTab === 'style' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--club-ink)] mb-2">
                  Starter Presets
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {BASE_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => applyPreset(av.id)}
                      className={`p-3 rounded-2xl border-2 text-left transition-all ${
                        draft.baseAvatarId === av.id
                          ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                          : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[var(--club-ink)]">{av.name}</div>
                      <div className="text-[10px] text-[var(--club-ink-muted)] truncate">{av.tagline}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--club-ink)] mb-2">
                  Background Scene ({BACKGROUND_OPTIONS.length})
                </h3>
                {renderWardrobeGrid(
                  BACKGROUND_OPTIONS,
                  'background',
                  (id) => draft.backgroundId === id,
                  (id) => updateDraft((prev) => ({ ...prev, backgroundId: id })),
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--club-ink)] mb-2">
                    Skin Tone
                  </h3>
                  {renderWardrobeGrid(
                    SKIN_TONES,
                    'skin',
                    (id) => draft.skinToneId === id,
                    (id) => updateDraft((prev) => ({ ...prev, skinToneId: id })),
                    'grid-cols-2',
                  )}
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--club-ink)] mb-2">
                    Eye Colour
                  </h3>
                  {renderWardrobeGrid(
                    EYE_COLORS,
                    'eye',
                    (id) => draft.eyeColorId === id,
                    (id) => updateDraft((prev) => ({ ...prev, eyeColorId: id })),
                    'grid-cols-2',
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Bottom quick save strip for mobile convenience */}
          <div className="pt-5 border-t border-[var(--club-border)] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[var(--club-ink-muted)]">
              Changes preview live. Save to keep them across refresh.
            </span>
            <button
              type="button"
              onClick={handleSave}
              className="club-button-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
            >
              <Save size={15} />
              <span>Save Outfit</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
