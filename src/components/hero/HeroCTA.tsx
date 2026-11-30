import React from 'react';
import { Play, ArrowRight } from 'lucide-react';

interface HeroCTAProps {
  onOpenAssessment: () => void;
  onExploreFeatures?: () => void;
}

export const HeroCTA: React.FC<HeroCTAProps> = ({
  onOpenAssessment,
  onExploreFeatures,
}) => {
  const handleScrollToHowItWorks = () => {
    if (onExploreFeatures) {
      onExploreFeatures();
      return;
    }
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
      {/* Primary CTA Button */}
      <button
        onClick={onOpenAssessment}
        className="px-7 py-3.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] text-white text-sm font-bold tracking-tight shadow-md shadow-[#43B52B]/30 hover:shadow-lg hover:shadow-[#43B52B]/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>Create My Workout Plan</span>
        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
      </button>

      {/* Secondary CTA Button */}
      <button
        onClick={handleScrollToHowItWorks}
        className="px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F6F7] active:scale-[0.98] border border-[#E7E8E9] hover:border-[#43B52B]/50 text-[#191D1B] text-sm font-bold tracking-tight transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
      >
        <span className="w-5 h-5 rounded-full bg-[#191D1B] text-white flex items-center justify-center pl-0.5">
          <Play className="w-2.5 h-2.5 fill-white" />
        </span>
        <span>See How It Works</span>
      </button>
    </div>
  );
};
