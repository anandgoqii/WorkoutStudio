import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { AppView } from '../../types';

const PRIMARY_LOGO_URL = 'https://appcdn.goqii.com/storeimg/96622_1796043934.png';
const FALLBACK_LOGO_URL = '/assets/images/workoutstudio_logo.png';

const FOOTER_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'programs', label: 'Programs', href: '#programs' },
  { id: 'track-progress', label: 'Progress', href: '#track-progress' },
  { id: 'p2p-sharing', label: 'Train Together', href: '#p2p-sharing' },
] as const;

export const SiteFooter: React.FC = () => {
  const { currentView, setCurrentView, setIsGetAppModalOpen } = useWorkout();
  const [footerLogoSrc, setFooterLogoSrc] = useState(PRIMARY_LOGO_URL);

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (currentView !== 'landing') {
      e.preventDefault();
      setCurrentView('landing');
      window.setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  };

  const handleOpenLegalPage = (view: Extract<AppView, 'privacy' | 'terms' | 'safety'>) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="about" className="py-12 bg-white border-t border-[#E7E8E9] text-xs text-[#858585]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E7E8E9]">
          <a
            href="#home"
            onClick={(e) => handleSectionLink(e, 'home')}
            aria-label="WorkoutStudio Home"
            className="inline-flex items-center shrink-0"
          >
            <img
              src={footerLogoSrc}
              alt="WorkoutStudio"
              referrerPolicy="no-referrer"
              onError={() => {
                if (footerLogoSrc !== FALLBACK_LOGO_URL) {
                  setFooterLogoSrc(FALLBACK_LOGO_URL);
                }
              }}
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm font-semibold text-[#858585]"
          >
            {FOOTER_NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleSectionLink(e, item.id)}
                className={`transition-colors whitespace-nowrap ${
                  idx === 0 && currentView === 'landing'
                    ? 'text-[#191D1B] font-bold hover:text-[#43B52B]'
                    : 'hover:text-[#191D1B]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsGetAppModalOpen(true)}
            className="px-6 py-2.5 text-xs font-bold text-white bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] rounded-full shadow-sm hover:shadow-md hover:shadow-[#43B52B]/30 transition-all whitespace-nowrap cursor-pointer shrink-0"
          >
            Start Free
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} WorkoutStudio. All rights reserved. Train smarter. Get stronger. Your way.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1.5">
            <button
              type="button"
              onClick={() => handleOpenLegalPage('privacy')}
              className={`transition-colors cursor-pointer ${
                currentView === 'privacy'
                  ? 'text-[#43B52B] font-bold underline underline-offset-4'
                  : 'hover:text-[#191D1B]'
              }`}
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleOpenLegalPage('terms')}
              className={`transition-colors cursor-pointer ${
                currentView === 'terms'
                  ? 'text-[#43B52B] font-bold underline underline-offset-4'
                  : 'hover:text-[#191D1B]'
              }`}
            >
              Terms of Service
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleOpenLegalPage('safety')}
              className={`transition-colors cursor-pointer ${
                currentView === 'safety'
                  ? 'text-[#43B52B] font-bold underline underline-offset-4'
                  : 'hover:text-[#191D1B]'
              }`}
            >
              Exercise Safety Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
