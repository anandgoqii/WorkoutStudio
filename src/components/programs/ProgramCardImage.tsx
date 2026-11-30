import React, { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ProgramCardImageProps {
  src: string;
  alt: string;
  objectPosition?: string;
}

export const ProgramCardImage: React.FC<ProgramCardImageProps> = ({
  src,
  alt,
  objectPosition = 'object-top',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="absolute inset-0 bg-[#191D1B]">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#232926] to-[#121513] text-[#43B52B]/40">
          <Dumbbell className="w-12 h-12" />
        </div>
      )}

      {/* Editorial Bottom Gradient Scrim for Guaranteed Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111413] via-[#111413]/75 via-45% to-black/10 transition-opacity duration-500"
      />
    </div>
  );
};
