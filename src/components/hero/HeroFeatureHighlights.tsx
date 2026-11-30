import React from 'react';
import { Target, Layers, BarChart2 } from 'lucide-react';

export const HeroFeatureHighlights: React.FC = () => {
  return (
    <div className="grid grid-cols-3 sm:flex sm:items-center gap-2 sm:gap-6 lg:gap-8 pt-1">
      {/* Feature 1 */}
      <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#43B52B] bg-[#43B52B]/5 flex items-center justify-center text-[#43B52B] shrink-0 shadow-sm">
          <Target className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
        </div>
        <div>
          <span className="text-xs sm:text-base font-extrabold text-[#191D1B] tracking-tight leading-tight block">
            Your Goal
          </span>
        </div>
      </div>

      {/* Hairline Separator 1 */}
      <div className="hidden sm:block h-9 w-px bg-[#E7E8E9] shrink-0" aria-hidden="true" />

      {/* Feature 2 */}
      <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#43B52B] bg-[#43B52B]/5 flex items-center justify-center text-[#43B52B] shrink-0 shadow-sm">
          <Layers className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
        </div>
        <div>
          <span className="text-xs sm:text-base font-extrabold text-[#191D1B] tracking-tight leading-tight block">
            Your Plan
          </span>
        </div>
      </div>

      {/* Hairline Separator 2 */}
      <div className="hidden sm:block h-9 w-px bg-[#E7E8E9] shrink-0" aria-hidden="true" />

      {/* Feature 3 */}
      <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#43B52B] bg-[#43B52B]/5 flex items-center justify-center text-[#43B52B] shrink-0 shadow-sm">
          <BarChart2 className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
        </div>
        <div>
          <span className="text-xs sm:text-base font-extrabold text-[#191D1B] tracking-tight leading-tight block">
            Your Progress
          </span>
        </div>
      </div>
    </div>
  );
};
