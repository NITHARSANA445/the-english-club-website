import { useRef, useState } from 'react';
import { CheckCircle2, Mic, MicOff, Volume2 } from 'lucide-react';
import { SPEAKING_PROMPTS } from '../../data/speaking';
import {
  compareWithSampleSentence,
  createSpeechRecognizer,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakEnglishText,
} from '../../services/speech';
import type { CompletedActivity, PracticeDifficulty, SpeakingPrompt } from '../../types';

interface SpeakingPracticeProps {
  soundEnabled: boolean;
  completedActivities: CompletedActivity[];
  onComplete: (entry: {
    activityKey: string;
    skill: 'speaking';
    title: string;
    score: number;
    xpReward: number;
    minutesSpent: number;
    perfect: boolean;
  }) => void;
}

const FILTERS: Array<'All' | PracticeDifficulty> = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export function SpeakingPractice({
  soundEnabled,
  completedActivities,
  onComplete,
}: SpeakingPracticeProps) {
  const [filter, setFilter] = useState<'All' | PracticeDifficulty>('All');
  const [activePrompt, setActivePrompt] = useState<SpeakingPrompt>(SPEAKING_PROMPTS[0]);
  const [spokenText, setSpokenText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [notice, setNotice] = useState('');
  const [result, setResult] = useState<{
    matchPercent: number;
    matchedWords: string[];
    missingWords: string[];
    feedback: string;
  } | null>(null);

  const recognizerRef = useRef<{ start: () => void; stop: () => void } | null>(null);
  const recognitionSupported = isSpeechRecognitionSupported();
  const ttsSupported = isSpeechSynthesisSupported();

  const filteredPrompts = SPEAKING_PROMPTS.filter(
    (item) => filter === 'All' || item.difficulty === filter,
  );

  const completedTitles = new Set(
    completedActivities.filter((a) => a.skill === 'speaking').map((a) => a.title),
  );

  const selectPrompt = (prompt: SpeakingPrompt) => {
    recognizerRef.current?.stop();
    setIsListening(false);
    setActivePrompt(prompt);
    setSpokenText('');
    setNotice('');
    setResult(null);
  };

  const handleHearSample = () => {
    if (!soundEnabled) {
      setNotice('Sound is muted in Settings. You can still read the sample sentence aloud.');
      return;
    }
    if (!ttsSupported) {
      setNotice('Text-to-speech is unavailable in this browser. Read the sample sentence at your own pace.');
      return;
    }
    setNotice('');
    speakEnglishText(activePrompt.sampleSentence, { rate: 0.9 });
  };

  const handleToggleMicrophone = () => {
    if (isListening) {
      recognizerRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (!recognitionSupported) {
      setNotice('Speech recognition is not supported in this browser. Please type your spoken sentence below instead.');
      return;
    }

    setNotice('');
    const recognizer = createSpeechRecognizer({
      onTranscript: (text) => {
        setSpokenText(text);
        setNotice('Transcript captured! Check the text below and click Compare & Save.');
      },
      onError: (msg) => {
        setNotice(msg);
        setIsListening(false);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });

    if (!recognizer) {
      setNotice('Could not start the microphone. Use the text-input option below instead.');
      return;
    }

    recognizerRef.current = recognizer;
    setIsListening(true);
    try {
      recognizer.start();
    } catch {
      setIsListening(false);
      setNotice('Microphone could not be started. You can type your response below instead.');
    }
  };

  const handleEvaluate = () => {
    const cleaned = spokenText.trim();
    if (!cleaned) {
      setNotice('Please speak using the microphone or type your practice sentence first.');
      return;
    }
    setNotice('');
    const comparison = compareWithSampleSentence(activePrompt.sampleSentence, cleaned);
    const feedback =
      comparison.matchPercent >= 80
        ? 'Lovely clarity! Your response includes nearly all key words from the sample sentence.'
        : comparison.matchPercent >= 45
        ? 'Nice speaking effort! You covered several key phrases—try reading it aloud once more at a calm pace.'
        : 'Great start! Original sentences are always welcome. You can also try repeating the sample sentence word by word.';

    setResult({
      ...comparison,
      feedback,
    });

    const earnedScore = Math.max(comparison.matchPercent, cleaned.split(/\s+/).length >= 5 ? 70 : 50);
    onComplete({
      activityKey: activePrompt.id,
      skill: 'speaking',
      title: activePrompt.title,
      score: earnedScore,
      xpReward: activePrompt.xpReward,
      minutesSpent: activePrompt.estimatedMinutes,
      perfect: comparison.matchPercent >= 90,
    });
  };

  return (
    <div className="space-y-6 club-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
            Speaking Room · Fluency & Repetition
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
            Speaking Practice
          </h1>
          <p className="text-sm text-[var(--club-ink-muted)] mt-1">
            Practise aloud with your browser microphone or type your spoken answer below.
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
          {filteredPrompts.map((item) => {
            const active = activePrompt.id === item.id;
            const done = completedTitles.has(item.title);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectPrompt(item)}
                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                  active
                    ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                    : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h2 className="font-semibold text-sm text-[var(--club-ink)]">{item.title}</h2>
                  {done && <CheckCircle2 size={16} className="text-[var(--club-sage)] shrink-0" />}
                </div>
                <div className="text-xs text-[var(--club-ink-muted)]">
                  {item.difficulty} · {item.category} · +{item.xpReward} XP
                </div>
              </button>
            );
          })}
        </aside>

        <section className="lg:col-span-8 club-card p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-[var(--club-border)]">
            <div className="text-xs text-[var(--club-ink-muted)] mb-1">
              {activePrompt.difficulty} · {activePrompt.category} · {activePrompt.xpReward} XP reward
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)] mb-2">
              {activePrompt.title}
            </h2>
            <p className="text-sm text-[var(--club-ink-muted)] leading-relaxed">{activePrompt.prompt}</p>
          </div>

          {/* Sample Sentence Repetition Box */}
          <div className="p-5 rounded-2xl bg-[var(--club-surface-lavender)] border border-[var(--club-border)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--club-ink)]">
                Sample sentence for repetition
              </span>
              <button
                type="button"
                onClick={handleHearSample}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--club-accent)] hover:underline whitespace-nowrap"
              >
                <Volume2 size={14} />
                <span>Hear sample</span>
              </button>
            </div>
            <p className="text-base text-[var(--club-ink)] font-medium leading-relaxed">
              “{activePrompt.sampleSentence}”
            </p>
            <div className="pt-2 border-t border-[var(--club-border)] text-xs text-[var(--club-ink-muted)]">
              Helpful starters: {activePrompt.helpfulPhrases.join(' · ')}
            </div>
          </div>

          {/* Microphone or Text Fallback */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggleMicrophone}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap ${
                  isListening ? 'club-button-secondary border-[var(--club-accent)] text-[var(--club-accent)]' : 'club-button-primary'
                }`}
              >
                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                <span>{isListening ? 'Stop Listening' : 'Start Microphone'}</span>
              </button>
              <span className="text-xs text-[var(--club-ink-muted)]">
                {recognitionSupported
                  ? 'Microphone permission is requested only when you click Start.'
                  : 'Voice capture unavailable in this browser — use text input below.'}
              </span>
            </div>

            {notice && (
              <p className="text-xs font-medium text-[var(--club-accent)]">{notice}</p>
            )}

            <label htmlFor="spoken-response" className="block text-xs font-semibold text-[var(--club-ink)] pt-2">
              Your spoken transcript or self-practice text
            </label>
            <textarea
              id="spoken-response"
              rows={3}
              value={spokenText}
              onChange={(e) => setSpokenText(e.target.value)}
              placeholder="Click Start Microphone to speak, or type the sentence you practised aloud..."
              className="w-full p-4 rounded-xl border border-[var(--club-border-strong)] bg-[var(--club-surface)] text-sm text-[var(--club-ink)] placeholder:text-[var(--club-ink-muted)]/60 focus:border-[var(--club-accent)] focus:ring-2 focus:ring-[var(--club-accent-soft)]"
            />

            <p className="text-[11px] text-[var(--club-ink-muted)] leading-relaxed">
              Honest note: Browser speech recognition only compares recognized words with the sample sentence. It is a friendly self-practice aid, not a professional pronunciation evaluation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--club-border)]">
            <button
              type="button"
              onClick={() => {
                setSpokenText(activePrompt.sampleSentence);
                setResult(null);
              }}
              className="text-xs font-semibold text-[var(--club-ink-muted)] hover:text-[var(--club-accent)]"
            >
              Fill sample text to test
            </button>
            <button
              type="button"
              onClick={handleEvaluate}
              className="club-button-primary px-6 py-2.5 text-sm whitespace-nowrap"
            >
              Compare & Save Practice
            </button>
          </div>

          {result && (
            <div className="p-5 rounded-2xl bg-[var(--club-sage-soft)] border border-[var(--club-border)] space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[var(--club-ink)]">
                  Practice Saved
                </h3>
                <span className="text-sm font-mono-num font-semibold text-[var(--club-sage)]">
                  {result.matchPercent}% word match with sample
                </span>
              </div>
              <p className="text-sm text-[var(--club-ink)]">{result.feedback}</p>
              {result.missingWords.length > 0 && (
                <p className="text-xs text-[var(--club-ink-muted)]">
                  Sample words you can try next time: {result.missingWords.slice(0, 8).join(', ')}
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
