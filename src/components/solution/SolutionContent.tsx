import React from 'react';
import {
  Target,
  Layers,
  PlayCircle,
  ChartNoAxesColumnIncreasing,
  ArrowRight,
} from 'lucide-react';

interface SolutionContentProps {
  isVisible: boolean;
  onAction: () => void;
}

const FEATURES = [
  {
    id: 'personalised',
    title: 'Personalised Plans',
    description: 'Workouts tailored to your goals and fitness level.',
    icon: Target,
  },
  {
    id: 'structured',
    title: 'Structured Programs',
    description: 'Progressive plans that deliver real results.',
    icon: Layers,
  },
  {
    id: 'guided',
    title: 'Guided Workouts',
    description: 'Follow easy-to-understand video sessions.',
    icon: PlayCircle,
  },
  {
    id: 'tracking',
    title: 'Progress Tracking',
    description: 'Monitor your workouts, consistency and improvements.',
    icon: ChartNoAxesColumnIncreasing,
  },
];

export const SolutionContent: React.FC<SolutionContentProps> = ({
  isVisible,
  onAction,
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
          THE SOLUTION
        </span>
        <span className="w-8 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
      </div>

      {/* Headline & Subheadline */}
      <div className="space-y-2.5">
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-extrabold text-[#191D1B] tracking-tight leading-[1.06] text-balance">
          Meet <span className="text-[#43B52B]">WorkoutStudio.</span>
        </h2>
        <p className="text-lg sm:text-xl font-medium text-[#191D1B]/85 tracking-tight leading-snug">
          A smarter, more personalised way to train.
        </p>
      </div>

      {/* Supporting Copy */}
      <p className="text-sm sm:text-base text-[#737373] leading-relaxed max-w-[490px]">
        Get workouts built around your goals, fitness level and lifestyle. Stay on track with guided training, real progress and the motivation to keep going.
      </p>

      {/* 2x2 Feature Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-2">
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="group flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#43B52B]/10 text-[#43B52B] group-hover:bg-[#43B52B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                <Icon className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#191D1B] leading-tight">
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

      {/* Primary CTA */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onAction}
          className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] text-white text-xs sm:text-sm font-bold tracking-tight shadow-md shadow-[#43B52B]/25 hover:shadow-lg hover:shadow-[#43B52B]/35 transition-all inline-flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>See WorkoutStudio in Action</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};
