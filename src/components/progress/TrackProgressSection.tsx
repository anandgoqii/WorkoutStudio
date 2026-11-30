import React, { useEffect, useRef, useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { ProgressContent } from './ProgressContent';
import { ProgressPhonesMockup } from './ProgressPhonesMockup';
import { AppView } from '../../types';

export const TrackProgressSection: React.FC = () => {
  const { setCurrentView, setIsProfileOpen } = useWorkout();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNavigateView = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="track-progress"
      className="relative py-20 lg:py-28 bg-white border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Soft Pale-Green Curved Decorative Backdrop (Right & Bottom-Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-24 w-[580px] h-[580px] rounded-full bg-gradient-to-bl from-[#43B52B]/18 via-[#43B52B]/7 to-transparent blur-2xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-36 sm:h-48"
      >
        <path
          d="M280 220C480 212 620 142 840 132C1040 124 1230 48 1440 0V220H280Z"
          fill="#43B52B"
          fillOpacity="0.11"
        />
      </svg>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[46fr_54fr] gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: Eyebrow, Headline, Copy, 2x2 Highlights, CTA */}
          <ProgressContent
            isVisible={isVisible}
            onExploreProgress={() => handleNavigateView('stats')}
          />

          {/* RIGHT COLUMN: Dual Interactive Progress Smartphone Mockups */}
          <ProgressPhonesMockup
            isVisible={isVisible}
            onNavigateView={handleNavigateView}
            onOpenProfile={() => setIsProfileOpen(true)}
          />
        </div>
      </div>
    </section>
  );
};
