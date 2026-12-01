import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { Globe, ChevronDown, Menu, X, ArrowRight } from 'lucide-react';

const PRIMARY_LOGO_URL = 'https://appcdn.goqii.com/storeimg/96622_1796043934.png';
const FALLBACK_LOGO_URL = '/assets/images/workoutstudio_logo.png';

export const HeroNavigation: React.FC = () => {
  const { setCurrentView, setIsGetAppModalOpen } = useWorkout();

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState(PRIMARY_LOGO_URL);

  const languages = [
    { code: 'EN', label: 'English' },
    { code: 'ES', label: 'Español' },
    { code: 'FR', label: 'Français' },
    { code: 'DE', label: 'Deutsch' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E7E8E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setCurrentView('landing')}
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
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </button>
        </div>

        {/* Centre: Nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#858585]">
          <a
            href="#home"
            className="relative text-[#191D1B] font-bold py-2 transition-colors whitespace-nowrap shrink-0 group"
          >
            <span>Home</span>
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#43B52B] rounded-full" />
          </a>
          <a
            href="#features"
            className="hover:text-[#191D1B] transition-colors whitespace-nowrap shrink-0"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="hover:text-[#191D1B] transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#programs"
            className="hover:text-[#191D1B] transition-colors whitespace-nowrap shrink-0"
          >
            Programs
          </a>
          <a
            href="#track-progress"
            className="hover:text-[#191D1B] transition-colors whitespace-nowrap shrink-0"
          >
            Progress
          </a>
          <a
            href="#p2p-sharing"
            className="hover:text-[#191D1B] transition-colors whitespace-nowrap shrink-0"
          >
            Train Together
          </a>
        </nav>

        {/* Right: Language selector + Log In + Start Free */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Selector */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[#F5F6F7] text-xs font-bold text-[#191D1B] transition-colors cursor-pointer"
              aria-label="Language selector"
            >
              <Globe className="w-3.5 h-3.5 text-[#191D1B]" />
              <span>{selectedLang}</span>
              <ChevronDown className="w-3 h-3 text-[#858585]" />
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-1 w-32 bg-white border border-[#E7E8E9] rounded-2xl shadow-xl py-1.5 z-50">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setSelectedLang(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-1.5 text-xs font-semibold flex items-center justify-between cursor-pointer ${
                      selectedLang === l.code
                        ? 'text-[#43B52B] bg-[#43B52B]/5 font-bold'
                        : 'text-[#202124] hover:bg-[#F5F6F7]'
                    }`}
                  >
                    <span>{l.label}</span>
                    <span className="text-[10px] text-[#858585]">{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Log In Button */}
          <button
            onClick={() => setCurrentView('dashboard')}
            className="hidden sm:inline-flex px-5 py-2 text-xs font-bold text-[#191D1B] hover:text-[#43B52B] border border-[#E7E8E9] hover:border-[#43B52B] rounded-full transition-all whitespace-nowrap cursor-pointer shadow-sm"
          >
            Log In
          </button>

          {/* Start Free CTA */}
          <button
            onClick={() => setIsGetAppModalOpen(true)}
            className="px-6 py-2.5 text-xs font-bold text-white bg-[#43B52B] hover:bg-[#2F951E] active:scale-[0.98] rounded-full shadow-sm hover:shadow-md hover:shadow-[#43B52B]/30 transition-all whitespace-nowrap cursor-pointer"
          >
            Start Free
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#202124] hover:bg-[#F5F6F7] rounded-xl cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E7E8E9] px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <div className="flex flex-col gap-2.5 text-sm font-semibold text-[#202124]">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl bg-[#43B52B]/10 text-[#43B52B] font-bold"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#F5F6F7]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#F5F6F7]"
            >
              How It Works
            </a>
            <a
              href="#programs"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#F5F6F7]"
            >
              Programs
            </a>
            <a
              href="#track-progress"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#F5F6F7]"
            >
              Progress
            </a>
            <a
              href="#p2p-sharing"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#F5F6F7]"
            >
              Train Together
            </a>

            <div className="pt-2 border-t border-[#E7E8E9] flex flex-col gap-2">
              <button
                onClick={() => {
                  setCurrentView('dashboard');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 text-center text-xs font-bold text-[#191D1B] border border-[#E7E8E9] rounded-full"
              >
                Log In
              </button>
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
        </div>
      )}
    </header>
  );
};
