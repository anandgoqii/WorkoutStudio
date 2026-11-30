import React from 'react';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { ProgramMetadata } from './ProgramMetadata';

interface ProgramCardContentProps {
  icon: LucideIcon;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
}

export const ProgramCardContent: React.FC<ProgramCardContentProps> = ({
  icon: Icon,
  title,
  description,
  duration,
  difficulty,
}) => {
  return (
    <div className="relative z-10 mt-auto p-5 sm:p-6 flex flex-col gap-3.5 text-left">
      {/* Green Circular Icon + Title */}
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-full bg-[#43B52B] flex items-center justify-center shrink-0 shadow-[0_8px_18px_rgba(67,181,43,0.38)] text-white transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none">
          <Icon className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
        </div>
        <h3 className="text-lg sm:text-[19px] font-extrabold text-white leading-[1.18] tracking-tight">
          {title}
        </h3>
      </div>

      {/* Description + Circular Arrow Action */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] text-white/85 leading-snug line-clamp-2">
          {description}
        </p>
        <span
          aria-hidden="true"
          className="w-9 h-9 rounded-full bg-white/15 group-hover:bg-[#43B52B] border border-white/25 group-hover:border-[#43B52B] flex items-center justify-center text-white shrink-0 transition-all duration-300"
        >
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>

      {/* Duration & Difficulty Metadata */}
      <ProgramMetadata duration={duration} difficulty={difficulty} />
    </div>
  );
};
