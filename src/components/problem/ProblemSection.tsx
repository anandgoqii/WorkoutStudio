import React, { useEffect, useRef, useState } from 'react';
import { Layers, Compass, Calendar } from 'lucide-react';
import { ProblemSectionHeader } from './ProblemSectionHeader';
import { ProblemCard } from './ProblemCard';

const PROBLEM_PANELS = [
  {
    id: 'too-many-options',
    title: 'Too Many Options',
    description: "Hard to find a plan that's right for you.",
    icon: Layers,
    imageSrc: '/src/assets/images/problem_too_many_options_1795088700268.jpg',
    imageAlt: 'Young adult man sitting on sofa browsing workout options on his phone',
    objectPosition: 'object-center',
    delayMs: 100,
  },
  {
    id: 'no-clear-direction',
    title: 'No Clear Direction',
    description: "It's confusing to know what to train and when.",
    icon: Compass,
    imageSrc: '/src/assets/images/problem_no_clear_direction_1795088702472.jpg',
    imageAlt: 'Athletic woman resting with water bottle on modern gym floor deciding next exercise',
    objectPosition: 'object-top',
    delayMs: 220,
  },
  {
    id: 'hard-to-stay-consistent',
    title: 'Hard to Stay Consistent',
    description: "Life gets busy, and it's easy to lose momentum.",
    icon: Calendar,
    imageSrc: '/src/assets/images/problem_stay_consistent_1795088701774.jpg',
    imageAlt: 'Home workout space showing wall calendar with missed workout days, dumbbells, and yoga mat',
    objectPosition: 'object-center',
    delayMs: 340,
  },
];

export const ProblemSection: React.FC = () => {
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

  return (
    <section
      ref={sectionRef}
      id="the-fitness-problem"
      className="relative py-20 lg:py-28 bg-[#F7F8F6] border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Subtle Pale-Green Decorative Radial Shape (Top-Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-gradient-to-bl from-[#43B52B]/14 via-[#43B52B]/5 to-transparent blur-2xl"
      />

      {/* Subtle Pale-Green Decorative Radial Shape (Bottom-Left) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-[#43B52B]/10 via-[#43B52B]/3 to-transparent blur-2xl"
      />

      {/* Thin Flowing Pale-Green Line Near Bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-16 sm:h-24 opacity-60"
      >
        <path
          d="M0 92C280 28 520 112 860 66C1120 30 1310 64 1440 24"
          stroke="#43B52B"
          strokeOpacity="0.22"
          strokeWidth="2.5"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <ProblemSectionHeader isVisible={isVisible} />

        {/* Three Equally Sized Photographic Problem Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PROBLEM_PANELS.map((panel) => (
            <ProblemCard
              key={panel.id}
              imageSrc={panel.imageSrc}
              imageAlt={panel.imageAlt}
              objectPosition={panel.objectPosition}
              icon={panel.icon}
              title={panel.title}
              description={panel.description}
              isVisible={isVisible}
              delayMs={panel.delayMs}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
