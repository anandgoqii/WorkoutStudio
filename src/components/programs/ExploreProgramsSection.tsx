import React, { useEffect, useRef, useState } from 'react';
import { Dumbbell, Flame, Flower2, Zap } from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { ProgramsHeader } from './ProgramsHeader';
import { ProgramCard, ExploreProgramItem } from './ProgramCard';
import { ViewAllProgramsCTA } from './ViewAllProgramsCTA';

const EXPLORE_PROGRAMS: ExploreProgramItem[] = [
  {
    id: 'strength-builder',
    programId: 'prog_upper_strength',
    title: 'Strength Builder',
    description: 'Build strength, muscle and overall fitness.',
    duration: '6 Weeks',
    difficulty: 'Intermediate',
    icon: Dumbbell,
    imageSrc: '/src/assets/images/explore_strength_builder_1795089778471.jpg',
    imageAlt: 'Athletic man performing dumbbell bicep curl in modern gym studio',
    objectPosition: 'object-top',
    delayMs: 80,
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss',
    description: 'Burn calories, get fitter and reach your ideal weight.',
    duration: '8 Weeks',
    difficulty: 'All Levels',
    icon: Flame,
    imageSrc: '/src/assets/images/explore_weight_loss_1795089776908.jpg',
    imageAlt: 'Athletic woman running outdoors to build endurance and burn calories',
    objectPosition: 'object-top',
    delayMs: 160,
  },
  {
    id: 'mobility-flexibility',
    programId: 'prog_core_restore',
    title: 'Mobility & Flexibility',
    description: 'Improve mobility, reduce stiffness and move better.',
    duration: '4 Weeks',
    difficulty: 'Beginner',
    icon: Flower2,
    imageSrc: '/src/assets/images/explore_mobility_flexibility_1795089777138.jpg',
    imageAlt: 'Woman practicing upward cobra mobility stretch on yoga mat in bright studio',
    objectPosition: 'object-top',
    delayMs: 240,
  },
  {
    id: 'full-body-conditioning',
    programId: 'prog_full_fitness',
    title: 'Full Body Conditioning',
    description: 'Build endurance, burn fat and boost total fitness.',
    duration: '6 Weeks',
    difficulty: 'Intermediate',
    icon: Zap,
    imageSrc: '/src/assets/images/explore_full_body_conditioning_1795089776837.jpg',
    imageAlt: 'Athletic man performing high-intensity mountain climbers in contemporary gym',
    objectPosition: 'object-top',
    delayMs: 320,
  },
];

export const ExploreProgramsSection: React.FC = () => {
  const { setActiveProgram, setCurrentView } = useWorkout();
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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSelectProgram = (program: ExploreProgramItem) => {
    if (program.programId) {
      setActiveProgram(program.programId);
      setCurrentView('dashboard');
    } else {
      setCurrentView('plans');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAllPrograms = () => {
    setCurrentView('plans');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="relative py-20 lg:py-28 bg-white border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Subtle Pale-Green Decorative Top-Right Curved Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-28 w-[560px] h-[560px] rounded-full bg-gradient-to-bl from-[#43B52B]/14 via-[#43B52B]/6 to-transparent blur-2xl"
      />

      {/* Subtle Pale-Green Flowing Bottom-Left Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-24 sm:h-32"
      >
        <path
          d="M0 160V48C170 4 360 12 520 76C680 140 840 156 1080 144C1240 136 1360 144 1440 160H0Z"
          fill="#43B52B"
          fillOpacity="0.07"
        />
        <path
          d="M0 54C180 10 365 18 530 82C690 144 850 156 1120 142"
          stroke="#43B52B"
          strokeOpacity="0.18"
          strokeWidth="2"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <ProgramsHeader isVisible={isVisible} />

        {/* Four Equally Sized Photographic Program Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {EXPLORE_PROGRAMS.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              isVisible={isVisible}
              onSelect={handleSelectProgram}
            />
          ))}
        </div>

        {/* Centered Pill CTA */}
        <ViewAllProgramsCTA
          isVisible={isVisible}
          onClick={handleViewAllPrograms}
        />
      </div>
    </section>
  );
};
