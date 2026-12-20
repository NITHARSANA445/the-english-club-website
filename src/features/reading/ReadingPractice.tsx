import { useState } from 'react';
import { Bookmark, BookmarkCheck, CheckCircle2, XCircle } from 'lucide-react';
import { READING_PASSAGES } from '../../data/reading';
import type { CompletedActivity, PracticeDifficulty, ReadingPassage } from '../../types';

interface ReadingPracticeProps {
  completedActivities: CompletedActivity[];
  savedVocabulary: string[];
  onToggleVocabulary: (word: string) => void;
  onComplete: (entry: {
    activityKey: string;
    skill: 'reading';
    title: string;
    score: number;
    xpReward: number;
    minutesSpent: number;
    perfect: boolean;
  }) => void;
}

const FILTERS: Array<'All' | PracticeDifficulty> = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export function ReadingPractice({
  completedActivities,
  savedVocabulary,
  onToggleVocabulary,
  onComplete,
}: ReadingPracticeProps) {
  const [filter, setFilter] = useState<'All' | PracticeDifficulty>('All');
  const [activePassage, setActivePassage] = useState<ReadingPassage>(READING_PASSAGES[0]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const filteredPassages = READING_PASSAGES.filter(
    (p) => filter === 'All' || p.difficulty === filter,
  );
  const completedTitles = new Set(
    completedActivities.filter((a) => a.skill === 'reading').map((a) => a.title),
  );

  const selectPassage = (passage: ReadingPassage) => {
    setActivePassage(passage);
    setAnswers({});
    setSubmitted(false);
    setScore(null);
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < activePassage.questions.length) return;
    let correct = 0;
    for (const q of activePassage.questions) {
      if (answers[q.id] === q.correctIndex) correct++;
    }
    const calculated = Math.round((correct / activePassage.questions.length) * 100);
    setScore(calculated);
    setSubmitted(true);
    onComplete({
      activityKey: activePassage.id,
      skill: 'reading',
      title: activePassage.title,
      score: calculated,
      xpReward: activePassage.xpReward,
      minutesSpent: activePassage.estimatedMinutes,
      perfect: calculated === 100,
    });
  };

  const renderHighlightedText = (text: string, words: string[]) => {
    const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => {
      const isVocab = words.some((w) => w.toLowerCase() === part.toLowerCase());
      if (isVocab) {
        return (
          <mark
            key={`${part}-${i}`}
            className="bg-[var(--club-accent-soft)] text-[var(--club-ink)] font-semibold px-1 rounded"
          >
            {part}
          </mark>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="space-y-6 club-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
            Reading Room · Stories & Vocabulary
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
            Reading Practice
          </h1>
          <p className="text-sm text-[var(--club-ink-muted)] mt-1">
            Read cozy passages across daily life, education, technology, travel, and friendship.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--club-surface-soft)] border border-[var(--club-border)]">
          {FILTERS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setFilter(level)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                filter === level
                  ? 'bg-[var(--club-surface)] text-[var(--club-accent)] shadow-sm'
                  : 'text-[var(--club-ink-muted)] hover:text-[var(--club-ink)]'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="lg:col-span-4 space-y-2.5">
          {filteredPassages.map((passage) => {
            const active = activePassage.id === passage.id;
            const done = completedTitles.has(passage.title);
            return (
              <button
                key={passage.id}
                type="button"
                onClick={() => selectPassage(passage)}
                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                  active
                    ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                    : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h2 className="font-semibold text-sm text-[var(--club-ink)]">{passage.title}</h2>
                  {done && <CheckCircle2 size={16} className="text-[var(--club-sage)] shrink-0" />}
                </div>
                <div className="text-xs text-[var(--club-ink-muted)]">
                  {passage.category} · {passage.difficulty} · +{passage.xpReward} XP
                </div>
              </button>
            );
          })}

          <div className="p-4 rounded-2xl bg-[var(--club-surface-peach)] border border-[var(--club-border)] text-xs text-[var(--club-ink-muted)]">
            Saved words in your notebook:{' '}
            <strong className="font-mono-num text-[var(--club-ink)]">{savedVocabulary.length}</strong>
            {savedVocabulary.length > 0 && (
              <div className="mt-1.5 text-[var(--club-ink)]">{savedVocabulary.slice(-6).join(', ')}</div>
            )}
          </div>
        </aside>

        <section className="lg:col-span-8 club-card p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-[var(--club-border)]">
            <div className="text-xs text-[var(--club-ink-muted)] mb-1">
              {activePassage.category} · {activePassage.difficulty} · {activePassage.readTime} · {activePassage.xpReward} XP
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)]">
              {activePassage.title}
            </h2>
          </div>

          <article className="p-6 rounded-2xl bg-[var(--club-canvas)] border border-[var(--club-border)] text-[15px] sm:text-base leading-[1.8] text-[var(--club-ink)]">
            {renderHighlightedText(
              activePassage.passage,
              activePassage.vocabulary.map((v) => v.word),
            )}
          </article>

          {/* Vocabulary Highlights */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[var(--club-ink)] mb-3">
              Key Vocabulary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activePassage.vocabulary.map((vocab) => {
                const isSaved = savedVocabulary.includes(vocab.word);
                return (
                  <div
                    key={vocab.word}
                    className="p-4 rounded-2xl bg-[var(--club-surface-soft)] border border-[var(--club-border)] flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-sm text-[var(--club-ink)]">{vocab.word}</span>
                        <button
                          type="button"
                          onClick={() => onToggleVocabulary(vocab.word)}
                          aria-label={isSaved ? `Remove ${vocab.word} from saved words` : `Save ${vocab.word}`}
                          className="text-[var(--club-accent)] hover:opacity-80"
                        >
                          {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                        </button>
                      </div>
                      <p className="text-xs text-[var(--club-ink-muted)] mt-1">{vocab.meaning}</p>
                    </div>
                    <p className="text-[11px] italic text-[var(--club-ink)]/85 pt-2 border-t border-[var(--club-border)]">
                      “{vocab.example}”
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quiz */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[var(--club-ink)]">
              Comprehension Check
            </h3>
            {activePassage.questions.map((question, idx) => {
              const selected = answers[question.id];
              const isCorrect = submitted && selected === question.correctIndex;
              return (
                <div
                  key={question.id}
                  className="p-5 rounded-2xl border border-[var(--club-border)] bg-[var(--club-surface)] space-y-3"
                >
                  <p className="text-sm font-semibold text-[var(--club-ink)]">
                    {idx + 1}. {question.question}
                  </p>
                  <div className="space-y-2">
                    {question.options.map((option, optIndex) => {
                      const picked = selected === optIndex;
                      const showRight = submitted && optIndex === question.correctIndex;
                      const showWrong = submitted && picked && optIndex !== question.correctIndex;

                      let cls = 'border-[var(--club-border)] bg-[var(--club-surface)] hover:border-[var(--club-accent)]';
                      if (showRight) cls = 'border-[var(--club-sage)] bg-[var(--club-sage-soft)]';
                      else if (showWrong) cls = 'border-[#C2546C] bg-[#FDECEF]';
                      else if (picked) cls = 'border-[var(--club-accent)] bg-[var(--club-accent-soft)]';

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: optIndex }))}
                          className={`w-full px-4 py-3 rounded-xl border text-left text-sm flex items-center justify-between gap-2 transition-colors ${cls}`}
                        >
                          <span>{option}</span>
                          {showRight && <CheckCircle2 size={16} className="text-[var(--club-sage)] shrink-0" />}
                          {showWrong && <XCircle size={16} className="text-[#B83C57] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className={`text-xs ${isCorrect ? 'text-[var(--club-sage)]' : 'text-[var(--club-ink-muted)]'}`}>
                      {isCorrect ? 'Correct! ' : 'Explanation: '}
                      {question.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[var(--club-border)] flex flex-wrap items-center justify-between gap-4">
            {!submitted ? (
              <>
                <p className="text-xs text-[var(--club-ink-muted)]">
                  Answered {Object.keys(answers).length} of {activePassage.questions.length}
                </p>
                <button
                  type="button"
                  disabled={Object.keys(answers).length < activePassage.questions.length}
                  onClick={handleSubmit}
                  className="club-button-primary px-6 py-2.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Submit Quiz
                </button>
              </>
            ) : (
              <>
                <div>
                  <div className="font-display text-lg font-semibold text-[var(--club-ink)]">
                    Score: <span className="font-mono-num">{score}%</span>
                  </div>
                  <p className="text-xs text-[var(--club-ink-muted)]">
                    Save any highlighted vocabulary word above to keep it in your notebook.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                    setScore(null);
                  }}
                  className="club-button-secondary px-5 py-2.5 text-sm whitespace-nowrap"
                >
                  Read Again
                </button>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
