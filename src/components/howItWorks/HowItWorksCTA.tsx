import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HowItWorksCTAProps {
  isVisible: boolean;
  onStartOnboarding: () => void;
}

export const HowItWorksCTA: React.FC<HowItWorksCTAProps> = ({
  isVisible,
  onStartOnboarding,
}) => {
  return (
    <div
      className={`mt-12 lg:mt-14 pt-8 border-t border-[#E8EAE7] text-center max-w-xl mx-auto transition-all duration-700 delay-300 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <h3 className="text-xl sm:text-2xl font-extrabold text-[#191D1B] tracking-tight uppercase">
        READY TO START YOUR FITNESS JOURNEY?
      </h3>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={onStartOnboarding}
          className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] text-white text-xs sm:text-sm font-bold tracking-wide uppercase shadow-md shadow-[#43B52B]/25 hover:shadow-lg hover:shadow-[#43B52B]/35 transition-all inline-flex items-center justify-center gap-2 cursor-pointer group"
        >
          <span>CREATE MY WORKOUT PLAN</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};
