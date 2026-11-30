import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ViewAllProgramsCTAProps {
  isVisible: boolean;
  onClick: () => void;
}

export const ViewAllProgramsCTA: React.FC<ViewAllProgramsCTAProps> = ({
  isVisible,
  onClick,
}) => {
  return (
    <div
      style={{ transitionDelay: '360ms' }}
      className={`mt-10 lg:mt-12 flex justify-center transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-white font-bold text-sm sm:text-[15px] px-8 py-4 shadow-[0_14px_30px_-8px_rgba(67,181,43,0.48)] hover:shadow-[0_18px_36px_-8px_rgba(47,149,30,0.55)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#43B52B] focus-visible:ring-offset-2 motion-reduce:transition-none"
      >
        <span>View All Programs</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </button>
    </div>
  );
};
