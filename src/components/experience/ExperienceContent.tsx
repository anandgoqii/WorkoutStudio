import React from 'react';
import {
  ArrowRight,
  ListChecks,
  Play,
  Timer,
  Trophy,
} from 'lucide-react';

interface ExperienceContentProps {
  isVisible: boolean;
  onLaunchPlayer: () => void;
}

const EXPERIENCE_FEATURES = [
  {
    id: 'guided-sessions',
    title: 'Guided Sessions',
    description: 'Know what comes next.',
    icon: Play,
  },
  {
    id: 'session-timer',
    title: 'Session Timer',
    description: 'Keep your workout on track.',
    icon: Timer,
  },
  {
    id: 'set-tracking',
    title: 'Set Tracking',
    description: 'Log each completed set.',
    icon: ListChecks,
  },
  {
    id: 'workout-completion',
    title: 'Workout Completion',
    description: 'See every session through.',
    icon: Trophy,
  },
];

export const ExperienceContent: React.FC<ExperienceContentProps> = ({
  isVisible,
  onLaunchPlayer,
}) => {
  return (
    <div
      className={`text-left flex flex-col justify-center space-y-5 max-w-[430px] xl:max-w-[380px] transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Eyebrow */}
      <div className="space-y-2">
        <span className="block text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#43B52B]">
          THE WORKOUT EXPERIENCE
        </span>
        <span className="block w-8 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
      </div>

      {/* Headline */}
      <h2 className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[42px] font-extrabold text-[#191D1B] tracking-tight leading-[1.08] text-balance">
        Every Workout.
        <br />
        <span className="text-[#43B52B]">Clearly Guided.</span>
      </h2>

      {/* Supporting Copy */}
      <p className="text-sm sm:text-[15px] text-[#737373] leading-relaxed">
        From your first rep to your final set, stay focused with structured sessions and simple progress tracking.
      </p>

      {/* 4 Stacked Feature Highlights */}
      <div className="space-y-3.5 pt-1">
        {EXPERIENCE_FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="group flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#43B52B]/12 text-[#43B52B] group-hover:bg-[#43B52B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                <Icon className="w-5 h-5 stroke-[2]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-[15px] font-extrabold text-[#191D1B] leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#737373] leading-snug mt-0.5">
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
          onClick={onLaunchPlayer}
          className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] text-white text-xs sm:text-sm font-bold tracking-tight shadow-[0_12px_28px_-6px_rgba(67,181,43,0.45)] hover:shadow-[0_16px_34px_-6px_rgba(47,149,30,0.5)] transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>Experience the Workout</span>
          <ArrowRight
            className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};
