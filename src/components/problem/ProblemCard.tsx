import React from 'react';
import { LucideIcon } from 'lucide-react';
import { ProblemCardImage } from './ProblemCardImage';
import { ProblemCardContent } from './ProblemCardContent';

interface ProblemCardProps {
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  icon: LucideIcon;
  title: string;
  description: string;
  isVisible: boolean;
  delayMs?: number;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  imageSrc,
  imageAlt,
  objectPosition,
  icon,
  title,
  description,
  isVisible,
  delayMs = 0,
}) => {
  return (
    <article
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`group relative rounded-[20px] overflow-hidden aspect-[4/3] bg-[#191D1B] shadow-[0_18px_40px_-14px_rgba(25,29,27,0.16)] hover:shadow-[0_24px_48px_-12px_rgba(25,29,27,0.24)] hover:-translate-y-1.5 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <ProblemCardImage
        src={imageSrc}
        alt={imageAlt}
        objectPosition={objectPosition}
      />

      <ProblemCardContent
        icon={icon}
        title={title}
        description={description}
        isVisible={isVisible}
        delayMs={delayMs}
      />
    </article>
  );
};
