import React, { useState, useEffect, useRef } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { Menu, X, Sparkles, RotateCcw } from 'lucide-react';

const PRIMARY_LOGO_URL = 'https://appcdn.goqii.com/storeimg/96622_1796043934.png';
const FALLBACK_LOGO_URL = '/assets/images/workoutstudio_logo.png';

const LANDING_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'programs', label: 'Programs', href: '#programs' },
  { id: 'track-progress', label: 'Progress', href: '#track-progress' },
  { id: 'p2p-sharing', label: 'Train Together', href: '#p2p-sharing' },
] as const;

export const Header: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    setIsOnboardingOpen,
    setIsGetAppModalOpen,
    setIsProfileOpen,
    user,
    resetAllData,
  } = useWorkout();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [logoSrc, setLogoSrc] = useState(PRIMARY_LOGO_URL);
  const lastScrollY = useRef(0);

  const isPublicView =
    currentView === 'landing' ||
    currentView === 'privacy' ||
    currentView === 'terms' ||
    currentView === 'safety';
  const isAppView = !isPublicView;

  const handlePublicSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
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

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY.current;

      if (currentY <= 30) {
        setIsHiddenOnScroll(false);
      } else if (delta > 6) {
        setIsHiddenOnScroll(true);
        setMobileMenuOpen(false);
      } else if (delta < -6) {
        setIsHiddenOnScroll(false);
      }

      if (currentView === 'landing') {
        const scrollMarker = currentY + window.innerHeight * 0.35;
        let currentActive = 'home';
        for (const item of LANDING_NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= scrollMarker) {
            currentActive = item.id;
          }
        }
        setActiveSection(currentActive);
      }

      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const shouldHideOnScroll = !isAppView && isHiddenOnScroll;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 transition-all duration-300 ease-out ${
        shouldHideOnScroll
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-7 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-5 lg:gap-6 rounded-full bg-white/95 backdrop-blur-md border border-[#E7E8E9] shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
        {/* Zone 1: Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              setCurrentView('landing');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="WorkoutStudio Home"
            className="flex items-center text-left group cursor-pointer focus:outline-none"
          >
            <img
              src={logoSrc}
              alt="WorkoutStudio"
              referrerPolicy="no-referrer"
              onError={() => {
                if (logoSrc !== FALLBACK_LOGO_URL) {
                  setLogoSrc(FALLBACK_LOGO_URL);
                }
              }}
              className="h-7 sm:h-8 lg:h-9 w-auto object-contain"
            />
          </button>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-7 text-xs lg:text-sm font-semibold text-[#858585]">
          {!isAppView ? (
            <>
              {LANDING_NAV_ITEMS.map((item) => {
                const isActive = currentView === 'landing' && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handlePublicSectionClick(e, item.id)}
                    className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#191D1B] font-bold'
                        : 'hover:text-[#191D1B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#43B52B] rounded-full" />
                    )}
                  </a>
                );
              })}
            </>
          ) : (
            <>
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'dashboard' ? 'text-[#43B52B] font-semibold' : 'hover:text-[#202124]'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('plans')}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'plans' ? 'text-[#43B52B] font-semibold' : 'hover:text-[#202124]'
                }`}
              >
                Plans
              </button>
              <button
                onClick={() => setIsOnboardingOpen(true)}
                className="text-[#43B52B] hover:text-[#2F951E] font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Builder</span>
              </button>
              <button
                onClick={() => setCurrentView('stats')}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'stats' ? 'text-[#43B52B] font-semibold' : 'hover:text-[#202124]'
                }`}
              >
                Analytics
              </button>
              <button
                onClick={() => setCurrentView('arena')}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'arena' ? 'text-[#43B52B] font-semibold' : 'hover:text-[#202124]'
                }`}
              >
                Arena
              </button>
            </>
          )}
        </nav>

        {/* Zone 3: Primary Action CTA & Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {!isAppView ? (
            <>
              {/* Start Free Button */}
              <button
                onClick={() => setIsGetAppModalOpen(true)}
                className="flex items-center gap-1.5 px-4 sm:px-6 py-2 sm:py-2.5 text-xs font-bold text-white bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] rounded-full shadow-sm hover:shadow-md hover:shadow-[#43B52B]/30 transition-all whitespace-nowrap cursor-pointer"
              >
                <span>Start Free</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={resetAllData}
                title="Restart / Reset demo data"
                className="p-2 text-[#858585] hover:text-[#202124] hover:bg-[#F5F6F7] rounded-lg transition-colors cursor-pointer hidden sm:flex items-center gap-1 text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="text-[11px] font-medium">Restart</span>
              </button>

              <button
                onClick={() => setIsProfileOpen(true)}
                className="flex items-center gap-2 p-1.5 pl-2.5 bg-[#F5F6F7] hover:bg-[#E7E8E9] rounded-full transition-colors cursor-pointer text-left"
              >
                <div className="hidden sm:block text-right">
                  <div className="text-xs font-bold text-[#202124] leading-tight truncate max-w-[100px]">
                    {user.name.split(' ')[0]}
                  </div>
                  <div className="text-[10px] text-[#43B52B] font-medium leading-tight">
                    {user.fitnessGoal}
                  </div>
                </div>
                <img
                  src={user.avatar}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-[#43B52B]/30"
                />
              </button>
            </>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#202124] hover:bg-[#F5F6F7] rounded-full cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 bg-white/95 backdrop-blur-md border border-[#E7E8E9] rounded-3xl px-4 pt-3 pb-5 space-y-3 shadow-xl">
          {!isAppView ? (
            <div className="flex flex-col gap-2 text-sm font-medium text-[#202124]">
              {LANDING_NAV_ITEMS.map((item) => {
                const isActive = currentView === 'landing' && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handlePublicSectionClick(e, item.id)}
                    className={`py-2 px-3 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#43B52B]/10 text-[#191D1B] font-bold'
                        : 'hover:bg-[#F5F6F7]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-2 border-t border-[#E7E8E9] flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsGetAppModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-xs font-bold text-white bg-[#43B52B] rounded-full"
                >
                  Start Free
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 text-sm font-medium text-[#202124]">
              <button
                onClick={() => {
                  setCurrentView('dashboard');
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 text-left rounded-lg ${
                  currentView === 'dashboard' ? 'bg-[#43B52B]/10 text-[#43B52B] font-semibold' : 'hover:bg-[#F5F6F7]'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  setCurrentView('plans');
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 text-left rounded-lg ${
                  currentView === 'plans' ? 'bg-[#43B52B]/10 text-[#43B52B] font-semibold' : 'hover:bg-[#F5F6F7]'
                }`}
              >
                Plans
              </button>
              <button
                onClick={() => {
                  setCurrentView('stats');
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 text-left rounded-lg ${
                  currentView === 'stats' ? 'bg-[#43B52B]/10 text-[#43B52B] font-semibold' : 'hover:bg-[#F5F6F7]'
                }`}
              >
                Stats & Analytics
              </button>
              <button
                onClick={() => {
                  setCurrentView('arena');
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 text-left rounded-lg ${
                  currentView === 'arena' ? 'bg-[#43B52B]/10 text-[#43B52B] font-semibold' : 'hover:bg-[#F5F6F7]'
                }`}
              >
                Arena Community
              </button>
              <div className="pt-2 border-t border-[#E7E8E9] flex items-center justify-between">
                <button
                  onClick={() => {
                    setCurrentView('landing');
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-[#858585] hover:text-[#202124]"
                >
                  View Marketing Page
                </button>
                <button
                  onClick={() => {
                    resetAllData();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-rose-600 hover:text-rose-700"
                >
                  Reset Demo
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
