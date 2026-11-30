import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ProblemCardContentProps {
  icon: LucideIcon;
  title: string;
  description: string;
  isVisible: boolean;
  delayMs?: number;
}

export const ProblemCardContent: React.FC<ProblemCardContentProps> = ({
  icon: Icon,
  title,
  description,
  isVisible,
  delayMs = 0,
}) => {
  return (
    <div
      style={{ transitionDelay: `${delayMs + 120}ms` }}
      className={`absolute inset-x-0 bottom-0 z-30 p-5 sm:p-6 flex items-center gap-3.5 text-left transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      {/* Small Green Outline Icon */}
      <div className="shrink-0 flex items-center justify-center">
        <Icon className="w-7 h-7 text-[#43B52B] group-hover:text-[#5BE040] stroke-[2] transition-colors duration-300" />
      </div>

      {/* Thin Vertical Separator */}
      <div className="w-px h-10 bg-white/25 shrink-0" aria-hidden="true" />

      {/* Headline & One-Line Description */}
      <div className="min-w-0">
        <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-[13px] text-white/85 mt-1 leading-snug">
          {description}
        </p>
      </div>
    </div>
  );
};
