import React, { useEffect, useRef, useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { WorkoutPlayerMockup } from './WorkoutPlayerMockup';
import { ExperienceContent } from './ExperienceContent';

const PRIMARY_EXPERIENCE_BG = 'https://appcdn.goqii.com/storeimg/11390_1796038063.png';
const FALLBACK_EXPERIENCE_BG = '/assets/images/experience_kettlebell_bg.png';

export const WorkoutExperienceSection: React.FC = () => {
  const { programs, activeProgram, startWorkout, setCurrentView } = useWorkout();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [bgSrc, setBgSrc] = useState(PRIMARY_EXPERIENCE_BG);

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

  const handleLaunchPlayer = () => {
    const targetProgram =
      programs.find((p) => p.id === 'prog_upper_strength') ||
      activeProgram ||
      programs[0];

    if (targetProgram && targetProgram.sessions.length > 0) {
      const nextSession =
        targetProgram.sessions.find((s) => !s.completed) || targetProgram.sessions[0];
      startWorkout(nextSession, targetProgram);
    } else {
      setCurrentView('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="workout-experience"
      className="relative py-16 sm:py-20 lg:py-28 bg-white border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Subtle Pale-Green Decorative Top-Right Curved Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-gradient-to-bl from-[#43B52B]/14 via-[#43B52B]/5 to-transparent blur-2xl"
      />

      {/* Subtle Pale-Green Decorative Bottom-Left Curved Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 w-[460px] h-[360px] rounded-full bg-gradient-to-tr from-[#43B52B]/16 via-[#43B52B]/6 to-transparent blur-2xl"
      />

      {/* Desktop Right-Aligned Seamless Kettlebell Athlete Background Image (lg+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-0 bottom-0 top-6 lg:w-[400px] xl:w-[520px] 2xl:w-[580px] z-0"
      >
        <img
          src={bgSrc}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => {
            if (bgSrc !== FALLBACK_EXPERIENCE_BG) {
              setBgSrc(FALLBACK_EXPERIENCE_BG);
            }
          }}
          className="w-full h-full object-contain object-right-bottom"
        />
        <div className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-white via-white/85 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Interactive WorkoutStudio Player Device Mockup */}
          <WorkoutPlayerMockup
            isVisible={isVisible}
            onBack={handleBackToDashboard}
            onLaunchPlayer={handleLaunchPlayer}
          />

          {/* RIGHT COLUMN: Copy, 4 Feature Items & CTA + Mobile/Tablet Athlete Backdrop */}
          <div className="relative">
            {/* Mobile/Tablet Framed Athlete Image Aligned on Right Behind/Beside Content */}
            <div className="lg:hidden mb-8 rounded-[24px] overflow-hidden bg-[#F4FAF0] border border-[#E7E8E9] aspect-[16/10] sm:aspect-[16/9]">
              <img
                src={bgSrc}
                alt="Woman performing kettlebell swing in a modern gym"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (bgSrc !== FALLBACK_EXPERIENCE_BG) {
                    setBgSrc(FALLBACK_EXPERIENCE_BG);
                  }
                }}
                className="w-full h-full object-cover object-[50%_15%]"
              />
            </div>

            <ExperienceContent
              isVisible={isVisible}
              onLaunchPlayer={handleLaunchPlayer}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
