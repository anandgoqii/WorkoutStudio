import React, { useEffect, useRef, useState } from 'react';
import { ChartNoAxesColumnIncreasing } from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { SolutionContent } from './SolutionContent';
import { SolutionAppMockup } from './SolutionAppMockup';

const PRIMARY_SOLUTION_BG = 'https://appcdn.goqii.com/storeimg/77856_1796038922.png';
const FALLBACK_SOLUTION_BG = '/assets/images/solution_athlete_bg.png';

export const SolutionSection: React.FC = () => {
  const { setCurrentView, setIsOnboardingOpen } = useWorkout();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [bgSrc, setBgSrc] = useState(PRIMARY_SOLUTION_BG);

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
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-16 sm:py-20 lg:py-28 2xl:py-36 bg-white border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Desktop Full-Bleed Background Image (Pale-Green Circle, Ground Wave & Athlete on Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex justify-end items-end absolute inset-0 z-0 bg-white overflow-hidden"
      >
        <div className="relative h-full shrink-0">
          <img
            src={bgSrc}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => {
              if (bgSrc !== FALLBACK_SOLUTION_BG) {
                setBgSrc(FALLBACK_SOLUTION_BG);
              }
            }}
            className="h-full w-auto max-w-none block select-none"
          />
          <div className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>
        <div className="absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-white via-white/92 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[46fr_54fr] gap-10 sm:gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: Editorial Copy, 2x2 Features & Primary CTA */}
          <SolutionContent
            isVisible={isVisible}
            onAction={() => setIsOnboardingOpen(true)}
          />

          {/* RIGHT COLUMN: Interactive Smartphone Mockup + Mobile/Tablet Framed Athlete Backdrop + +37% Score Card */}
          <div
            className={`relative flex items-center justify-center lg:justify-start lg:pl-6 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {/* Mobile & Tablet Framed Athlete Background Stage */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-x-0 top-6 bottom-0 rounded-[32px] overflow-hidden bg-[#F4FAF0] border border-[#E7E8E9]"
            >
              <img
                src={bgSrc}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => {
                  if (bgSrc !== FALLBACK_SOLUTION_BG) {
                    setBgSrc(FALLBACK_SOLUTION_BG);
                  }
                }}
                className="w-full h-full object-cover object-[84%_top] sm:object-[80%_top]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/25 to-transparent" />
            </div>

            <div className="relative w-full max-w-[600px] py-4 sm:py-6 lg:py-0 flex items-center justify-start sm:justify-center lg:justify-start pl-1 sm:pl-0">
              {/* Smartphone Mockup (Primary Interactive Device) */}
              <div className="relative z-20">
                <SolutionAppMockup
                  isVisible={isVisible}
                  onContinueWorkout={() => setCurrentView('dashboard')}
                  onNavigateTab={(tab) => setCurrentView(tab)}
                />
              </div>

              {/* Compact Understated +37% Fitness Score Card */}
              <div className="flex items-center gap-2 sm:gap-3 absolute bottom-6 right-1 sm:right-2 lg:right-6 z-30 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#E7E8E9] shadow-[0_14px_30px_-8px_rgba(25,29,27,0.16)]">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#43B52B]/12 text-[#43B52B] flex items-center justify-center shrink-0">
                  <ChartNoAxesColumnIncreasing className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.4]" />
                </div>
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-extrabold text-[#43B52B] leading-none tabular-nums">
                    +37%
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-semibold text-[#191D1B] leading-tight mt-0.5 whitespace-nowrap">
                    Fitness Score
                  </div>
                </div>
                {/* Mini Green Area Trend Sparkline */}
                <svg
                  className="hidden sm:block w-12 h-6 shrink-0"
                  viewBox="0 0 48 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="scoreSparkGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#43B52B" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#43B52B" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 20 C10 18, 16 12, 24 14 C32 16, 38 7, 46 3 L46 22 L2 22 Z"
                    fill="url(#scoreSparkGradient)"
                  />
                  <path
                    d="M2 20 C10 18, 16 12, 24 14 C32 16, 38 7, 46 3"
                    stroke="#43B52B"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
