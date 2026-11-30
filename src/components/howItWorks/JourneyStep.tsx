import React from 'react';
import { LucideIcon } from 'lucide-react';

interface JourneyStepProps {
  stepNumber: string;
  title: string;
  description: string;
  icon: LucideIcon;
  isActive: boolean;
  isVisible: boolean;
  delayMs?: number;
  onSelect: () => void;
  children: React.ReactNode;
}

export const JourneyStep: React.FC<JourneyStepProps> = ({
  stepNumber,
  title,
  description,
  icon: Icon,
  isActive,
  isVisible,
  delayMs = 0,
  onSelect,
  children,
}) => {
  return (
    <div
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`flex flex-col items-center transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Identical Smartphone Frame Wrapper */}
      <div
        onClick={onSelect}
        className={`group relative w-full max-w-[292px] sm:w-[288px] lg:w-[258px] xl:w-[292px] mx-auto cursor-pointer transition-transform duration-300 ease-out motion-reduce:transform-none ${
          isActive ? '-translate-y-1.5' : 'hover:-translate-y-1'
        }`}
      >
        <div
          className={`rounded-[2.55rem] bg-[#191D1B] p-[8px] transition-shadow duration-300 ${
            isActive
              ? 'shadow-[0_28px_56px_-14px_rgba(25,29,27,0.22),0_0_0_2px_rgba(67,181,43,0.45)]'
              : 'shadow-[0_22px_46px_-14px_rgba(25,29,27,0.16)]'
          }`}
        >
          <div className="rounded-[2rem] bg-white overflow-hidden flex flex-col h-[504px] border border-black/5">
            {/* Dynamic Island */}
            <div className="shrink-0 pt-2.5 pb-1 flex justify-center bg-white">
              <div className="w-[68px] h-[16px] rounded-full bg-[#191D1B]" aria-hidden="true" />
            </div>

            {/* Real React App Screen */}
            <div className="flex-1 min-h-0 flex flex-col">{children}</div>

            {/* Home Indicator */}
            <div className="shrink-0 py-1.5 flex justify-center bg-white">
              <div className="w-20 h-1 rounded-full bg-[#191D1B]/15" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Step Description Button Below Phone */}
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
        style={{ transitionDelay: `${delayMs + 100}ms` }}
        className={`mt-6 w-full max-w-[292px] mx-auto text-left flex items-start gap-3.5 p-3 rounded-2xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#43B52B] ${
          isActive
            ? 'bg-[#F7F8F6] ring-1 ring-[#43B52B]/35'
            : 'hover:bg-[#F7F8F6]/70'
        }`}
      >
        {/* Small Green Icon Container */}
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300 ${
            isActive
              ? 'bg-[#43B52B] text-white shadow-sm shadow-[#43B52B]/25'
              : 'bg-[#43B52B]/12 text-[#43B52B]'
          }`}
        >
          <Icon className="w-5 h-5 stroke-[2.2]" />
        </div>

        {/* Step Number + Heading + Short Description */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className={`text-[11px] font-extrabold tracking-widest tabular-nums transition-colors duration-200 ${
                isActive ? 'text-[#43B52B]' : 'text-[#2F951E]'
              }`}
            >
              {stepNumber}
            </span>
            <span
              className={`h-[2px] rounded-full transition-all duration-300 ${
                isActive ? 'w-5 bg-[#43B52B]' : 'w-0 bg-transparent'
              }`}
              aria-hidden="true"
            />
          </div>

          <h3 className="text-base font-extrabold text-[#191D1B] tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-xs text-[#737373] leading-relaxed mt-1">
            {description}
          </p>
        </div>
      </button>
    </div>
  );
};
