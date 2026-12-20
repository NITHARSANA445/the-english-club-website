import { useEffect, useState } from 'react';
import { CheckCircle2, History, Loader2, PenLine } from 'lucide-react';
import { WRITING_PROMPTS } from '../../data/writing';
import { checkAiAvailability, requestWritingFeedback } from '../../services/aiFeedback';
import type {
  LearningLevel,
  WritingFeedbackResult,
  WritingPrompt,
  WritingSubmission,
} from '../../types';

interface WritingPracticeProps {
  studentLevel: LearningLevel;
  writingHistory: WritingSubmission[];
  onSaveSubmission: (submission: WritingSubmission, xpReward: number, minutesSpent: number) => void;
}

export function WritingPractice({
  studentLevel,
  writingHistory,
  onSaveSubmission,
}: WritingPracticeProps) {
  const [activePrompt, setActivePrompt] = useState<WritingPrompt>(WRITING_PROMPTS[0]);
  const [draft, setDraft] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [aiAvailable, setAiAvailable] = useState<boolean | null>(null);
  const [formError, setFormError] = useState('');
  const [feedbackNotice, setFeedbackNotice] = useState('');
  const [activeResult, setActiveResult] = useState<{
    source: 'gemini' | 'local-checklist';
    feedback: WritingFeedbackResult;
  } | null>(null);

  useEffect(() => {
    let mounted = true;
    checkAiAvailability().then((available) => {
      if (mounted) setAiAvailable(available);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  const selectPrompt = (prompt: WritingPrompt) => {
    setActivePrompt(prompt);
    setDraft('');
    setFormError('');
    setFeedbackNotice('');
    setActiveResult(null);
  };

  const handleSubmit = async () => {
    const cleaned = draft.trim();
    if (cleaned.length < 10) {
      setFormError('Please write at least one short sentence (10+ characters) before submitting.');
      return;
    }

    setFormError('');
    setFeedbackNotice('');
    setSubmitting(true);

    const response = await requestWritingFeedback({
      prompt: activePrompt.sampleSentence
        ? `${activePrompt.prompt} Original sentence: "${activePrompt.sampleSentence}"`
        : activePrompt.prompt,
      text: cleaned,
      level: studentLevel,
      mode: activePrompt.mode,
    });

    setActiveResult({
      source: response.source,
      feedback: response.feedback,
    });
    if (response.notice) {
      setFeedbackNotice(response.notice);
    }

    const submission: WritingSubmission = {
      id: `sub-${Date.now()}`,
      promptId: activePrompt.id,
      promptTitle: activePrompt.title,
      text: cleaned,
      wordCount,
      createdAt: new Date().toISOString(),
      source: response.source,
      feedback: response.feedback,
    };

    onSaveSubmission(submission, activePrompt.xpReward, activePrompt.estimatedMinutes);
    setSubmitting(false);
  };

  const submittedPromptIds = new Set(writingHistory.map((w) => w.promptId));

  return (
    <div className="space-y-6 club-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--club-ink-muted)] mb-1">
            Writing Desk · {aiAvailable === true ? 'Server-side AI feedback enabled' : aiAvailable === false ? 'Built-in writing checklist mode' : 'Checking feedback service'}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--club-ink)]">
            Writing Practice
          </h1>
          <p className="text-sm text-[var(--club-ink-muted)] mt-1">
            Practise paragraphs, sentence correction, grammar, and vocabulary with saved history.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Prompt List */}
        <aside className="lg:col-span-4 space-y-2.5">
          {WRITING_PROMPTS.map((prompt) => {
            const active = activePrompt.id === prompt.id;
            const done = submittedPromptIds.has(prompt.id);
            return (
              <button
                key={prompt.id}
                type="button"
                onClick={() => selectPrompt(prompt)}
                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                  active
                    ? 'bg-[var(--club-surface-soft)] border-[var(--club-accent)]'
                    : 'bg-[var(--club-surface)] border-[var(--club-border)] hover:border-[var(--club-border-strong)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h2 className="font-semibold text-sm text-[var(--club-ink)]">{prompt.title}</h2>
                  {done && <CheckCircle2 size={16} className="text-[var(--club-sage)] shrink-0" />}
                </div>
                <div className="text-xs text-[var(--club-ink-muted)] capitalize">
                  {prompt.difficulty} · {prompt.mode} · +{prompt.xpReward} XP
                </div>
              </button>
            );
          })}
        </aside>

        {/* Writing Studio */}
        <section className="lg:col-span-8 space-y-5">
          <div className="club-card p-6 sm:p-8 space-y-5">
            <div className="pb-4 border-b border-[var(--club-border)] flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-[var(--club-ink-muted)] capitalize mb-1">
                  {activePrompt.difficulty} · {activePrompt.mode} practice · {activePrompt.xpReward} XP reward
                </div>
                <h2 className="font-display text-2xl font-semibold text-[var(--club-ink)] mb-2">
                  {activePrompt.title}
                </h2>
                <p className="text-sm text-[var(--club-ink-muted)] leading-relaxed">{activePrompt.prompt}</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[var(--club-sage-soft)] border border-[var(--club-border)] flex items-center justify-center text-[var(--club-sage)] shrink-0">
                <PenLine size={20} />
              </div>
            </div>

            {activePrompt.sampleSentence && (
              <div className="p-4 rounded-2xl bg-[var(--club-surface-peach)] border border-[var(--club-border)]">
                <div className="text-xs font-semibold text-[var(--club-ink)] mb-1">Sentence to fix</div>
                <p className="text-sm italic text-[var(--club-ink)]">“{activePrompt.sampleSentence}”</p>
              </div>
            )}

            <div className="text-xs text-[var(--club-ink-muted)]">
              <strong className="text-[var(--club-ink)]">Tip:</strong> {activePrompt.guidance}
              {' · '}Starter words: {activePrompt.starterWords.join(', ')}
            </div>

            <div>
              <label htmlFor="writing-draft" className="sr-only">
                Your English writing response
              </label>
              <textarea
                id="writing-draft"
                rows={6}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (formError) setFormError('');
                }}
                maxLength={4000}
                placeholder="Write your sentences here. Take your time — every small mistake helps you grow."
                className="w-full p-4 rounded-2xl border border-[var(--club-border-strong)] bg-[var(--club-canvas)] text-sm sm:text-[15px] leading-relaxed text-[var(--club-ink)] placeholder:text-[var(--club-ink-muted)]/60 focus:border-[var(--club-accent)] focus:ring-2 focus:ring-[var(--club-accent-soft)]"
              />
              {formError && (
                <p role="alert" className="mt-2 text-xs font-medium text-[#A6334F]">
                  {formError}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs font-mono-num text-[var(--club-ink-muted)]">
                {wordCount} {wordCount === 1 ? 'word' : 'words'} · {draft.length}/4000 characters
              </span>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="club-button-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm disabled:opacity-60 whitespace-nowrap"
              >
                {submitting && <Loader2 size={15} className="animate-spin" />}
                <span>{submitting ? 'Reviewing...' : 'Submit for Feedback'}</span>
              </button>
            </div>
          </div>

          {/* Feedback Display */}
          {activeResult && (
            <div className="club-card p-6 sm:p-8 space-y-5 club-enter">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--club-border)]">
                <h3 className="font-display text-xl font-semibold text-[var(--club-ink)]">
                  Writing Feedback
                </h3>
                <span className="text-xs font-medium text-[var(--club-ink-muted)]">
                  {activeResult.source === 'gemini'
                    ? 'Source: Gemini AI Teacher · Level ' + activeResult.feedback.estimatedLevel
                    : 'Source: Built-in Writing Checklist (AI offline)'}
                </span>
              </div>

              {feedbackNotice && (
                <p className="text-xs text-[var(--club-ink-muted)] bg-[var(--club-surface-peach)] border border-[var(--club-border)] rounded-xl p-3">
                  {feedbackNotice}
                </p>
              )}

              <p className="text-sm text-[var(--club-ink)] leading-relaxed">
                {activeResult.feedback.encouragement}
              </p>

              <div className="p-4 rounded-2xl bg-[var(--club-sage-soft)] border border-[var(--club-border)]">
                <div className="text-xs font-semibold text-[var(--club-sage)] mb-1">
                  Suggested polished version
                </div>
                <p className="text-sm text-[var(--club-ink)] leading-relaxed">
                  {activeResult.feedback.correctedText}
                </p>
              </div>

              {activeResult.feedback.grammarIssues.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-[var(--club-ink)]">Grammar & Punctuation Notes</h4>
                  {activeResult.feedback.grammarIssues.map((issue, idx) => (
                    <div
                      key={`${issue.original}-${idx}`}
                      className="p-3.5 rounded-xl bg-[var(--club-surface-soft)] border border-[var(--club-border)] text-xs space-y-1"
                    >
                      <div className="text-[var(--club-ink)]">
                        <span className="line-through opacity-70">{issue.original}</span> →{' '}
                        <strong className="text-[var(--club-sage)]">{issue.suggestion}</strong>
                      </div>
                      <p className="text-[var(--club-ink-muted)]">{issue.explanation}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeResult.feedback.vocabularySuggestions.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-[var(--club-ink)]">Vocabulary Upgrades</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeResult.feedback.vocabularySuggestions.map((vocab, idx) => (
                      <div
                        key={`${vocab.basic}-${idx}`}
                        className="p-3.5 rounded-xl bg-[var(--club-surface-lavender)] border border-[var(--club-border)] text-xs space-y-1"
                      >
                        <div className="text-[var(--club-ink)]">
                          Try <strong className="text-[var(--club-accent)]">{vocab.better}</strong> instead of “{vocab.basic}”
                        </div>
                        <p className="text-[var(--club-ink-muted)] italic">“{vocab.example}”</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="text-xs text-[var(--club-ink-muted)] pt-3 border-t border-[var(--club-border)]">
                <strong className="text-[var(--club-ink)]">Next step tip:</strong>{' '}
                {activeResult.feedback.improvementTip}
              </p>
            </div>
          )}

          {/* Saved Writing History */}
          <div className="club-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <History size={18} className="text-[var(--club-accent)]" />
              <h3 className="font-display text-lg font-semibold text-[var(--club-ink)]">
                Saved Writing History
              </h3>
            </div>

            {writingHistory.length === 0 ? (
              <p className="text-sm text-[var(--club-ink-muted)]">
                Your submitted paragraphs and sentence corrections will appear here so you can review your growth over time.
              </p>
            ) : (
              <ul className="space-y-3">
                {writingHistory.slice(0, 5).map((entry) => (
                  <li
                    key={entry.id}
                    className="p-4 rounded-2xl bg-[var(--club-canvas)] border border-[var(--club-border)] space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--club-ink-muted)]">
                      <span className="font-semibold text-[var(--club-ink)]">{entry.promptTitle}</span>
                      <span>
                        {new Date(entry.createdAt).toLocaleDateString()} · {entry.wordCount} words ·{' '}
                        {entry.source === 'gemini' ? 'AI feedback' : 'Checklist'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--club-ink-muted)] line-clamp-2">{entry.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
