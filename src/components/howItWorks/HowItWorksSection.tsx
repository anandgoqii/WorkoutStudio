import React, { useEffect, useRef, useState } from 'react';
import { Target, Layers, PlayCircle } from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { HowItWorksHeader } from './HowItWorksHeader';
import { JourneyStep } from './JourneyStep';
import { JourneyConnector } from './JourneyConnector';
import { GoalSelectionPhone } from './GoalSelectionPhone';
import { EquipmentSelectionPhone } from './EquipmentSelectionPhone';
import { ProgramPreviewPhone } from './ProgramPreviewPhone';
import { HowItWorksCTA } from './HowItWorksCTA';

export const HowItWorksSection: React.FC = () => {
  const { setIsOnboardingOpen, setActiveProgram, setCurrentView } = useWorkout();
  const sectionRef = useRef<HTMLElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedGoal, setSelectedGoal] = useState<string>('Strength');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('Dumbbells');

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

  const handleStartPlan = () => {
    setActiveProgram('prog_upper_strength');
    setCurrentView('dashboard');
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative py-20 lg:py-28 bg-white border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Subtle Pale-Green Decorative Wave & Radial Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-gradient-to-bl from-[#43B52B]/14 via-[#43B52B]/5 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-28 w-[460px] h-[460px] rounded-full bg-gradient-to-tr from-[#43B52B]/12 via-[#43B52B]/4 to-transparent blur-2xl"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <HowItWorksHeader isVisible={isVisible} />

        {/* Three Equal Smartphone Columns Connected by Green Arrows */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-start gap-4 lg:gap-2">
          {/* STEP 01 */}
          <JourneyStep
            stepNumber="01"
            title="SET YOUR GOAL"
            description="Tell us your fitness goal and training preferences."
            icon={Target}
            isActive={activeStep === 0}
            isVisible={isVisible}
            delayMs={80}
            onSelect={() => setActiveStep(0)}
          >
            <GoalSelectionPhone
              selectedGoal={selectedGoal}
              onSelectGoal={(goal) => {
                setSelectedGoal(goal);
                setActiveStep(0);
              }}
              onContinue={() => setActiveStep(1)}
              isVisible={isVisible}
            />
          </JourneyStep>

          {/* Connector 01 -> 02 */}
          <JourneyConnector
            isVisible={isVisible}
            delayMs={180}
            active={activeStep === 0 || activeStep === 1}
          />

          {/* STEP 02 */}
          <JourneyStep
            stepNumber="02"
            title="GET YOUR PLAN"
            description="We create a personalised workout plan based on your needs."
            icon={Layers}
            isActive={activeStep === 1}
            isVisible={isVisible}
            delayMs={220}
            onSelect={() => setActiveStep(1)}
          >
            <EquipmentSelectionPhone
              selectedEquipment={selectedEquipment}
              onSelectEquipment={(equip) => {
                setSelectedEquipment(equip);
                setActiveStep(1);
              }}
              onContinue={() => setActiveStep(2)}
              isVisible={isVisible}
            />
          </JourneyStep>

          {/* Connector 02 -> 03 */}
          <JourneyConnector
            isVisible={isVisible}
            delayMs={320}
            active={activeStep === 1 || activeStep === 2}
          />

          {/* STEP 03 */}
          <JourneyStep
            stepNumber="03"
            title="START TRAINING"
            description="Follow guided workouts, track progress and stay consistent."
            icon={PlayCircle}
            isActive={activeStep === 2}
            isVisible={isVisible}
            delayMs={360}
            onSelect={() => setActiveStep(2)}
          >
            <ProgramPreviewPhone
              onStartPlan={handleStartPlan}
              isVisible={isVisible}
            />
          </JourneyStep>
        </div>

        {/* Bottom CTA */}
        <HowItWorksCTA
          isVisible={isVisible}
          onStartOnboarding={() => setIsOnboardingOpen(true)}
        />
      </div>
    </section>
  );
};
