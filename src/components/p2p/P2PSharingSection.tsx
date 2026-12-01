import React, { useEffect, useRef, useState } from 'react';
import {
  ChartNoAxesColumnIncreasing,
  ClipboardCheck,
  Share2,
  Users,
} from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { AppView } from '../../types';
import { P2PSharedPhoneMockup } from './P2PSharedPhoneMockup';

export const P2PSharingSection: React.FC = () => {
  const { setCurrentView, setIsOnboardingOpen, addToast } = useWorkout();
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

  const handleShareInvite = () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.origin : 'https://workoutstudio.app';
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`${shareUrl}/?invite=p2p-strength-builder`).catch(() => {
        // Clipboard permission optional
      });
    }
    addToast(
      'success',
      'Workout Invite Ready',
      'Shareable P2P workout plan link copied to your clipboard.'
    );
  };

  const p2pHighlights = [
    {
      id: 'create',
      label: 'Create Your Plan',
      icon: ClipboardCheck,
      onClick: () => setIsOnboardingOpen(true),
    },
    {
      id: 'share',
      label: 'Share With Friends',
      icon: Share2,
      onClick: handleShareInvite,
    },
    {
      id: 'follow',
      label: 'Follow Progress',
      icon: ChartNoAxesColumnIncreasing,
      onClick: () => handleNavigateView('stats'),
    },
    {
      id: 'motivate',
      label: 'Stay Motivated',
      icon: Users,
      onClick: () => handleNavigateView('arena'),
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="p2p-sharing"
      className="relative pt-20 pb-10 lg:pt-24 lg:pb-12 bg-white overflow-hidden"
    >
      {/* Subtle Top-Left Pale-Green Accent Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 540 420"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 w-[340px] sm:w-[460px] h-auto text-[#43B52B]"
      >
        <path
          d="M0 0H320C270 155 170 295 0 385V0Z"
          fill="currentColor"
          fillOpacity="0.11"
        />
      </svg>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div
          className={`max-w-2xl mx-auto text-center space-y-3.5 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="inline-flex items-center justify-center gap-3">
            <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#191D1B]">
              YOUR WORKOUT CIRCLE
            </span>
            <span className="w-10 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight leading-[1.08] text-[#191D1B] text-balance">
            Train Together. <span className="text-[#43B52B]">Share Progress.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed">
            Create, share and follow workout plans with your friends and workout partners.
          </p>
        </div>

        {/* Main 3-Part Responsive Grid: Photo Card + Editorial Copy & Highlights + Live P2P Phone */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[1.06fr_1.18fr_0.92fr] gap-8 sm:gap-10 lg:gap-8 items-center">
          {/* LEFT: Gym Partners Photograph Card */}
          <div
            className={`relative transition-all duration-700 delay-75 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="relative rounded-[28px] overflow-hidden bg-[#F4FAF0] border border-[#E7E8E9] shadow-[0_22px_50px_-16px_rgba(25,29,27,0.16)] aspect-[4/3]">
              <img
                src="/assets/images/p2p_training_partners_1796127516281.jpg"
                alt="Two workout partners smiling while sharing a workout plan on their phone"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[center_18%]"
              />
            </div>
          </div>

          {/* CENTER: Kicker, Headline, Copy & 4 Mini Feature Icons */}
          <div
            className={`space-y-5 transition-all duration-700 delay-100 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="inline-flex items-center gap-2.5">
              <Users className="w-4 h-4 text-[#43B52B] stroke-[2.4] shrink-0" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] uppercase text-[#191D1B]">
                Player-to-Player (P2P)
              </span>
              <span className="w-8 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-[1.12] text-[#191D1B] text-balance">
              Your Plan. Your Friends.
              <br />
              Your Progress.
            </h3>

            <p className="text-sm sm:text-[15px] text-[#5F6368] leading-relaxed max-w-[460px]">
              Create your own workout plan, share it with friends and workout partners, and follow each other&apos;s fitness journey.
            </p>

            {/* 4 Mini Feature Strip with Subtle Vertical Hairline Dividers */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-y-5 sm:gap-y-0 sm:divide-x sm:divide-[#DCE1DD]">
              {p2pHighlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className={`group flex flex-col items-center text-center gap-2 px-2.5 py-1 rounded-xl hover:bg-[#F4FAF0] transition-colors cursor-pointer ${
                      idx === 0 ? 'sm:pl-1' : ''
                    }`}
                  >
                    <Icon
                      className="w-6 h-6 text-[#43B52B] stroke-[2.1] transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold text-[#191D1B] leading-snug">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive Shared Workout Plan Smartphone Mockup */}
          <P2PSharedPhoneMockup
            isVisible={isVisible}
            onShareInvite={handleShareInvite}
            onNavigateView={handleNavigateView}
          />
        </div>
      </div>
    </section>
  );
};
