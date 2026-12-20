export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function speakEnglishText(
  text: string,
  options: { rate?: number; onEnd?: () => void; onError?: () => void } = {},
): boolean {
  if (!isSpeechSynthesisSupported()) {
    options.onError?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = options.rate ?? 0.92;
    utterance.pitch = 1.02;

    const voices = window.speechSynthesis.getVoices();
    const englishVoice =
      voices.find((v) => v.lang.startsWith('en-US') && /natural|samantha|aria|jenny|zira/i.test(v.name)) ??
      voices.find((v) => v.lang.startsWith('en-'));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options.onError?.();
    return false;
  }
}

export function stopSpeech(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function createSpeechRecognizer(handlers: {
  onTranscript: (text: string) => void;
  onError: (message: string) => void;
  onEnd: () => void;
}): { start: () => void; stop: () => void } | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const parts: string[] = [];
    for (let i = 0; i < event.results.length; i++) {
      const text = event.results[i]?.[0]?.transcript;
      if (text) parts.push(text);
    }
    handlers.onTranscript(parts.join(' ').trim());
  };

  recognition.onerror = (event) => {
    const code = event?.error ?? '';
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      handlers.onError('Microphone permission was denied. You can type your spoken response below instead.');
    } else if (code === 'no-speech') {
      handlers.onError('No speech was heard. Please try again closer to your microphone or type your response.');
    } else {
      handlers.onError('Speech recognition paused unexpectedly. You can continue using the text-input option.');
    }
  };

  recognition.onend = () => {
    handlers.onEnd();
  };

  return {
    start: () => recognition.start(),
    stop: () => recognition.stop(),
  };
}

/**
 * Simple word-overlap comparison for student self-practice.
 * Explicitly NOT a professional pronunciation assessment.
 */
export function compareWithSampleSentence(sample: string, spoken: string): {
  matchPercent: number;
  matchedWords: string[];
  missingWords: string[];
} {
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);

  const sampleWords = normalize(sample);
  const spokenSet = new Set(normalize(spoken));

  if (sampleWords.length === 0) {
    return { matchPercent: 0, matchedWords: [], missingWords: [] };
  }

  const matchedWords: string[] = [];
  const missingWords: string[] = [];

  for (const word of sampleWords) {
    if (spokenSet.has(word)) {
      matchedWords.push(word);
    } else {
      missingWords.push(word);
    }
  }

  const matchPercent = Math.round((matchedWords.length / sampleWords.length) * 100);
  return { matchPercent, matchedWords, missingWords };
}
