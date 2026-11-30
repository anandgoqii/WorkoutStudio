import React from 'react';
import { Dumbbell } from 'lucide-react';

interface ProblemCardImageProps {
  src: string;
  alt: string;
  objectPosition?: string;
}

export const ProblemCardImage: React.FC<ProblemCardImageProps> = ({
  src,
  alt,
  objectPosition = 'object-center',
}) => {
  return (
    <>
      {/* Fallback Styled Container */}
      <div
        className="absolute inset-0 bg-[#191D1B] flex items-center justify-center text-[#43B52B]/40"
        aria-hidden="true"
      >
        <Dumbbell className="w-10 h-10" />
      </div>

      {/* Full-Bleed Editorial Photograph */}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`relative z-10 w-full h-full object-cover ${objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none`}
      />

      {/* Consistent Dark Gradient Scrim at Bottom for 4.5:1+ Text Contrast */}
      <div
        className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/45 to-black/5 pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
};
