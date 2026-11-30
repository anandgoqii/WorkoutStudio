import React from 'react';
import { WorkoutProvider, useWorkout } from './context/WorkoutContext';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { ToastContainer } from './components/common/Toast';
import { LandingPage } from './pages/LandingPage/LandingPage';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Plans } from './pages/Plans/Plans';
import { Stats } from './pages/Stats/Stats';
import { Arena } from './pages/Arena/Arena';
import { OnboardingModal } from './pages/Onboarding/OnboardingModal';
import { WorkoutPlayer } from './pages/WorkoutPlayer/WorkoutPlayer';
import { CompletionModal } from './pages/Completion/CompletionModal';
import { ProfileModal } from './pages/Profile/ProfileModal';
import { GetAppModal } from './components/common/GetAppModal';
import { LegalPage } from './pages/Legal/LegalPage';

const AppContent: React.FC = () => {
  const {
    currentView,
    isOnboardingOpen,
    setIsOnboardingOpen,
    isProfileOpen,
    setIsProfileOpen,
    activeSessionForPlayer,
  } = useWorkout();

  const isPublicLayout =
    currentView === 'landing' ||
    currentView === 'privacy' ||
    currentView === 'terms' ||
    currentView === 'safety';

  return (
    <div className="min-h-screen bg-white text-[#202124] flex flex-col font-sans">
      {/* Top Bar Header */}
      <Header />

      {/* Main View Router */}
      <div className={`flex-1 ${!isPublicLayout ? 'pt-20 sm:pt-24' : ''}`}>
        {currentView === 'landing' && <LandingPage />}
        {currentView === 'privacy' && <LegalPage page="privacy" />}
        {currentView === 'terms' && <LegalPage page="terms" />}
        {currentView === 'safety' && <LegalPage page="safety" />}
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'plans' && <Plans />}
        {currentView === 'stats' && <Stats />}
        {currentView === 'arena' && <Arena />}
      </div>

      {/* Responsive Bottom Navigation */}
      <BottomNav />

      {/* Fullscreen Interactive Workout Player */}
      {activeSessionForPlayer && <WorkoutPlayer />}

      {/* Program Completion & Reflection Modal */}
      <CompletionModal />

      {/* Multi-step AI Onboarding & Recommendation Wizard */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
      />

      {/* User Profile & Preferences Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      {/* App Store / Google Play Download Modal */}
      <GetAppModal />

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <WorkoutProvider>
      <AppContent />
    </WorkoutProvider>
  );
}
