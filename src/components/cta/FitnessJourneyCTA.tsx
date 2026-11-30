import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  PlayCircle,
  Target,
  Trophy,
} from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';

const PRIMARY_BG_URL = 'https://appcdn.goqii.com/storeimg/11640_1796037653.png';
const FALLBACK_BG_URL = '/assets/images/fitness_journey_bg.png';

const PILLARS = [
  {
    id: 'personalised-plans',
    label: 'Personalised\nPlans',
    icon: Target,
  },
  {
    id: 'guided-workouts',
    label: 'Guided\nWorkouts',
    icon: PlayCircle,
  },
  {
    id: 'track-progress',
    label: 'Track\nProgress',
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    id: 'stay-motivated',
    label: 'Stay\nMotivated',
    icon: Trophy,
  },
];

export const FitnessJourneyCTA: React.FC = () => {
  const { setIsOnboardingOpen } = useWorkout();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [bgSrc, setBgSrc] = useState(PRIMARY_BG_URL);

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

  return (
    <section
      ref={sectionRef}
      id="get-started"
      className="relative pb-16 sm:pb-20 lg:py-24 2xl:py-32 bg-[#0D1612] text-white overflow-hidden"
    >
      {/* Mobile & Tablet Top Athlete Showcase (frames both athletes cleanly without text overlap) */}
      <div className="lg:hidden relative w-full h-[240px] sm:h-[310px] overflow-hidden">
        <img
          src={bgSrc}
          alt="Smiling athletes ready to begin their personalised fitness journey with WorkoutStudio"
          referrerPolicy="no-referrer"
          onError={() => {
            if (bgSrc !== FALLBACK_BG_URL) {
              setBgSrc(FALLBACK_BG_URL);
            }
          }}
          className="w-full h-full object-cover object-[76%_18%] sm:object-[72%_18%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D1612] via-[#0D1612]/60 to-transparent"
        />
      </div>

      {/* Desktop Full-Bleed Background Image (lg+) */}
      <img
        src={bgSrc}
        alt="Smiling athletes ready to begin their personalised fitness journey with WorkoutStudio"
        referrerPolicy="no-referrer"
        onError={() => {
          if (bgSrc !== FALLBACK_BG_URL) {
            setBgSrc(FALLBACK_BG_URL);
          }
        }}
        className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full object-cover object-[right_top] xl:object-top"
      />

      {/* Desktop Left-Side Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0B1410]/95 via-[#0B1410]/45 to-transparent"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 -mt-4 lg:mt-0">
        {/* LEFT-ALIGNED CONTENT: Brand Lockup, Headline, Copy, CTA & 4 Pillars */}
        <div
          className={`max-w-[560px] text-left space-y-6 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {/* Brand Wordmark */}
          <div className="text-lg sm:text-xl font-extrabold italic tracking-tight">
            <span className="text-white">Workout</span>
            <span className="text-[#43B52B]">Studio</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.06] text-white text-balance">
            Your Fitness Journey
            <br />
            <span className="text-[#43B52B]">Starts Here.</span>
          </h2>

          {/* Supporting Copy */}
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-[490px]">
            Get a personalised workout plan, follow guided training and build a fitter, healthier you with WorkoutStudio.
          </p>

          {/* Primary CTA Pill Button */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setIsOnboardingOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] text-white text-sm sm:text-[15px] font-bold tracking-tight shadow-[0_14px_34px_-6px_rgba(67,181,43,0.5)] hover:shadow-[0_18px_40px_-6px_rgba(47,149,30,0.6)] transition-all duration-200 inline-flex items-center justify-center gap-2.5 cursor-pointer group"
            >
              <span>Create My Workout Plan</span>
              <ArrowRight
                className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* 4-Item Feature Pillars Strip */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-y-5 sm:gap-y-0 sm:divide-x sm:divide-white/15 max-w-[540px]">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  className={`flex flex-col items-center text-center gap-2 px-3 ${
                    idx === 0 ? 'sm:pl-0' : ''
                  }`}
                >
                  <Icon
                    className="w-5 h-5 text-[#43B52B] stroke-[2.2]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-white/85 leading-snug whitespace-pre-line">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
