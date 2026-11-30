import React from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { LayoutDashboard, CalendarDays, Sparkles, BarChart3, Trophy } from 'lucide-react';
import { AppView } from '../../types';

export const BottomNav: React.FC = () => {
  const { currentView, setCurrentView, setIsOnboardingOpen } = useWorkout();

  // Hide mobile dashboard bar on public marketing and legal pages
  if (
    currentView === 'landing' ||
    currentView === 'privacy' ||
    currentView === 'terms' ||
    currentView === 'safety'
  ) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E7E8E9] shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-2">
        {/* 1. DASH */}
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors cursor-pointer ${
            currentView === 'dashboard' ? 'text-[#43B52B]' : 'text-[#858585] hover:text-[#202124]'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-semibold tracking-tight mt-1">DASH</span>
        </button>

        {/* 2. PLANS */}
        <button
          onClick={() => setCurrentView('plans')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors cursor-pointer ${
            currentView === 'plans' ? 'text-[#43B52B]' : 'text-[#858585] hover:text-[#202124]'
          }`}
        >
          <CalendarDays className="w-5 h-5" />
          <span className="text-[10px] font-semibold tracking-tight mt-1">PLANS</span>
        </button>

        {/* 3. CREATE (Visually prominent center button) */}
        <div className="flex items-center justify-center -mt-5">
          <button
            onClick={() => setIsOnboardingOpen(true)}
            className="flex flex-col items-center justify-center w-12 h-12 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-white shadow-lg shadow-[#43B52B]/30 active:scale-95 transition-all cursor-pointer"
            aria-label="Create AI Workout"
          >
            <Sparkles className="w-5 h-5" />
          </button>
        </div>

        {/* 4. STATS */}
        <button
          onClick={() => setCurrentView('stats')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors cursor-pointer ${
            currentView === 'stats' ? 'text-[#43B52B]' : 'text-[#858585] hover:text-[#202124]'
          }`}
        >
          <BarChart3 className="w-5 h-5" />
          <span className="text-[10px] font-semibold tracking-tight mt-1">STATS</span>
        </button>

        {/* 5. ARENA */}
        <button
          onClick={() => setCurrentView('arena')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors cursor-pointer ${
            currentView === 'arena' ? 'text-[#43B52B]' : 'text-[#858585] hover:text-[#202124]'
          }`}
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px] font-semibold tracking-tight mt-1">ARENA</span>
        </button>
      </div>
    </nav>
  );
};
