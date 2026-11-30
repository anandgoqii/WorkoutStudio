import React, { useEffect, useMemo } from 'react';
import { ArrowRight, ExternalLink, Smartphone, X } from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';

const APP_STORE_URL = 'https://apps.apple.com/us/search?term=WorkoutStudio';
const GOOGLE_PLAY_URL = 'https://play.google.com/store/search?q=WorkoutStudio&c=apps';

export const GetAppModal: React.FC = () => {
  const { isGetAppModalOpen, setIsGetAppModalOpen, setIsOnboardingOpen } = useWorkout();

  const detectedPlatform = useMemo<'ios' | 'android' | 'other'>(() => {
    if (typeof navigator === 'undefined') return 'other';
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return 'other';
  }, []);

  useEffect(() => {
    if (!isGetAppModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsGetAppModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGetAppModalOpen, setIsGetAppModalOpen]);

  if (!isGetAppModalOpen) return null;

  const handleBuildOnWeb = () => {
    setIsGetAppModalOpen(false);
    setIsOnboardingOpen(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="get-app-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191D1B]/65 backdrop-blur-sm"
      onClick={() => setIsGetAppModalOpen(false)}
    >
      <div
        className="relative w-full max-w-md rounded-[28px] bg-white border border-[#E7E8E9] shadow-[0_32px_64px_-16px_rgba(25,29,27,0.35)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Top Pale-Green Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#43B52B] via-[#5CD141] to-[#2F951E]" />

        <div className="p-6 sm:p-8">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#43B52B]/12 text-[#43B52B] flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#43B52B]">
                  START FREE
                </div>
                <h3
                  id="get-app-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-[#191D1B] tracking-tight leading-tight mt-0.5"
                >
                  Get Workout<span className="text-[#43B52B]">Studio</span>
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsGetAppModalOpen(false)}
              aria-label="Close download modal"
              className="p-2 rounded-full text-[#737373] hover:text-[#191D1B] hover:bg-[#F5F6F7] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-[#737373] leading-relaxed mt-4">
            Download the WorkoutStudio app for free on iOS or Android to unlock your personalised plan, guided sessions, and progress tracking.
          </p>

          {/* Store Options */}
          <div className="mt-6 space-y-3">
            {/* Apple App Store */}
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between gap-4 w-full px-5 py-4 rounded-2xl bg-[#191D1B] hover:bg-black text-white transition-all duration-200 shadow-sm hover:shadow-lg ${
                detectedPlatform === 'ios' ? 'ring-2 ring-[#43B52B]' : ''
              }`}
            >
              <div className="flex items-center gap-3.5">
                {/* Apple Logo SVG */}
                <svg className="w-7 h-7 fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94.99-3.07-.96.04-2.12.64-2.81 1.45-.61.71-1.15 1.86-1.01 2.96 1.07.08 2.16-.53 2.83-1.34" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] font-medium text-white/70 uppercase tracking-wider leading-none">
                    Download on the
                  </div>
                  <div className="text-base font-extrabold tracking-tight leading-tight mt-1">
                    App Store
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-[#43B52B]">
                {detectedPlatform === 'ios' && (
                  <span className="text-[10px] uppercase tracking-wider">For iPhone</span>
                )}
                <ExternalLink
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>

            {/* Google Play */}
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between gap-4 w-full px-5 py-4 rounded-2xl bg-[#191D1B] hover:bg-black text-white transition-all duration-200 shadow-sm hover:shadow-lg ${
                detectedPlatform === 'android' ? 'ring-2 ring-[#43B52B]' : ''
              }`}
            >
              <div className="flex items-center gap-3.5">
                {/* Google Play Triangle SVG */}
                <svg className="w-7 h-7 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#43B52B" d="M3.6 2.3c-.4.4-.6 1-.6 1.7v16c0 .7.2 1.3.6 1.7l.1.1 9-9v-.2l-9-9-.1.1z" />
                  <path fill="#FFD146" d="M15.7 15.1l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1-.1z" />
                  <path fill="#FF5A5F" d="M15.8 15l-3.1-3.1-9 9c.3.4.9.4 1.6 0l10.5-5.9z" />
                  <path fill="#38BDF8" d="M15.8 9L5.3 3.1C4.6 2.7 4 2.7 3.7 3.1l9 9 3.1-3.1z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] font-medium text-white/70 uppercase tracking-wider leading-none">
                    Get it on
                  </div>
                  <div className="text-base font-extrabold tracking-tight leading-tight mt-1">
                    Google Play
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-[#43B52B]">
                {detectedPlatform === 'android' && (
                  <span className="text-[10px] uppercase tracking-wider">For Android</span>
                )}
                <ExternalLink
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>
          </div>

          {/* Web Onboarding Alternative */}
          <div className="mt-6 pt-5 border-t border-[#E7E8E9] text-center">
            <button
              type="button"
              onClick={handleBuildOnWeb}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#43B52B] hover:text-[#2F951E] transition-colors cursor-pointer group"
            >
              <span>Or build your workout plan right here on the web</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
