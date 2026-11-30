import React from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  FileText,
  AlertTriangle,
  Lock,
  Activity,
  Scale,
  HeartPulse,
  CheckCircle2,
} from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { SiteFooter } from '../../components/common/SiteFooter';

export type LegalPageType = 'privacy' | 'terms' | 'safety';

interface LegalSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalDocumentConfig {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  lastUpdated: string;
  icon: React.ComponentType<{ className?: string }>;
  highlights: { title: string; description: string }[];
  callout?: {
    title: string;
    body: string;
  };
  sections: LegalSectionBlock[];
}

const LEGAL_DOCUMENTS: Record<LegalPageType, LegalDocumentConfig> = {
  privacy: {
    eyebrow: 'PRIVACY & DATA PROTECTION',
    titlePrefix: 'Privacy',
    titleAccent: 'Policy.',
    subtitle:
      'How GOQii WorkoutStudio collects, uses, and protects your personal profile, workout history, and training preferences.',
    lastUpdated: 'November 30, 2026',
    icon: ShieldCheck,
    highlights: [
      {
        title: 'Goal-Focused Personalisation',
        description: 'Your inputs are used strictly to tailor workout programs, sets, and rest intervals.',
      },
      {
        title: 'No Unsolicited Ad Selling',
        description: 'We never sell or rent your workout history, body metrics, or personal details.',
      },
      {
        title: 'User Control First',
        description: 'Review, edit, or reset your training profile and history at any time.',
      },
    ],
    sections: [
      {
        id: 'information-we-collect',
        heading: '1. Information We Collect',
        paragraphs: [
          'When you build a personalised workout plan or use WorkoutStudio, we collect only the information needed to generate structured training blocks and track your consistency.',
        ],
        bullets: [
          'Profile details such as your display name, age range, fitness goal, and experience level.',
          'Training preferences including equipment availability, preferred session duration, weekly schedule, and any optional joint or mobility focus notes you enter.',
          'Activity records such as completed workouts, sets, repetitions, session durations, and post-workout feedback.',
        ],
      },
      {
        id: 'how-we-use-data',
        heading: '2. How We Use Your Information',
        paragraphs: [
          'We process your information to operate, personalise, and improve your training experience across WorkoutStudio web and mobile apps.',
        ],
        bullets: [
          'Matching exercises, volume, and rest timing to your equipment and goals.',
          'Displaying workout streaks, weekly activity bars, program completion rings, and milestone achievements.',
          'Maintaining platform reliability, preventing abuse, and responding to customer support inquiries.',
        ],
      },
      {
        id: 'storage-and-security',
        heading: '3. Data Storage & Security Safeguards',
        paragraphs: [
          'We apply administrative, technical, and physical safeguards designed to protect your account and workout logs against unauthorised access, alteration, or disclosure.',
          'On web previews, active preferences and sample workout progress may also be stored locally in your browser so your training block persists smoothly across reloads.',
        ],
      },
      {
        id: 'sharing-and-retention',
        heading: '4. Sharing & Data Retention',
        paragraphs: [
          'We do not sell your personal information. Data is shared only with essential service providers operating under confidentiality obligations or when required to comply with applicable law.',
          'You may update your training profile, clear local session records, or request account deletion at any time.',
        ],
      },
      {
        id: 'contact-privacy',
        heading: '5. Questions & Privacy Contact',
        paragraphs: [
          'If you have questions about this Privacy Policy or how WorkoutStudio handles your fitness records, reach out to our privacy support team through the official GOQii WorkoutStudio support channels.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'SERVICE AGREEMENT',
    titlePrefix: 'Terms of',
    titleAccent: 'Service.',
    subtitle:
      'The rules, responsibilities, and platform guidelines governing your use of GOQii WorkoutStudio across web and mobile.',
    lastUpdated: 'November 30, 2026',
    icon: FileText,
    highlights: [
      {
        title: 'Personal Training Use',
        description: 'Programs and guided videos are licensed for your personal, non-commercial fitness training.',
      },
      {
        title: 'Transparent Membership',
        description: 'Start free with core workouts; any optional upgrades clearly display billing terms upfront.',
      },
      {
        title: 'Respectful Community',
        description: 'Arena challenges and leaderboards rely on fair participation and respectful conduct.',
      },
    ],
    sections: [
      {
        id: 'acceptance-of-terms',
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing or using GOQii WorkoutStudio (website, progressive web tools, or mobile applications), you agree to be bound by these Terms of Service and our Privacy Policy.',
          'If you do not agree with any part of these terms, please discontinue using the platform.',
        ],
      },
      {
        id: 'eligibility-and-accounts',
        heading: '2. Eligibility & Account Responsibility',
        paragraphs: [
          'You must be at least 16 years old (or the age of majority in your jurisdiction, or have verifiable parental consent) to create a profile or participate in structured training plans.',
        ],
        bullets: [
          'Provide accurate fitness profile inputs so recommended workloads stay appropriate.',
          'Keep your account credentials confidential and notify us promptly of any unauthorised use.',
          'Do not misuse automated requests, scrape exercise libraries, or disrupt service availability.',
        ],
      },
      {
        id: 'intellectual-property',
        heading: '3. Content & Intellectual Property',
        paragraphs: [
          'All workout curricula, exercise demonstration videos, visual interfaces, trademarks, and brand assets on WorkoutStudio belong to GOQii WorkoutStudio or its licensors.',
          'You are granted a limited, non-exclusive, non-transferable license to view and follow guided sessions strictly for personal health and fitness.',
        ],
      },
      {
        id: 'service-updates',
        heading: '4. Program Updates & Availability',
        paragraphs: [
          'We continually refine workout templates, video guidance, and analytics tools. Features may be updated, paused, or improved over time without prior notice.',
        ],
      },
      {
        id: 'limitation-of-liability',
        heading: '5. Disclaimers & Limitation of Liability',
        paragraphs: [
          'WorkoutStudio is provided on an "as is" and "as available" basis. To the fullest extent permitted by law, GOQii WorkoutStudio disclaims implied warranties and is not liable for indirect or incidental damages arising from your training activities.',
        ],
      },
    ],
  },
  safety: {
    eyebrow: 'TRAINING GUIDANCE & HEALTH NOTICE',
    titlePrefix: 'Exercise Safety',
    titleAccent: 'Disclaimer.',
    subtitle:
      'Important health, injury-prevention, and medical clearance guidance to read before beginning any workout program.',
    lastUpdated: 'November 30, 2026',
    icon: AlertTriangle,
    highlights: [
      {
        title: 'Not Medical Advice',
        description: 'WorkoutStudio offers educational training guidance and never diagnoses or treats medical conditions.',
      },
      {
        title: 'Listen to Your Body',
        description: 'Stop immediately if you feel sharp pain, dizziness, chest tightness, or shortness of breath.',
      },
      {
        title: 'Consult a Physician',
        description: 'Seek medical clearance if you have pre-existing injuries, cardiovascular issues, or chronic pain.',
      },
    ],
    callout: {
      title: 'Medical Clearance Reminder',
      body: 'WorkoutStudio is a general fitness and training guidance platform. We do not provide medical diagnosis, clinical rehabilitation, or guaranteed health outcomes. Always consult a qualified physician or physical therapist before starting a new exercise regimen.',
    },
    sections: [
      {
        id: 'not-medical-advice',
        heading: '1. Educational & Fitness Purpose Only',
        paragraphs: [
          'All workout plans, movement demonstrations, rep ranges, intensity recommendations, and nutrition or recovery tips provided through GOQii WorkoutStudio are intended strictly for general educational and fitness purposes.',
          'Nothing on this platform creates a doctor-patient or therapist-client relationship.',
        ],
      },
      {
        id: 'physician-consultation',
        heading: '2. Consult Your Healthcare Provider',
        paragraphs: [
          'Before starting any strength, cardio, mobility, or conditioning protocol—especially if you select joint-sensitive or senior-friendly options—consult a licensed healthcare professional if you have:',
        ],
        bullets: [
          'Cardiovascular conditions, high blood pressure, dizziness, or chest discomfort during exertion.',
          'Recent surgeries, bone/joint disorders, recurring back or knee pain, or neurological conditions.',
          'Pregnancy, post-natal recovery considerations, or prolonged physical inactivity.',
        ],
      },
      {
        id: 'safe-training-practices',
        heading: '3. Safe Execution & Environment Checklist',
        paragraphs: [
          'Every exercise involves inherent physical risk. Follow these fundamentals during every session:',
        ],
        bullets: [
          'Warm up adequately and prioritise controlled technique over heavier weights or speed.',
          'Verify dumbbells, resistance bands, benches, and floor mats are stable and placed on a clear surface.',
          'Scale down load, range of motion, or session volume whenever fatigue compromises form.',
        ],
      },
      {
        id: 'assumption-of-risk',
        heading: '4. Voluntary Assumption of Risk',
        paragraphs: [
          'By participating in any WorkoutStudio guided session or program, you confirm that you do so voluntarily, assume full responsibility for monitoring your physical limits, and will stop exercising immediately and seek medical help if adverse symptoms occur.',
        ],
      },
    ],
  },
};

interface LegalPageProps {
  page: LegalPageType;
}

export const LegalPage: React.FC<LegalPageProps> = ({ page }) => {
  const { setCurrentView, setIsOnboardingOpen } = useWorkout();
  const doc = LEGAL_DOCUMENTS[page];
  const HeaderIcon = doc.icon;

  const tabs: { id: LegalPageType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'privacy', label: 'Privacy Policy', icon: Lock },
    { id: 'terms', label: 'Terms of Service', icon: Scale },
    { id: 'safety', label: 'Exercise Safety Disclaimer', icon: HeartPulse },
  ];

  const handleBackHome = () => {
    setCurrentView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAFCFA] flex flex-col">
      <main className="relative flex-1 pt-24 sm:pt-28 pb-20 overflow-hidden">
        {/* Subtle Pale-Green Decorative Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-gradient-to-bl from-[#43B52B]/14 via-[#43B52B]/5 to-transparent blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 -left-24 w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-[#43B52B]/10 via-[#43B52B]/3 to-transparent blur-2xl"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Breadcrumb + Legal Document Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBackHome}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#191D1B] hover:text-[#43B52B] transition-colors cursor-pointer self-start"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to WorkoutStudio Home</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const TabIcon = tab.icon;
                const active = tab.id === page;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setCurrentView(tab.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#43B52B] text-white shadow-sm shadow-[#43B52B]/25'
                        : 'bg-white text-[#5F6368] hover:text-[#191D1B] border border-[#E7E8E9]'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hero Title Block */}
          <div className="rounded-[28px] bg-white border border-[#E7E8E9] shadow-[0_18px_45px_-18px_rgba(16,24,40,0.1)] p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-3">
                  <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#191D1B]">
                    {doc.eyebrow}
                  </span>
                  <span className="w-9 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.08] text-[#191D1B]">
                  {doc.titlePrefix}{' '}
                  <span className="text-[#43B52B]">{doc.titleAccent}</span>
                </h1>

                <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed">
                  {doc.subtitle}
                </p>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-[#43B52B]/12 text-[#43B52B] flex items-center justify-center shrink-0">
                <HeaderIcon className="w-6 h-6" />
              </div>
            </div>

            <div className="pt-2 border-t border-[#E7E8E9] flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373]">
              <span>Last updated: <strong className="text-[#191D1B]">{doc.lastUpdated}</strong></span>
              <span>Applies to GOQii WorkoutStudio Web &amp; Mobile</span>
            </div>

            {/* 3 Quick Key Takeaways */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {doc.highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-[#F4FAF0] border border-[#43B52B]/20 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#191D1B]">
                    <CheckCircle2 className="w-4 h-4 text-[#43B52B] shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlighted Safety Callout (for Exercise Safety Disclaimer) */}
          {doc.callout && (
            <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-5 sm:p-6 flex items-start gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-extrabold text-amber-950 uppercase tracking-wide">
                  {doc.callout.title}
                </h2>
                <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                  {doc.callout.body}
                </p>
              </div>
            </div>
          )}

          {/* Document Body Sections */}
          <div className="rounded-[28px] bg-white border border-[#E7E8E9] shadow-[0_18px_45px_-18px_rgba(16,24,40,0.08)] p-6 sm:p-10 space-y-8">
            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="space-y-3 border-b border-[#E7E8E9] last:border-b-0 pb-7 last:pb-0">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#191D1B] tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm text-[#5F6368] leading-relaxed">
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#202124] leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#43B52B] shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Bottom CTA inside Legal Page */}
            <div className="pt-4 border-t border-[#E7E8E9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-[#5F6368]">
                Ready to start training with a plan built around your goals?
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleBackHome}
                  className="px-5 py-2.5 rounded-full border border-[#E7E8E9] hover:border-[#191D1B] text-xs font-bold text-[#191D1B] transition-colors cursor-pointer"
                >
                  Back to Home
                </button>
                <button
                  type="button"
                  onClick={() => setIsOnboardingOpen(true)}
                  className="px-6 py-2.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-xs font-bold text-white shadow-sm transition-all cursor-pointer"
                >
                  Create My Workout Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};
