import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';

interface JourneyConnectorProps {
  isVisible: boolean;
  delayMs?: number;
  active?: boolean;
}

export const JourneyConnector: React.FC<JourneyConnectorProps> = ({
  isVisible,
  delayMs = 200,
  active = false,
}) => {
  return (
    <>
      {/* Desktop Horizontal Arrow centered vertically beside phones */}
      <div
        aria-hidden="true"
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`hidden lg:flex items-center justify-center pt-[230px] px-1 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
        }`}
      >
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            active
              ? 'bg-[#43B52B] text-white shadow-md shadow-[#43B52B]/25 translate-x-0.5'
              : 'bg-[#43B52B]/12 text-[#43B52B]'
          }`}
        >
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </div>
      </div>

      {/* Mobile / Tablet Vertical Connecting Arrow */}
      <div
        aria-hidden="true"
        className="flex lg:hidden items-center justify-center py-2"
      >
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 ${
            active
              ? 'bg-[#43B52B] text-white shadow-sm'
              : 'bg-[#43B52B]/12 text-[#43B52B]'
          }`}
        >
          <ArrowDown className="w-4 h-4 stroke-[2.5]" />
        </div>
      </div>
    </>
  );
};
