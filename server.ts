import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

interface WritingFeedbackRequest {
  prompt?: string;
  text?: string;
  level?: string;
  mode?: string;
}

const feedbackSchema = {
  type: 'object',
  properties: {
    encouragement: {
      type: 'string',
      description: 'Warm, encouraging feedback in 1-2 short sentences.',
    },
    correctedText: {
      type: 'string',
      description: 'A gently improved version of the student writing preserving their meaning.',
    },
    grammarIssues: {
      type: 'array',
      description: 'Specific grammar, spelling, or punctuation issues found.',
      items: {
        type: 'object',
        properties: {
          original: { type: 'string' },
          suggestion: { type: 'string' },
          explanation: { type: 'string', description: 'Simple, friendly explanation.' },
        },
        required: ['original', 'suggestion', 'explanation'],
      },
    },
    vocabularySuggestions: {
      type: 'array',
      description: 'Up to 3 simple words or phrases that can be upgraded for richer expression.',
      items: {
        type: 'object',
        properties: {
          basic: { type: 'string' },
          better: { type: 'string' },
          example: { type: 'string' },
        },
        required: ['basic', 'better', 'example'],
      },
    },
    improvementTip: {
      type: 'string',
      description: 'One short, practical tip for the student to try next time.',
    },
    estimatedLevel: {
      type: 'string',
      description: 'Estimated CEFR-style club level: Beginner, Elementary, Intermediate, or Advanced.',
    },
  },
  required: [
    'encouragement',
    'correctedText',
    'grammarIssues',
    'vocabularySuggestions',
    'improvementTip',
    'estimatedLevel',
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    const ai = getGeminiClient();
    res.json({
      ok: true,
      aiConfigured: ai !== null,
    });
  });

  app.post('/api/writing/feedback', async (req, res) => {
    const body = req.body as WritingFeedbackRequest | undefined;
    const text = typeof body?.text === 'string' ? body.text.trim() : '';
    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : 'General English writing practice';
    const level = typeof body?.level === 'string' ? body.level.trim() : 'Beginner';
    const mode = typeof body?.mode === 'string' ? body.mode.trim() : 'paragraph';

    if (!text) {
      res.status(400).json({
        error: 'EMPTY_TEXT',
        message: 'Please write a sentence or short paragraph before asking for feedback.',
      });
      return;
    }

    if (text.length > 4000) {
      res.status(400).json({
        error: 'TEXT_TOO_LONG',
        message: 'Please keep your submission under 4,000 characters.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI_NOT_CONFIGURED',
        message: 'AI feedback is currently unavailable because no API key is configured on the server.',
      });
      return;
    }

    try {
      const systemInstruction = [
        'You are a kind, encouraging English teacher at a cozy virtual study club called THE ENGLISH CLUB.',
        `The student's self-selected level is ${level} and the exercise type is ${mode}.`,
        'Review the student text with patience and clarity.',
        'Use simple, easy-to-understand English in all explanations.',
        'If there are no grammar mistakes, return an empty grammarIssues array and praise what they did well.',
        'Always preserve the student voice in correctedText.',
      ].join(' ');

      const userInput = `Writing prompt: ${prompt}\n\nStudent submission:\n${text}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: userInput,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: feedbackSchema,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({
          error: 'EMPTY_MODEL_RESPONSE',
          message: 'The feedback service returned an empty response. Please try again.',
        });
        return;
      }

      const parsed = JSON.parse(rawOutput);
      res.json({
        source: 'gemini',
        feedback: parsed,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unexpected server error';
      console.error('Writing feedback error:', message);

      if (/429|RESOURCE_EXHAUSTED|quota/i.test(message)) {
        res.status(429).json({
          error: 'RATE_LIMITED',
          message: 'The AI feedback service is temporarily busy. Please try again in a moment.',
        });
        return;
      }

      if (/403|400|API_KEY|PERMISSION_DENIED/i.test(message)) {
        res.status(502).json({
          error: 'API_KEY_ERROR',
          message: 'The server could not authenticate with the Gemini service. Please check the API key configuration.',
        });
        return;
      }

      res.status(500).json({
        error: 'FEEDBACK_FAILED',
        message: 'Could not generate AI feedback right now. You can still use the built-in writing checklist below.',
      });
    }
  });

  if (!isProduction) {
    // HMR is disabled in this environment; serve a WebSocket-free /@vite/client
    // shim so Vite does not attempt unreachable WebSocket connections behind the proxy
    // while keeping CSS injection and React modules fully functional.
    app.get('/@vite/client', (_req, res) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  }
  style.textContent = content;
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function injectQuery(url, queryToInject) {
  if (!url || (url[0] !== '.' && url[0] !== '/')) return url;
  const pathname = url.replace(/[?#].*$/, '');
  const search = (url.match(/\\?[^#]*/) || [''])[0];
  const hash = (url.match(/#.*$/) || [''])[0];
  const sep = search ? '&' : '?';
  return pathname + search + sep + queryToInject + hash;
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export class ErrorOverlay extends HTMLElement {
  constructor() { super(); }
}
`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`THE ENGLISH CLUB server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
