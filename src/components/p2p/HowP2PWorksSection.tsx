import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  ClipboardCheck,
  Send,
  Trophy,
} from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';

interface P2PStep {
  id: string;
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const P2P_STEPS: P2PStep[] = [
  {
    id: 'create',
    number: '01',
    title: 'Create',
    description: 'Build a workout plan for your goals.',
    actionLabel: 'Open Plan Builder',
    icon: ClipboardCheck,
  },
  {
    id: 'share',
    number: '02',
    title: 'Share',
    description: 'Invite friends or your workout group.',
    actionLabel: 'Copy P2P Invite',
    icon: Send,
  },
  {
    id: 'follow',
    number: '03',
    title: 'Follow',
    description: 'Use the same plan and track progress.',
    actionLabel: 'View Progress Analytics',
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    id: 'achieve',
    number: '04',
    title: 'Achieve',
    description: 'Stay consistent and celebrate milestones together.',
    actionLabel: 'Explore Community Arena',
    icon: Trophy,
  },
];

export const HowP2PWorksSection: React.FC = () => {
  const { setCurrentView, setIsOnboardingOpen, addToast } = useWorkout();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStepId, setActiveStepId] = useState<string>('create');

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

  const handleStepAction = (stepId: string) => {
    setActiveStepId(stepId);
    if (stepId === 'create') {
      setIsOnboardingOpen(true);
    } else if (stepId === 'share') {
      const shareUrl =
        typeof window !== 'undefined' ? window.location.origin : 'https://workoutstudio.app';
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(`${shareUrl}/?invite=p2p-workout-group`).catch(() => {
          // Clipboard permission optional
        });
      }
      addToast(
        'success',
        'Group Invite Copied',
        'Share this WorkoutStudio link with your training partners.'
      );
    } else if (stepId === 'follow') {
      setCurrentView('stats');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentView('arena');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="how-p2p-works"
      className="relative pt-2 pb-16 sm:pb-20 lg:pb-24 bg-white border-b border-[#E7E8E9] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className={`rounded-[28px] bg-[#F2FAEF] border border-[#DCECD6] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-8 shadow-[0_18px_45px_-22px_rgba(25,29,27,0.12)] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="flex flex-col xl:flex-row xl:items-center gap-7 xl:gap-6">
            {/* Left Heading Block */}
            <div className="flex items-center justify-between xl:justify-start gap-3 xl:pr-6 xl:border-r xl:border-[#DCECD6] shrink-0">
              <div className="text-left">
                <span className="block text-[10.5px] font-extrabold tracking-[0.2em] uppercase text-[#43B52B] mb-1">
                  Simple 4-Step Flow
                </span>
                <h3 className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-[1.1] text-[#191D1B]">
                  How P2P
                  <br className="hidden xl:block" /> Works
                </h3>
              </div>
              <ChevronRight
                className="w-5 h-5 text-[#43B52B] stroke-[2.6] shrink-0"
                aria-hidden="true"
              />
            </div>

            {/* 4 Horizontal Interactive Steps */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4">
              {P2P_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStepId === step.id;
                return (
                  <div key={step.id} className="relative flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleStepAction(step.id)}
                      onMouseEnter={() => setActiveStepId(step.id)}
                      className={`group flex-1 text-left p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                        isActive
                          ? 'bg-white border-[#43B52B]/45 shadow-[0_10px_24px_-12px_rgba(67,181,43,0.3)]'
                          : 'bg-white/65 border-transparent hover:bg-white hover:border-[#DCECD6]'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          isActive
                            ? 'bg-[#43B52B]/12 border-[#43B52B]/30 text-[#2F951E]'
                            : 'bg-white border-[#E4EFE0] text-[#43B52B]'
                        }`}
                      >
                        <Icon className="w-5 h-5 stroke-[2.2]" aria-hidden={true} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold text-[#43B52B] tabular-nums">
                            {step.number}.
                          </span>
                          <span className="text-[15px] font-extrabold text-[#191D1B] leading-tight">
                            {step.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#5F6368] leading-snug mt-1">
                          {step.description}
                        </p>
                        <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#2F951E] group-hover:underline">
                          <span>{step.actionLabel}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </div>
                    </button>

                    {/* Desktop Inter-Step Chevron Connector */}
                    {index < P2P_STEPS.length - 1 && (
                      <ChevronRight
                        className="hidden lg:block w-4 h-4 text-[#43B52B] stroke-[2.6] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
