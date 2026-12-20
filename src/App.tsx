import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Navigation } from './components/Navigation';
import { TinyStar } from './components/DecorativeMotifs';
import { AchievementsView } from './features/achievements/AchievementsView';
import { CharacterCustomizer } from './features/avatar/CharacterCustomizer';
import { ListeningPractice } from './features/listening/ListeningPractice';
import { ReadingPractice } from './features/reading/ReadingPractice';
import { SpeakingPractice } from './features/speaking/SpeakingPractice';
import { WritingPractice } from './features/writing/WritingPractice';
import { useClubState } from './hooks/useClubState';
import { ChallengesPage } from './pages/ChallengesPage';
import { DashboardPage } from './pages/DashboardPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { ProfileSetupPage } from './pages/ProfileSetupPage';
import { VirtualClassroomPage } from './pages/VirtualClassroomPage';
import { WelcomePage } from './pages/WelcomePage';
import type { AppRoute } from './types';

export default function App() {
  const {
    state,
    toast,
    dismissToast,
    showToast,
    updateProfile,
    updateCharacter,
    completeOnboarding,
    recordActivity,
    addWritingSubmission,
    toggleSavedVocabulary,
    incrementChallengeStep,
    claimChallengeReward,
    resetAllProgress,
  } = useClubState();

  const [route, setRoute] = useState<AppRoute>('welcome');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const handleStartLearning = () => {
    if (state.profile.setupCompleted) {
      setRoute('dashboard');
    } else {
      setRoute('setup');
    }
  };

  const renderToast = () => {
    if (!toast) return null;
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 max-w-sm bg-[var(--club-surface)] border border-[var(--club-accent)]/50 rounded-2xl shadow-lg p-4 flex items-start gap-3 club-enter"
      >
        <TinyStar className="shrink-0 mt-0.5" />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-[var(--club-ink)]">{toast.title}</div>
          <div className="text-xs text-[var(--club-ink-muted)] mt-0.5">{toast.detail}</div>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="text-[var(--club-ink-muted)] hover:text-[var(--club-ink)] shrink-0"
        >
          <X size={16} />
        </button>
      </div>
    );
  };

  if (route === 'welcome') {
    return (
      <>
        <WelcomePage
          hasCompletedSetup={state.profile.setupCompleted}
          onStartLearning={handleStartLearning}
          onExplore={(target) => setRoute(target)}
        />
        {renderToast()}
      </>
    );
  }

  if (route === 'setup') {
    return (
      <>
        <ProfileSetupPage
          profile={state.profile}
          character={state.character}
          onComplete={(profilePatch, characterPatch) => {
            completeOnboarding(profilePatch, characterPatch);
            setRoute('dashboard');
          }}
          onBack={() => setRoute(state.profile.setupCompleted ? 'dashboard' : 'welcome')}
        />
        {renderToast()}
      </>
    );
  }

  const renderWorkspace = () => {
    switch (route) {
      case 'dashboard':
        return <DashboardPage state={state} onNavigate={setRoute} />;
      case 'listening':
        return (
          <ListeningPractice
            soundEnabled={state.profile.soundEnabled}
            completedActivities={state.completedActivities}
            onComplete={recordActivity}
          />
        );
      case 'speaking':
        return (
          <SpeakingPractice
            soundEnabled={state.profile.soundEnabled}
            completedActivities={state.completedActivities}
            onComplete={recordActivity}
          />
        );
      case 'reading':
        return (
          <ReadingPractice
            completedActivities={state.completedActivities}
            savedVocabulary={state.savedVocabulary}
            onToggleVocabulary={toggleSavedVocabulary}
            onComplete={recordActivity}
          />
        );
      case 'writing':
        return (
          <WritingPractice
            studentLevel={state.profile.level}
            writingHistory={state.writingHistory}
            onSaveSubmission={addWritingSubmission}
          />
        );
      case 'challenges':
        return (
          <ChallengesPage
            state={state}
            onNavigate={setRoute}
            onIncrementStep={incrementChallengeStep}
            onClaimReward={claimChallengeReward}
          />
        );
      case 'classroom':
        return <VirtualClassroomPage state={state} onNavigate={setRoute} />;
      case 'avatar':
        return (
          <CharacterCustomizer
            character={state.character}
            onSave={updateCharacter}
            onSavedNotice={showToast}
          />
        );
      case 'achievements':
        return <AchievementsView state={state} />;
      case 'leaderboard':
        return <LeaderboardPage state={state} />;
      case 'settings':
        return (
          <ProfileSettingsPage
            state={state}
            onUpdateProfile={updateProfile}
            onNavigate={setRoute}
            onResetProgress={resetAllProgress}
            onSavedNotice={showToast}
          />
        );
      default:
        return <DashboardPage state={state} onNavigate={setRoute} />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--club-canvas)] text-[var(--club-ink)] flex flex-col lg:flex-row">
      <Navigation
        activeRoute={route}
        onNavigate={setRoute}
        profile={state.profile}
        character={state.character}
        xp={state.xp}
      />

      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-6 lg:py-8">
        <div className="max-w-6xl mx-auto">{renderWorkspace()}</div>
      </main>

      {renderToast()}
    </div>
  );
}
