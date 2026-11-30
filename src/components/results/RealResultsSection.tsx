import React, { useEffect, useRef, useState } from 'react';
import {
  Dumbbell,
  Scale,
  Flame,
  Activity,
  Flower2,
  Zap,
  Users,
  ChartNoAxesColumnIncreasing,
  Star,
} from 'lucide-react';

interface ResultMetric {
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

interface MemberResultCard {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  imageAlt: string;
  metrics: [ResultMetric, ResultMetric];
}

const MEMBER_RESULTS: MemberResultCard[] = [
  {
    id: 'daniel',
    name: 'Daniel R.',
    role: 'Product Manager',
    quote:
      '“Finally a workout plan that fits my lifestyle. I’m stronger, more active and feel great!”',
    image: '/assets/images/result_daniel.png',
    imageAlt: 'Daniel R., WorkoutStudio member smiling after a strength session',
    metrics: [
      { value: '+42%', label: 'Strength', icon: Dumbbell },
      { value: '–6 kg', label: 'Weight', icon: Scale },
    ],
  },
  {
    id: 'emma',
    name: 'Emma L.',
    role: 'Marketing Manager',
    quote:
      '“The structured programs and guided workouts kept me consistent. I’ve never felt fitter!”',
    image: '/assets/images/result_emma.png',
    imageAlt: 'Emma L., WorkoutStudio member smiling outdoors after a workout',
    metrics: [
      { value: '–8%', label: 'Body Fat', icon: Flame },
      { value: '+32%', label: 'Stamina', icon: Activity },
    ],
  },
  {
    id: 'michael',
    name: 'Michael T.',
    role: 'Business Owner',
    quote:
      '“At 50, I feel more energetic and flexible than ever. The programs are easy to follow and really work.”',
    image: '/assets/images/result_michael.png',
    imageAlt: 'Michael T., WorkoutStudio member smiling outdoors in athletic gear',
    metrics: [
      { value: '+48%', label: 'Mobility', icon: Flower2 },
      { value: '+35%', label: 'Energy', icon: Zap },
    ],
  },
];

const COMMUNITY_HIGHLIGHTS = [
  {
    id: 'members',
    value: '50,000+',
    label: 'Active Members',
    icon: Users,
  },
  {
    id: 'consistency',
    value: '92%',
    label: 'Stay Consistent',
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    id: 'rating',
    value: '4.8/5',
    label: 'User Rating',
    icon: Star,
  },
];

export const RealResultsSection: React.FC = () => {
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

  return (
    <section
      ref={sectionRef}
      id="real-results"
      className="relative py-20 lg:py-24 bg-[#FAFCFA] border-b border-[#E7E8E9] overflow-hidden"
    >
      {/* Subtle Decorative Soft-Green Accents (Top-Right & Bottom-Left) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 420"
        fill="none"
        className="pointer-events-none absolute top-0 right-0 w-[420px] sm:w-[540px] h-auto text-[#43B52B]"
      >
        <path
          d="M600 0V420C485 375 345 315 245 215C165 135 280 28 450 0H600Z"
          fill="currentColor"
          fillOpacity="0.09"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 560 140"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-[340px] sm:w-[480px] h-auto text-[#43B52B]"
      >
        <path
          d="M0 15C140 12 240 86 420 118C475 128 525 135 560 140H0V15Z"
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
              REAL RESULTS
            </span>
            <span className="w-10 h-[2px] bg-[#43B52B] rounded-full" aria-hidden="true" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight leading-[1.08] text-[#191D1B]">
            Real People. <span className="text-[#43B52B]">Real Progress.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed">
            See how WorkoutStudio is helping people stay consistent, build strength and reach their goals.
          </p>
        </div>

        {/* 3 Member Result Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {MEMBER_RESULTS.map((member, index) => (
            <article
              key={member.id}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`group relative rounded-[26px] bg-white border border-[#E7E8E9] shadow-[0_18px_45px_-18px_rgba(16,24,40,0.14)] hover:shadow-[0_24px_55px_-16px_rgba(67,181,43,0.18)] overflow-hidden flex flex-col justify-between transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                index === 2 ? 'md:col-span-2 md:max-w-[440px] md:mx-auto md:w-full lg:col-span-1 lg:max-w-none' : ''
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Top Portrait + Overlapping Mint Quote Panel */}
              <div className="relative grid grid-cols-[46fr_54fr] sm:grid-cols-[48fr_52fr] min-h-[260px] sm:min-h-[300px] bg-[#F4FAF0]">
                {/* Left: Portrait Image */}
                <div className="relative overflow-hidden bg-[#E7ECE8]">
                  <img
                    src={member.image}
                    alt={member.imageAlt}
                    className="w-full h-full object-cover object-[center_12%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Right: Frosted Mint Quote Card Slightly Overlapping Photo Seam */}
                <div className="relative -ml-4 sm:-ml-5 z-10 rounded-tl-[24px] rounded-bl-[24px] bg-[#F4FAF0] px-4 sm:px-5 pt-5 sm:pt-6 pb-9 sm:pb-10 flex flex-col justify-between shadow-[-8px_0_24px_-12px_rgba(16,24,40,0.12)]">
                  <div>
                    {/* Green Opening Double-Quote Mark */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 36 28"
                      fill="none"
                      className="w-6 h-5 sm:w-7 sm:h-6 text-[#43B52B] mb-2"
                    >
                      <path
                        d="M14.5 14.5C14.5 19.2 11.2 23 6.8 23C3.1 23 0.5 20.3 0.5 16.6C0.5 10.4 4.8 4.2 11.6 1.2L13.3 4.3C9.2 6.4 7.2 9.4 6.9 12.1C7.6 11.9 8.3 11.8 9.1 11.8C12.2 11.8 14.5 12.9 14.5 14.5ZM34.5 14.5C34.5 19.2 31.2 23 26.8 23C23.1 23 20.5 20.3 20.5 16.6C20.5 10.4 24.8 4.2 31.6 1.2L33.3 4.3C29.2 6.4 27.2 9.4 26.9 12.1C27.6 11.9 28.3 11.8 29.1 11.8C32.2 11.8 34.5 12.9 34.5 14.5Z"
                        fill="currentColor"
                      />
                    </svg>

                    <p className="text-[13px] sm:text-[14.5px] leading-[1.45] font-medium text-[#191D1B]">
                      {member.quote}
                    </p>
                  </div>

                  <div className="pt-3.5 sm:pt-4">
                    <div className="w-8 h-[2px] bg-[#43B52B] rounded-full mb-2" aria-hidden="true" />
                    <div className="text-sm font-extrabold text-[#191D1B] leading-tight">
                      {member.name}
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-[#5F6368] mt-0.5">
                      {member.role}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Floating Dual-Metric Pill Bar */}
              <div className="relative z-20 mx-3 mb-3 -mt-6 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#E7E8E9] shadow-[0_10px_28px_-8px_rgba(16,24,40,0.12)] grid grid-cols-2 divide-x divide-[#E7E8E9]">
                {member.metrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="px-2.5 sm:px-3.5 py-2.5 sm:py-3 flex items-center justify-center gap-2 sm:gap-2.5"
                    >
                      <Icon
                        className="w-4 h-4 sm:w-5 sm:h-5 text-[#43B52B] stroke-[2.2] shrink-0"
                        aria-hidden={true}
                      />
                      <div className="min-w-0">
                        <div className="text-sm sm:text-[17px] font-extrabold text-[#43B52B] leading-none tabular-nums">
                          {metric.value}
                        </div>
                        <div className="text-[10px] sm:text-[11px] font-semibold text-[#191D1B] mt-1 truncate">
                          {metric.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom 3 Summary Community Metrics */}
        <div
          className={`mt-12 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-[#D8DCE0] transition-all duration-700 delay-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {COMMUNITY_HIGHLIGHTS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex items-center justify-center gap-3.5 px-4 py-1"
              >
                <Icon
                  className="w-7 h-7 text-[#43B52B] stroke-[2.1] shrink-0"
                  aria-hidden={true}
                />
                <div className="text-left">
                  <div className="text-xl sm:text-2xl font-extrabold text-[#191D1B] leading-none tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-[13px] font-medium text-[#5F6368] mt-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
