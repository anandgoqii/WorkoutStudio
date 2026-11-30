import React from 'react';
import { HeroFeatureHighlights } from './HeroFeatureHighlights';
import { HeroCTA } from './HeroCTA';

interface HeroContentProps {
  onOpenAssessment: () => void;
  onExploreFeatures?: () => void;
}

export const HeroContent: React.FC<HeroContentProps> = ({
  onOpenAssessment,
  onExploreFeatures,
}) => {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-5 xl:space-y-6 max-w-xl text-left">
      {/* Eyebrow (No green stroke line) */}
      <div className="inline-flex items-center gap-2">
        <span className="text-xs sm:text-sm font-extrabold text-[#191D1B] tracking-[0.2em] uppercase">
          AI-POWERED FITNESS
        </span>
      </div>

      {/* Main Headline */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[54px] font-black italic tracking-tight uppercase leading-[1.04] text-[#191D1B]">
        <span>TRAIN WITH</span>
        <br />
        <span>A PLAN BUILT</span>
        <br />
        <span className="text-[#43B52B] not-italic lg:italic">FOR YOU.</span>
      </h1>

      {/* Supporting Text */}
      <p className="text-sm sm:text-base lg:text-lg text-[#858585] font-normal leading-relaxed max-w-[480px]">
        Personalised workouts to help you get stronger, fitter and recover better.
      </p>

      {/* 3 Compact Feature Highlights */}
      <div className="pt-1">
        <HeroFeatureHighlights />
      </div>

      {/* CTA Buttons */}
      <div className="pt-2">
        <HeroCTA
          onOpenAssessment={onOpenAssessment}
          onExploreFeatures={onExploreFeatures}
        />
      </div>
    </div>
  );
};
