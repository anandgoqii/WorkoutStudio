import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  ClipboardList,
  Crown,
  Layers,
  UserCheck,
  Users,
} from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { AppView } from '../../types';
import { CoachPhoneMockup, CoachPhoneTab } from './CoachPhoneMockup';
import { ConnectTrainerModal } from './ConnectTrainerModal';

interface WorkflowStep {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const HOW_IT_WORKS_STEPS: WorkflowStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    description: 'Explore workout plans from verified coaches and trainers.',
    icon: ClipboardList,
  },
  {
    id: 'follow',
    number: '02',
    title: 'Follow',
    description: 'Choose a plan, join and start training.',
    icon: Users,
  },
  {
    id: 'track',
    number: '03',
    title: 'Track',
    description: 'Monitor your progress and stay consistent.',
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    id: 'go-further',
    number: '04',
    title: 'Go Further',
    description: 'Connect with your trainer for 1-to-1 coaching and personalised plans.',
    icon: UserCheck,
  },
];

export const CoachesTrainersSection: React.FC = () => {
  const { setCurrentView, addToast } = useWorkout();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [phoneTab, setPhoneTab] = useState<CoachPhoneTab>('Plans');
  const [activeWorkflowId, setActiveWorkflowId] = useState<string>('discover');
  const [isConnectOpen, setIsConnectOpen] = useState(false);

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

  const handleNavigateView = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFollowPlan = (planTitle: string, isNowFollowing: boolean) => {
    addToast(
      isNowFollowing ? 'success' : 'info',
      isNowFollowing ? 'Trainer Plan Added' : 'Plan Unfollowed',
      isNowFollowing
        ? `You are now following Coach Arjun's ${planTitle} program.`
        : `Removed ${planTitle} from your followed trainer plans.`
    );
  };

  const handleWorkflowStepClick = (stepId: string) => {
    setActiveWorkflowId(stepId);
    if (stepId === 'discover') {
      setPhoneTab('Plans');
    } else if (stepId === 'follow') {
      setPhoneTab('Members');
    } else if (stepId === 'track') {
      setPhoneTab('Progress');
    } else {
      setIsConnectOpen(true);
    }
  };

  const featureHighlights = [
    {
      id: 'explore',
      label: 'Explore Expert Plans',
      icon: Layers,
      onClick: () => setPhoneTab('Plans'),
    },
    {
      id: 'follow',
      label: 'Follow Trainer Programs',
      icon: Users,
      onClick: () => setPhoneTab('Members'),
    },
    {
      id: 'track',
      label: 'Track Plan Adoption',
      icon: ChartNoAxesColumnIncreasing,
      onClick: () => setPhoneTab('Progress'),
    },
    {
      id: 'coaching',
      label: 'Get Personal Coaching',
      icon: CalendarCheck,
      onClick: () => setIsConnectOpen(true),
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="coaches-trainers"
      className="relative py-20 lg:py-24 bg-[#FAFCFA] border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Subtle Decorative Pale-Green Sweeps */}
      <svg
        aria-hidden="true"
        viewBox="0 0 380 340"
        fill="none"
        className="pointer-events-none absolute top-4 left-0 w-[260px] sm:w-[340px] h-auto text-[#43B52B]"
      >
        <circle cx="90" cy="140" r="145" fill="currentColor" fillOpacity="0.11" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 420 380"
        fill="none"
        className="pointer-events-none absolute top-10 right-0 w-[260px] sm:w-[340px] h-auto text-[#43B52B]"
      >
        <path
          d="M420 20C325 32 230 96 205 185C180 275 265 348 420 370V20Z"
          fill="currentColor"
          fillOpacity="0.09"
        />
      </svg>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Multi-Column Coaches & Trainers Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* LEFT: Female Coach Portrait Card */}
          <div
            className={`md:col-span-5 xl:col-span-3 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="relative mx-auto max-w-[300px] xl:max-w-none rounded-[28px] overflow-hidden bg-[#E8EFE8] border border-[#E7E8E9] shadow-[0_22px_50px_-16px_rgba(25,29,27,0.16)] aspect-[3/4]">
              <img
                src="/assets/images/coach_female_trainer_1796128943729.jpg"
                alt="Smiling certified fitness coach with whistle lanyard in studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* CENTER-LEFT: Editorial Copy, Eyebrow, Headline & 4 Highlight Pillars */}
          <div
            className={`md:col-span-7 xl:col-span-4 text-left space-y-5 transition-all duration-700 delay-75 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="inline-flex items-center gap-2.5">
              <Award className="w-4 h-4 text-[#43B52B] stroke-[2.3] shrink-0" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.2em] uppercase text-[#191D1B]">
                TRAINER-LED FITNESS
              </span>
              <span className="w-8 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-[#43B52B] tracking-tight">
                Coaches &amp; Trainers
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight leading-[1.08] text-[#191D1B] text-balance">
                Train with Experts.
                <br />
                <span className="text-[#43B52B]">Go Beyond Your Limits.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-[#5F6368] leading-relaxed">
              Discover workout plans from professional coaches and trainers. Follow expert programs, track your progress and get personalised coaching when you&apos;re ready.
            </p>

            {/* 4 Mini Feature Pillars */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-0 sm:divide-x sm:divide-[#DCE1DD]">
              {featureHighlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className={`group flex flex-col items-center text-center gap-2 px-2 py-1.5 rounded-xl hover:bg-[#F2FAEF] transition-colors cursor-pointer ${
                      idx === 0 ? 'sm:pl-1' : ''
                    }`}
                  >
                    <Icon
                      className="w-5 h-5 sm:w-6 sm:h-6 text-[#43B52B] stroke-[2.1] transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="text-[11.5px] font-bold text-[#191D1B] leading-snug">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER-RIGHT: Interactive Coach Arjun Phone Mockup */}
          <div className="md:col-span-7 xl:col-span-3 flex justify-center">
            <CoachPhoneMockup
              isVisible={isVisible}
              activeTab={phoneTab}
              onTabChange={setPhoneTab}
              onFollowPlan={handleFollowPlan}
              onNavigateView={handleNavigateView}
            />
          </div>

          {/* FAR-RIGHT: Conversion Card + Connect CTA Button */}
          <div
            className={`md:col-span-5 xl:col-span-2 flex flex-col gap-4 transition-all duration-700 delay-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="rounded-[24px] bg-[#F2FAEF] border border-[#DCECD6] p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(25,29,27,0.12)] space-y-3 text-left">
              <div className="flex items-start gap-2.5">
                <Crown
                  className="w-7 h-7 text-[#43B52B] stroke-[2.2] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-extrabold text-[#191D1B] leading-tight tracking-tight">
                  Take Your Training Further
                </h3>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#5F6368] leading-relaxed">
                You&apos;ve followed the plan. Now get personalised guidance from your trainer.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsConnectOpen(true)}
              className="w-full px-5 py-4 rounded-2xl bg-gradient-to-b from-[#4FC935] to-[#2F951E] hover:from-[#43B52B] hover:to-[#278117] active:scale-[0.98] text-white text-xs sm:text-[13px] font-extrabold tracking-wide uppercase shadow-[0_14px_30px_-8px_rgba(67,181,43,0.48)] transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Connect With Your Trainer</span>
              <ArrowRight
                className="w-4 h-4 stroke-[2.6] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Bottom Horizontal How It Works Band */}
        <div
          className={`mt-12 rounded-[28px] bg-[#F2FAEF] border border-[#DCECD6] px-5 py-7 sm:px-8 sm:py-8 lg:px-10 shadow-[0_18px_45px_-22px_rgba(25,29,27,0.12)] transition-all duration-700 delay-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="flex flex-col xl:flex-row xl:items-center gap-6">
            {/* Left Title Block */}
            <div className="xl:pr-6 xl:border-r xl:border-[#DCECD6] shrink-0 text-left">
              <span className="block text-[10.5px] font-extrabold tracking-[0.2em] uppercase text-[#43B52B] mb-1">
                Coaching Journey
              </span>
              <h3 className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-[1.1] text-[#191D1B]">
                How It
                <br className="hidden xl:block" /> Works
              </h3>
            </div>

            {/* 4 Steps Grid */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeWorkflowId === step.id;
                return (
                  <div key={step.id} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleWorkflowStepClick(step.id)}
                      onMouseEnter={() => setActiveWorkflowId(step.id)}
                      className={`group flex-1 text-left p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                        isActive
                          ? 'bg-white border-[#43B52B]/45 shadow-[0_10px_24px_-12px_rgba(67,181,43,0.28)]'
                          : 'bg-white/65 border-transparent hover:bg-white hover:border-[#DCECD6]'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          isActive
                            ? 'bg-[#43B52B]/14 border-[#43B52B]/35 text-[#2F951E]'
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
                      </div>
                    </button>

                    {index < HOW_IT_WORKS_STEPS.length - 1 && (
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

      {/* 1-to-1 Coaching Request Modal */}
      <ConnectTrainerModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
      />
    </section>
  );
};
