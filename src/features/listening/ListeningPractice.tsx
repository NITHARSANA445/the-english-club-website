import { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Headphones, Play, RotateCcw, Square, Volume2, XCircle } from 'lucide-react';
import { LISTENING_LESSONS } from '../../data/listening';
import { isSpeechSynthesisSupported, speakEnglishText, stopSpeech } from '../../services/speech';
import type { CompletedActivity, ListeningLesson, PracticeDifficulty } from '../../types';

interface ListeningPracticeProps {
  soundEnabled: boolean;
  completedActivities: CompletedActivity[];
  onComplete: (entry: {
    activityKey: string;
    skill: 'listening';
    title: string;
    score: number;
    xpReward: number;
    minutesSpent: number;
    perfect: boolean;
  }) => void;
}

const FILTERS: Array<'All' | PracticeDifficulty> = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export function ListeningPractice({
  soundEnabled,
  completedActivities,
  onComplete,
}: ListeningPracticeProps) {
  const [filter, setFilter] = useState<'All' | PracticeDifficulty>('All');
  const [activeLesson, setActiveLesson] = useState<ListeningLesson>(LISTENING_LESSONS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(0.92);
  const [showTranscript, setShowTranscript] = useState(false);
  const [ttsNotice, setTtsNotice] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const ttsSupported = isSpeechSynthesisSupported();
  const filteredLessons = LISTENING_LESSONS.filter(
    (lesson) => filter === 'All' || lesson.difficulty === filter,
  );

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const selectLesson = (lesson: ListeningLesson) => {
    stopSpeech();
    setIsPlaying(false);
    setActiveLesson(lesson);
    setAnswers({});
    setSubmitted(false);
    setScore(null);
    setTtsNotice('');
    setShowTranscript(false);
  };

  const handlePlay = () => {
    if (!soundEnabled) {
      setTtsNotice('Sound is currently muted in Settings. You can read the passage below or re-enable sound.');
      setShowTranscript(true);
      return;
    }
    if (!ttsSupported) {
      setTtsNotice('Audio playback is not supported in this browser. Read the passage transcript below to complete the quiz.');
      setShowTranscript(true);
      return;
    }

    setTtsNotice('');
    setIsPlaying(true);
    const started = speakEnglishText(activeLesson.passage, {
      rate: playbackRate,
      onEnd: () => setIsPlaying(false),
      onError: () => {
        setIsPlaying(false);
        setTtsNotice('Browser speech synthesis could not start. Showing the passage text so you can keep practising.');
        setShowTranscript(true);
      },
    });

    if (!started) {
      setIsPlaying(false);
      setTtsNotice('Audio playback is unavailable right now. Please read the passage below.');
      setShowTranscript(true);
    }
  };

  const handleStop = () => {
    stopSpeech();
    setIsPlaying(false);
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < activeLesson.questions.length) return;
    let correctCount = 0;
    for (const q of activeLesson.questions) {
      if (answers[q.id] === q.correctIndex) correctCount++;
    }
    const calculatedScore = Math.round((correctCount / activeLesson.questions.length) * 100);
    setScore(calculatedScore);
    setSubmitted(true);
    onComplete({
      activityKey: activeLesson.id,
      skill: 'listening',
      title: activeLesson.title,
      score: calculatedScore,
      xpReward: activeLesson.xpReward,
      minutesSpent: activeLesson.estimatedMinutes,
      perfect: calculatedScore === 100,
    });
  };

  const completedTitles = new Set(
    completedActivities.filter((a) => a.skill === 'listening').map((a) => a.title),
  );

  return (
    <div className="space-y-6 club-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
            Listening Room · Audio Comprehension
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
            Listening Practice
          </h1>
          <p className="text-sm text-[var(--club-ink-muted)] mt-1">
            Play the short passage aloud, replay when helpful, and answer the questions below.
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
        {/* Lesson Selector */}
        <aside className="lg:col-span-4 space-y-2.5">
          {filteredLessons.map((lesson) => {
            const active = activeLesson.id === lesson.id;
            const done = completedTitles.has(lesson.title);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => selectLesson(lesson)}
                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                  active
                    ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                    : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h2 className="font-semibold text-sm text-[var(--club-ink)]">{lesson.title}</h2>
                  {done && <CheckCircle2 size={16} className="text-[var(--club-sage)] shrink-0" />}
                </div>
                <div className="text-xs text-[var(--club-ink-muted)]">
                  {lesson.difficulty} · {lesson.durationLabel} · +{lesson.xpReward} XP
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Lesson Stage */}
        <section className="lg:col-span-8 club-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--club-border)]">
            <div>
              <div className="text-xs text-[var(--club-ink-muted)] mb-1">
                {activeLesson.difficulty} · {activeLesson.topic} · {activeLesson.xpReward} XP reward
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)]">
                {activeLesson.title}
              </h2>
            </div>
            <div className="w-11 h-11 rounded-xl bg-[var(--club-surface-soft)] border border-[var(--club-border)] flex items-center justify-center text-[var(--club-accent)] shrink-0">
              <Headphones size={20} />
            </div>
          </div>

          {/* Audio Controls */}
          <div className="p-5 rounded-2xl bg-[var(--club-surface-soft)] border border-[var(--club-border)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {!isPlaying ? (
                  <button
                    type="button"
                    onClick={handlePlay}
                    className="club-button-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
                  >
                    <Play size={16} />
                    <span>Play Audio</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStop}
                    className="club-button-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
                  >
                    <Square size={15} />
                    <span>Stop</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handlePlay}
                  className="club-button-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap"
                >
                  <RotateCcw size={15} />
                  <span>Replay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTranscript((prev) => !prev)}
                  className="club-button-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap"
                >
                  {showTranscript ? <EyeOff size={15} /> : <Eye size={15} />}
                  <span>{showTranscript ? 'Hide Text' : 'Show Text'}</span>
                </button>
              </div>

              <label className="flex items-center gap-2 text-xs text-[var(--club-ink-muted)]">
                <Volume2 size={14} />
                <span>Speed</span>
                <select
                  value={playbackRate}
                  onChange={(e) => setPlaybackRate(Number(e.target.value))}
                  className="px-2.5 py-1.5 rounded-lg border border-[var(--club-border-strong)] bg-[var(--club-surface)] text-[var(--club-ink)] text-xs font-medium"
                >
                  <option value={0.78}>Slow</option>
                  <option value={0.92}>Normal</option>
                  <option value={1.08}>Brisk</option>
                </select>
              </label>
            </div>

            {!ttsSupported && (
              <p className="text-xs text-[var(--club-ink-muted)]">
                Note: Text-to-speech is not supported in this browser, so you can read the passage below directly.
              </p>
            )}

            {ttsNotice && (
              <p className="text-xs font-medium text-[var(--club-accent)]">{ttsNotice}</p>
            )}

            {(showTranscript || !ttsSupported) && (
              <div className="p-4 rounded-xl bg-[var(--club-surface)] border border-[var(--club-border)] text-sm text-[var(--club-ink)] leading-relaxed">
                “{activeLesson.passage}”
              </div>
            )}
          </div>

          {/* Comprehension Questions */}
          <div className="space-y-5">
            <h3 className="font-display text-lg font-semibold text-[var(--club-ink)]">
              Comprehension Questions
            </h3>

            {activeLesson.questions.map((question, qIndex) => {
              const selected = answers[question.id];
              const isCorrect = submitted && selected === question.correctIndex;
              return (
                <div
                  key={question.id}
                  className="p-5 rounded-2xl border border-[var(--club-border)] bg-[var(--club-surface)] space-y-3"
                >
                  <p className="text-sm font-semibold text-[var(--club-ink)]">
                    {qIndex + 1}. {question.question}
                  </p>
                  <div className="space-y-2">
                    {question.options.map((option, optIndex) => {
                      const picked = selected === optIndex;
                      const showRight = submitted && optIndex === question.correctIndex;
                      const showWrong = submitted && picked && optIndex !== question.correctIndex;

                      let optionClass =
                        'border-[var(--club-border)] bg-[var(--club-surface)] hover:border-[var(--club-accent)]';
                      if (showRight) {
                        optionClass = 'border-[var(--club-sage)] bg-[var(--club-sage-soft)] text-[var(--club-ink)]';
                      } else if (showWrong) {
                        optionClass = 'border-[#C2546C] bg-[#FDECEF] text-[var(--club-ink)]';
                      } else if (picked) {
                        optionClass = 'border-[var(--club-accent)] bg-[var(--club-accent-soft)] text-[var(--club-ink)]';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: optIndex }))}
                          className={`w-full px-4 py-3 rounded-xl border text-left text-sm flex items-center justify-between gap-3 transition-colors ${optionClass}`}
                        >
                          <span>{option}</span>
                          {showRight && <CheckCircle2 size={16} className="text-[var(--club-sage)] shrink-0" />}
                          {showWrong && <XCircle size={16} className="text-[#B83C57] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <p
                      className={`text-xs pt-1 ${
                        isCorrect ? 'text-[var(--club-sage)]' : 'text-[var(--club-ink-muted)]'
                      }`}
                    >
                      {isCorrect ? 'Correct! ' : 'Explanation: '}
                      {question.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit / Score Bar */}
          <div className="pt-4 border-t border-[var(--club-border)] flex flex-wrap items-center justify-between gap-4">
            {!submitted ? (
              <>
                <p className="text-xs text-[var(--club-ink-muted)]">
                  Answered {Object.keys(answers).length} of {activeLesson.questions.length} questions
                </p>
                <button
                  type="button"
                  disabled={Object.keys(answers).length < activeLesson.questions.length}
                  onClick={handleSubmit}
                  className="club-button-primary px-6 py-2.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Check Answers
                </button>
              </>
            ) : (
              <>
                <div className="space-y-0.5">
                  <div className="text-base font-display font-semibold text-[var(--club-ink)]">
                    Score: <span className="font-mono-num">{score}%</span>
                  </div>
                  <p className="text-xs text-[var(--club-ink-muted)]">
                    {score === 100
                      ? 'Wonderful listening! You answered every question correctly.'
                      : 'Nice practice! Review the explanations above and try replaying the passage.'}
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
                  Try Again
                </button>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
