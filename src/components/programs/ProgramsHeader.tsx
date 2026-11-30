import React from 'react';

interface ProgramsHeaderProps {
  isVisible: boolean;
}

export const ProgramsHeader: React.FC<ProgramsHeaderProps> = ({ isVisible }) => {
  return (
    <div
      className={`text-center max-w-2xl mx-auto mb-12 lg:mb-14 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Eyebrow */}
      <div className="inline-flex items-center justify-center gap-3 mb-3">
        <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#191D1B]">
          EXPLORE PROGRAMS
        </span>
        <span className="w-7 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
      </div>

      {/* Main Headline */}
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#191D1B] tracking-tight leading-[1.1] text-balance">
        Workout Programs for <span className="text-[#43B52B]">Every Goal.</span>
      </h2>

      {/* Supporting Text */}
      <p className="text-sm sm:text-base text-[#737373] mt-3.5 leading-relaxed max-w-xl mx-auto">
        Expert-designed, goal-focused programs to build strength, improve fitness and feel your best.
      </p>
    </div>
  );
};
