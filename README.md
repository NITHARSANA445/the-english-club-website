# THE ENGLISH CLUB

**Learn a little. Grow a lot. Speak confidently.**

A cozy, anime-inspired virtual English-learning school built with React, TypeScript, Tailwind CSS, Express, and optional server-side Gemini writing feedback.

## Implemented Features

- **Welcome Page**: Pastel anime-school hero illustration, introduction, four practice room cards, and avatar preview.
- **Student Profile Setup**: Display name (validated), preferred learning level, daily learning goal, and avatar selection (no sensitive personal info requested).
- **Main Dashboard**: Time-of-day greeting, live daily goal progress, XP & level bar, streak counter, 4 interactive activity cards, daily mission, recent badges, and a 7-day real-data study chart.
- **Listening Practice**: 5 lessons across Beginner, Intermediate, and Advanced levels with browser text-to-speech playback, replay, speed selector, transcript toggle, comprehension quizzes, explanations, and XP rewards.
- **Speaking Practice**: 5 daily prompts with sample audio playback, on-demand browser speech recognition (only requested when clicked), text-input fallback, honest self-practice comparison note, and saved XP rewards.
- **Reading Practice**: 5 stories across Daily life, Education, Technology, Travel, and Friendship with highlighted vocabulary words you can bookmark into your notebook and comprehension quizzes.
- **Writing Practice**: 6 prompts covering paragraph writing, sentence correction, grammar, and vocabulary. Calls `POST /api/writing/feedback` using `@google/genai` (`gemini-helium`) when `GEMINI_API_KEY` is configured on the server; transparently falls back to a built-in writing checklist when offline. Saves writing history locally.
- **Daily Challenges**: Date-tracked daily missions tied to completed practice rooms and saved vocabulary, with single-claim XP rewards.
- **Virtual Classroom**: Cozy illustrated clubroom with clickable study stations (Bookshelf, Chalkboard, Sunny Window, Writing Desk, Speaking Corner), student character badge, and rotating study board notes.
- **Character Customisation**: Live preview studio for selecting an anime-inspired avatar, character name, hair accent style, outfit theme (5 outfits), accessory charm, and portrait background.
- **XP, Levels & Achievements**: 5 club levels (`New Student` to `English Star`) and 7 unlockable badges awarded once when requirements are met.
- **Leaderboard (Demonstration Preview)**: Displays clearly labelled `(Sample)` demonstration profiles alongside your actual saved XP, plus a future-ready **Friends & Shared Classrooms (Coming Soon)** card.
- **Profile & Settings**: Edit display name, level, daily goal, audio playback toggle, 3 cozy theme presets (`Blush Cream`, `Lavender Study`, `Peach Morning`), and confirmed local progress reset.

## Local Storage vs. Cloud Sync

All student progress in this initial version is stored locally in the browser using `localStorage` (`src/services/storage.ts`). No accounts or cloud database are assumed. To upgrade to multi-user cloud sync later, replace `storage.ts` with Firebase Authentication and Firestore user-scoped rules.

## Features Requiring External Configuration

- **AI Writing Feedback**: Set `GEMINI_API_KEY` as a server-side secret / environment variable to enable live Gemini teacher feedback via `/api/writing/feedback`. Never commit keys to source control.
- **Cloud Accounts, Live Leaderboard & Invitations**: Connect Firebase Authentication and Firestore in a future update to replace local demo storage and `(Sample)` leaderboard rows.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optionally copy `.env.example` to `.env` and add your server-side `GEMINI_API_KEY`.
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Publishing

Set `GEMINI_API_KEY` in your hosting platform's server environment variables if you want live AI writing feedback, run `npm run build`, and start the app with `npm start` (port `3000` by default).
