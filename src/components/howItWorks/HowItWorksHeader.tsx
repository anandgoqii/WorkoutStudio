import React from 'react';

interface HowItWorksHeaderProps {
  isVisible: boolean;
}

export const HowItWorksHeader: React.FC<HowItWorksHeaderProps> = ({ isVisible }) => {
  return (
    <div
      className={`text-center max-w-3xl mx-auto mb-12 lg:mb-14 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Eyebrow */}
      <div className="inline-flex items-center justify-center gap-3 mb-3">
        <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#191D1B]">
          HOW IT WORKS
        </span>
        <span className="w-8 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
      </div>

      {/* Main Headline */}
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#191D1B] tracking-tight leading-[1.1] text-balance">
        Your Personal Fitness Plan in{' '}
        <span className="text-[#43B52B]">3 Simple Steps.</span>
      </h2>

      {/* Supporting Copy */}
      <p className="text-sm sm:text-base text-[#737373] mt-3.5 leading-relaxed max-w-xl mx-auto">
        Set your goal, get a customised plan and start training with guided workouts.
      </p>
    </div>
  );
};
