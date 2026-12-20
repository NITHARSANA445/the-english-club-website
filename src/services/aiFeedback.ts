import type { LearningLevel, WritingFeedbackResult } from '../types';

export interface WritingFeedbackResponse {
  source: 'gemini' | 'local-checklist';
  feedback: WritingFeedbackResult;
  notice?: string;
}

export async function checkAiAvailability(): Promise<boolean> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return false;
    const data = (await res.json()) as { aiConfigured?: boolean };
    return Boolean(data.aiConfigured);
  } catch {
    return false;
  }
}

/**
 * Calls the server-side Gemini endpoint.
 * Never fabricates AI feedback: if unavailable, clearly labels the result as
 * a local built-in writing checklist so the student knows the real status.
 */
export async function requestWritingFeedback(params: {
  prompt: string;
  text: string;
  level: LearningLevel;
  mode: string;
}): Promise<WritingFeedbackResponse> {
  try {
    const response = await fetch('/api/writing/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    const data = (await response.json()) as {
      source?: string;
      feedback?: WritingFeedbackResult;
      error?: string;
      message?: string;
    };

    if (response.ok && data.feedback) {
      return {
        source: 'gemini',
        feedback: data.feedback,
      };
    }

    const reason =
      data.message ??
      'AI writing feedback is unavailable right now. Showing basic writing guidance instead.';

    return {
      source: 'local-checklist',
      feedback: buildLocalWritingChecklist(params.text, params.level),
      notice: reason,
    };
  } catch {
    return {
      source: 'local-checklist',
      feedback: buildLocalWritingChecklist(params.text, params.level),
      notice: 'Could not reach the feedback server. Showing basic local writing guidance instead.',
    };
  }
}

function buildLocalWritingChecklist(text: string, level: LearningLevel): WritingFeedbackResult {
  const trimmed = text.trim();
  const grammarIssues: WritingFeedbackResult['grammarIssues'] = [];

  if (trimmed && /^[a-z]/.test(trimmed)) {
    grammarIssues.push({
      original: trimmed.slice(0, Math.min(20, trimmed.length)),
      suggestion: trimmed.charAt(0).toUpperCase() + trimmed.slice(1, Math.min(20, trimmed.length)),
      explanation: 'Remember to begin your first sentence with a capital letter.',
    });
  }

  if (trimmed && !/[.!?]$/.test(trimmed)) {
    grammarIssues.push({
      original: trimmed.slice(Math.max(0, trimmed.length - 18)),
      suggestion: `${trimmed.slice(Math.max(0, trimmed.length - 18))}.`,
      explanation: 'End your final sentence with a period, question mark, or exclamation point.',
    });
  }

  if (/\bi\b/.test(trimmed)) {
    grammarIssues.push({
      original: 'i',
      suggestion: 'I',
      explanation: 'Always capitalize the pronoun "I" in English.',
    });
  }

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  const correctedBase = trimmed
    .replace(/\bi\b/g, 'I')
    .replace(/^([a-z])/, (m) => m.toUpperCase());
  const correctedText = correctedBase && !/[.!?]$/.test(correctedBase) ? `${correctedBase}.` : correctedBase;

  const vocabTips: WritingFeedbackResult['vocabularySuggestions'] = [];
  if (/\bgood\b/i.test(trimmed)) {
    vocabTips.push({
      basic: 'good',
      better: 'helpful / enjoyable',
      example: 'My study group is very helpful.',
    });
  }
  if (/\bnice\b/i.test(trimmed)) {
    vocabTips.push({
      basic: 'nice',
      better: 'cozy / pleasant',
      example: 'We found a cozy table by the window.',
    });
  }
  if (/\bvery\b/i.test(trimmed)) {
    vocabTips.push({
      basic: 'very happy',
      better: 'delighted / excited',
      example: 'I felt delighted after finishing my essay.',
    });
  }

  return {
    encouragement: `Great effort writing ${wordCount} word${wordCount === 1 ? '' : 's'} today! This note uses basic built-in writing checks while live AI feedback is offline.`,
    correctedText,
    grammarIssues,
    vocabularySuggestions: vocabTips,
    improvementTip:
      wordCount < 15
        ? 'Try adding one extra detail using "because" or "for example" to lengthen your answer.'
        : 'Read your paragraph aloud once to check the rhythm and punctuation of each sentence.',
    estimatedLevel: level,
  };
}
