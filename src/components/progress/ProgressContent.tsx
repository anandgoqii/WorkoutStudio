import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ChartNoAxesColumnIncreasing,
  Dumbbell,
  Trophy,
} from 'lucide-react';

interface ProgressContentProps {
  isVisible: boolean;
  onExploreProgress: () => void;
}

const PROGRESS_HIGHLIGHTS = [
  {
    id: 'consistency',
    title: 'Workout Consistency',
    description: 'Visualise your workout days and activity streaks.',
    icon: CalendarCheck,
  },
  {
    id: 'completed',
    title: 'Completed Workouts',
    description: 'See completed sessions and training frequency.',
    icon: Dumbbell,
  },
  {
    id: 'trends',
    title: 'Performance Trends',
    description: 'Follow improvements in your workout performance.',
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    id: 'milestones',
    title: 'Milestones',
    description: 'Recognise completed goals and personal achievements.',
    icon: Trophy,
  },
];

export const ProgressContent: React.FC<ProgressContentProps> = ({
  isVisible,
  onExploreProgress,
}) => {
  return (
    <div
      className={`text-left space-y-6 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-3">
        <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#191D1B]">
          TRACK YOUR PROGRESS
        </span>
        <span className="w-8 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
      </div>

      {/* Headline */}
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[44px] font-extrabold text-[#191D1B] tracking-tight leading-[1.08] text-balance">
        Visualise Consistency, Completed Workouts and{' '}
        <span className="text-[#43B52B]">Improvements.</span>
      </h2>

      {/* Supporting Copy */}
      <p className="text-sm sm:text-base text-[#737373] leading-relaxed max-w-[460px]">
        See your progress, celebrate milestones and stay motivated with a clearer picture of your fitness journey.
      </p>

      {/* 2x2 Feature Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-2">
        {PROGRESS_HIGHLIGHTS.map((item, idx) => {
          const Icon = item.icon;
          const isRightCol = idx % 2 === 1;
          return (
            <div
              key={item.id}
              className={`group flex items-start gap-3.5 ${
                isRightCol ? 'sm:border-l sm:border-[#E7E8E9] sm:pl-5' : ''
              }`}
            >
              <div className="w-11 h-11 rounded-xl bg-[#43B52B]/12 text-[#43B52B] group-hover:bg-[#43B52B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                <Icon className="w-5 h-5 stroke-[2]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-[#191D1B] leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-[#737373] leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Primary CTA Pill Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onExploreProgress}
          className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] text-white text-xs sm:text-sm font-bold tracking-tight shadow-[0_12px_28px_-6px_rgba(67,181,43,0.45)] hover:shadow-[0_16px_34px_-6px_rgba(47,149,30,0.5)] transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>Explore Your Progress</span>
          <ArrowRight
            className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};
