import React from 'react';
import { LucideIcon } from 'lucide-react';
import { ProgramCardImage } from './ProgramCardImage';
import { ProgramCardContent } from './ProgramCardContent';

export interface ExploreProgramItem {
  id: string;
  programId?: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  icon: LucideIcon;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  delayMs: number;
}

interface ProgramCardProps {
  program: ExploreProgramItem;
  isVisible: boolean;
  onSelect: (program: ExploreProgramItem) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({
  program,
  isVisible,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(program)}
      style={{ transitionDelay: `${program.delayMs}ms` }}
      aria-label={`Explore ${program.title} program — ${program.duration}, ${program.difficulty}`}
      className={`group relative flex flex-col justify-end rounded-[20px] overflow-hidden aspect-[4/5] sm:aspect-[3/4] w-full bg-[#191D1B] shadow-[0_18px_40px_-14px_rgba(25,29,27,0.18)] hover:shadow-[0_26px_52px_-12px_rgba(25,29,27,0.28)] hover:-translate-y-1.5 transition-all duration-500 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#43B52B] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <ProgramCardImage
        src={program.imageSrc}
        alt={program.imageAlt}
        objectPosition={program.objectPosition}
      />

      <ProgramCardContent
        icon={program.icon}
        title={program.title}
        description={program.description}
        duration={program.duration}
        difficulty={program.difficulty}
      />
    </button>
  );
};
