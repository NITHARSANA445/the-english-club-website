import { useState } from 'react';
import { ArrowRight, BookOpen, Headphones, Mic, PenLine, Sparkles } from 'lucide-react';
import { BASE_AVATARS, DEFAULT_CHARACTER, HERO_CLASSROOM_IMAGE, normalizeCharacterSettings } from '../data/avatars';
import type { AppRoute } from '../types';
import { AvatarDisplay } from '../components/AvatarDisplay';
import { ClubLogo } from '../components/ClubLogo';
import { CozyCloud, SakuraPetal, TinyStar } from '../components/DecorativeMotifs';

interface WelcomePageProps {
  hasCompletedSetup: boolean;
  onStartLearning: () => void;
  onExplore: (route: AppRoute) => void;
}

const FEATURE_CARDS: Array<{
  route: AppRoute;
  title: string;
  description: string;
  meta: string;
  icon: typeof Headphones;
  tint: string;
}> = [
  {
    route: 'listening',
    title: 'Listening',
    description: 'Listen to short stories read aloud, replay at your pace, and check your comprehension.',
    meta: '3 levels · Audio & quiz',
    icon: Headphones,
    tint: 'var(--club-surface-soft)',
  },
  {
    route: 'speaking',
    title: 'Speaking',
    description: 'Practise everyday conversations with microphone comparison or calm text self-practice.',
    meta: 'Daily prompts · Repetition',
    icon: Mic,
    tint: 'var(--club-surface-lavender)',
  },
  {
    route: 'reading',
    title: 'Reading',
    description: 'Enjoy cozy passages across daily life, travel, and friendship with saved vocabulary words.',
    meta: '5 stories · Word notes',
    icon: BookOpen,
    tint: 'var(--club-surface-peach)',
  },
  {
    route: 'writing',
    title: 'Writing',
    description: 'Draft short paragraphs and sentence corrections with clear feedback and saved history.',
    meta: 'Guided prompts · History',
    icon: PenLine,
    tint: 'var(--club-sage-soft)',
  },
];

export function WelcomePage({
  hasCompletedSetup,
  onStartLearning,
  onExplore,
}: WelcomePageProps) {
  const [heroError, setHeroError] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--club-canvas)] text-[var(--club-ink)] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[var(--club-canvas)]/92 backdrop-blur-sm border-b border-[var(--club-border)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 rounded-lg"
          >
            <ClubLogo />
          </a>

          <nav aria-label="Welcome navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--club-ink-muted)]">
            <a href="#practice" className="hover:text-[var(--club-accent)] transition-colors whitespace-nowrap shrink-0">
              Practice
            </a>
            <button
              type="button"
              onClick={() => onExplore('classroom')}
              className="hover:text-[var(--club-accent)] transition-colors whitespace-nowrap shrink-0"
            >
              Classroom
            </button>
            <button
              type="button"
              onClick={() => onExplore('avatar')}
              className="hover:text-[var(--club-accent)] transition-colors whitespace-nowrap shrink-0"
            >
              Characters
            </button>
            <button
              type="button"
              onClick={() => onExplore('leaderboard')}
              className="hover:text-[var(--club-accent)] transition-colors whitespace-nowrap shrink-0"
            >
              Leaderboard
            </button>
          </nav>

          <button
            type="button"
            onClick={onStartLearning}
            className="club-button-primary px-4 py-2 text-sm whitespace-nowrap shrink-0"
          >
            {hasCompletedSetup ? 'Open Dashboard' : 'Start Learning'}
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split */}
        <section className="relative paper-dots border-b border-[var(--club-border)] overflow-hidden">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center club-enter">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--club-accent)] mb-4">
                  <SakuraPetal className="shrink-0" />
                  <span>Learn a little. Grow a lot. Speak confidently.</span>
                </div>

                <h1 className="font-display font-semibold tracking-tight text-[var(--club-ink)] text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.1] mb-5">
                  WELCOME TO THE ENGLISH CLUB
                </h1>

                <p className="text-base sm:text-lg text-[var(--club-ink-muted)] leading-relaxed max-w-xl mb-8">
                  Your little corner of the internet to practise English, build confidence, and grow every day. Step inside our sunlit study room for short daily lessons, gentle feedback, and your own customizable student character.
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <button
                    type="button"
                    onClick={onStartLearning}
                    className="club-button-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base whitespace-nowrap"
                  >
                    <span>Start Learning</span>
                    <ArrowRight size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onExplore('classroom')}
                    className="club-button-secondary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base whitespace-nowrap"
                  >
                    <span>Explore the Club</span>
                  </button>
                </div>

                {/* Anime student avatars preview row */}
                <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-[var(--club-border)]">
                  <div className="flex -space-x-2.5 shrink-0">
                    {BASE_AVATARS.map((av) => (
                      <img
                        key={av.id}
                        src={av.imageUrl}
                        alt={av.name}
                        referrerPolicy="no-referrer"
                        className={`w-10 h-10 rounded-full border-2 border-[var(--club-canvas)] ${av.cropClass}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[var(--club-ink-muted)]">
                    4 illustrated student avatars · Saved locally with zero sign-up wall
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 flex items-stretch club-enter">
                <div className="relative w-full rounded-[1.75rem] overflow-hidden border border-[var(--club-border)] bg-[var(--club-surface-soft)] shadow-[var(--club-shadow)] min-h-[260px] lg:min-h-[420px]">
                  {!heroError ? (
                    <img
                      src={HERO_CLASSROOM_IMAGE}
                      alt="Sunlit pastel anime-inspired classroom with wooden desks, pink curtains, and cherry blossoms outside the window"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#FCEBF0] via-[#FFF6EE] to-[#EFEAF9]">
                      <Sparkles size={32} className="text-[var(--club-accent)] mb-3" />
                      <p className="font-display text-xl text-[var(--club-ink)]">Cozy Study Room</p>
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[var(--club-surface)]/95 backdrop-blur-sm border border-[var(--club-border)] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm">
                    <TinyStar className="shrink-0" />
                    <div className="text-xs sm:text-sm leading-snug">
                      <div className="font-semibold text-[var(--club-ink)]">Club Room 2B · Open Daily</div>
                      <div className="text-[var(--club-ink-muted)]">Listening · Speaking · Reading · Writing</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Feature Cards */}
        <section id="practice" className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--club-ink-muted)] mb-2">
                <CozyCloud className="w-7 h-4" />
                <span>Four Daily Practice Rooms</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
                Practise every skill at a gentle pace
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onExplore('dashboard')}
              className="text-sm font-semibold text-[var(--club-accent)] hover:underline whitespace-nowrap"
            >
              Visit your study dashboard →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => onExplore(card.route)}
                  className="club-card p-6 text-left flex flex-col h-full hover:border-[var(--club-accent)] hover:-translate-y-0.5 transition-all"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 text-[var(--club-ink)] border border-[var(--club-border)]"
                    style={{ backgroundColor: card.tint }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[var(--club-ink)] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--club-ink-muted)] leading-relaxed flex-1 mb-4">
                    {card.description}
                  </p>
                  <div className="text-xs font-medium text-[var(--club-accent)] pt-3 border-t border-[var(--club-border)]">
                    {card.meta}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Character & Classroom Preview Strip */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
          <div className="club-card-soft p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-2">
                Character Studio · Virtual Classroom · XP & Badges
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)] mb-3">
                Make your study desk feel like yours
              </h2>
              <p className="text-sm sm:text-base text-[var(--club-ink-muted)] leading-relaxed max-w-xl mb-6">
                Choose your anime-inspired student avatar, pick cozy outfits and pastel backdrops, unlock achievement badges as you practise, and check your daily mission board every time you return.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onExplore('avatar')}
                  className="club-button-primary px-5 py-2.5 text-sm whitespace-nowrap"
                >
                  Customise Character
                </button>
                <button
                  type="button"
                  onClick={() => onExplore('challenges')}
                  className="club-button-secondary px-5 py-2.5 text-sm whitespace-nowrap"
                >
                  View Daily Challenges
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {BASE_AVATARS.map((av) => {
                const presetChar = normalizeCharacterSettings({
                  ...DEFAULT_CHARACTER,
                  baseAvatarId: av.id,
                  characterName: av.name,
                  ...av.preset,
                });
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => onExplore('avatar')}
                    className="group bg-[var(--club-surface)] border-[1.5px] border-[var(--club-border)] rounded-2xl p-3 text-center hover:border-[var(--club-accent)] transition-all hover:-translate-y-0.5 flex flex-col items-center"
                  >
                    <AvatarDisplay
                      character={presetChar}
                      size="full"
                      variant="full"
                      className="w-full max-w-[125px] mb-2 rounded-2xl"
                    />
                    <div className="text-sm font-semibold text-[var(--club-ink)]">{av.name}</div>
                    <div className="text-[11px] text-[var(--club-ink-muted)] truncate max-w-full">{av.tagline}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--club-border)] bg-[var(--club-surface)] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--club-ink-muted)]">
          <div className="flex items-center gap-2">
            <ClubLogo compact />
            <span aria-hidden="true">·</span>
            <span>Learn a little. Grow a lot. Speak confidently.</span>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onExplore('dashboard')} className="hover:text-[var(--club-accent)]">
              Dashboard
            </button>
            <button type="button" onClick={() => onExplore('settings')} className="hover:text-[var(--club-accent)]">
              Settings
            </button>
            <button type="button" onClick={() => onExplore('leaderboard')} className="hover:text-[var(--club-accent)]">
              Leaderboard
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
