import React, { useState } from 'react';
import { WorkoutProgramCard } from './WorkoutProgramCard';
import { Menu, User, Home, Calendar, Plus, BarChart2, Users } from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';

interface AutoScrollingAppScreenProps {
  onSelectProgram: (id: string) => void;
  onOpenAssessment: () => void;
}

export const AutoScrollingAppScreen: React.FC<AutoScrollingAppScreenProps> = ({
  onSelectProgram,
  onOpenAssessment,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState<'dash' | 'plans' | 'create' | 'stats' | 'arena'>('dash');

  const programs = [
    {
      id: 'prog_sintu',
      title: 'SINTU MONDAL TEST PROGRAM',
      duration: '4 WEEKS',
      difficulty: 'INTERMEDIATE',
      image: '/src/assets/images/workout_full_body_1793792183786.jpg',
    },
    {
      id: 'prog_rebound',
      title: 'REBOUND & REBUILD: FULL BODY RECOVERY',
      duration: '4 WEEKS',
      difficulty: 'INTERMEDIATE',
      image: '/src/assets/images/workout_core_restore_1793792183444.jpg',
    },
    {
      id: 'prog_upper_strength',
      title: 'UPPER BODY STRENGTH',
      duration: '4 WEEKS',
      difficulty: 'INTERMEDIATE',
      image: '/src/assets/images/workout_upper_body_1793792183165.jpg',
    },
  ];

  return (
    <div
      className="w-full h-full bg-[#FAFAFA] flex flex-col justify-between overflow-hidden select-none relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. App Top Status & Header (Stationary inside phone) */}
      <div className="shrink-0 pt-2 px-3 pb-2 bg-white/95 backdrop-blur-md border-b border-[#E7E8E9] z-20">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="p-1 rounded-md text-[#191D1B] hover:bg-[#F5F6F7] cursor-pointer"
            aria-label="App Menu"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1">
            <span className="text-[11px] font-black tracking-tighter uppercase text-[#191D1B]">
              WORKOUT<span className="text-[#43B52B]">STUDIO</span>
            </span>
          </div>

          <div className="w-6 h-6 rounded-full bg-[#F5F6F7] border border-[#E7E8E9] flex items-center justify-center text-[#858585]">
            <User className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* 2. Scrolling App Content Area */}
      <div className="flex-1 overflow-hidden relative">
        <div
          className={`space-y-3 px-3 py-3 w-full transition-transform duration-700 ease-in-out ${
            isHovered ? 'animation-play-state-paused' : ''
          }`}
          style={{
            animation: 'phoneContentScroll 14s ease-in-out infinite alternate',
          }}
        >
          {/* Section Heading */}
          <div className="pt-0.5 pb-1">
            <div className="text-[8px] font-black text-[#43B52B] tracking-wider uppercase">
              AI GENERATION COMPLETE
            </div>
            <h3 className="text-[12px] font-black text-[#191D1B] uppercase tracking-tight leading-tight mt-0.5">
              PROGRAMS BUILT FOR YOU
            </h3>
          </div>

          {/* Stacked Cards */}
          {programs.map((prog) => (
            <WorkoutProgramCard
              key={prog.id}
              id={prog.id}
              title={prog.title}
              duration={prog.duration}
              difficulty={prog.difficulty}
              image={prog.image}
              onStart={onSelectProgram}
              onViewDetails={onSelectProgram}
              onChangeGoal={onOpenAssessment}
            />
          ))}

          {/* Extra padding at bottom to ensure last card scrolls fully into view */}
          <div className="h-10" />
        </div>
      </div>

      {/* 3. Fixed Bottom App Navigation inside phone */}
      <div className="shrink-0 h-11 bg-white border-t border-[#E7E8E9] px-2 flex items-center justify-between z-20 shadow-[0_-2px_8px_rgba(0,0,0,0.03)]">
        <button
          onClick={() => setActiveBottomTab('dash')}
          className={`flex flex-col items-center justify-center flex-1 py-1 cursor-pointer ${
            activeBottomTab === 'dash' ? 'text-[#43B52B]' : 'text-[#858585]'
          }`}
        >
          <Home className="w-3.5 h-3.5" />
          <span className="text-[7px] font-bold tracking-tight mt-0.5">DASH</span>
        </button>

        <button
          onClick={() => setActiveBottomTab('plans')}
          className={`flex flex-col items-center justify-center flex-1 py-1 cursor-pointer ${
            activeBottomTab === 'plans' ? 'text-[#43B52B]' : 'text-[#858585]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span className="text-[7px] font-bold tracking-tight mt-0.5">PLANS</span>
        </button>

        <div className="flex items-center justify-center -mt-2">
          <button
            onClick={onOpenAssessment}
            className="w-7 h-7 rounded-full bg-[#43B52B] text-white flex items-center justify-center shadow-md shadow-[#43B52B]/40 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            aria-label="Create new program"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        <button
          onClick={() => setActiveBottomTab('stats')}
          className={`flex flex-col items-center justify-center flex-1 py-1 cursor-pointer ${
            activeBottomTab === 'stats' ? 'text-[#43B52B]' : 'text-[#858585]'
          }`}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span className="text-[7px] font-bold tracking-tight mt-0.5">STATS</span>
        </button>

        <button
          onClick={() => setActiveBottomTab('arena')}
          className={`flex flex-col items-center justify-center flex-1 py-1 cursor-pointer ${
            activeBottomTab === 'arena' ? 'text-[#43B52B]' : 'text-[#858585]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span className="text-[7px] font-bold tracking-tight mt-0.5">ARENA</span>
        </button>
      </div>

      {/* Keyframe style for continuous smooth vertical scroll */}
      <style>{`
        @keyframes phoneContentScroll {
          0%, 15% {
            transform: translateY(0px);
          }
          45%, 55% {
            transform: translateY(-165px);
          }
          85%, 100% {
            transform: translateY(-330px);
          }
        }
      `}</style>
    </div>
  );
};
