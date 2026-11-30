import React, { useState } from 'react';
import {
  Play,
  ArrowRight,
  Calendar,
  Clock,
  Flame,
  Home,
  Layers,
  Dumbbell,
  ChartNoAxesColumnIncreasing,
  User,
  Wifi,
} from 'lucide-react';

interface SolutionAppMockupProps {
  isVisible: boolean;
  onContinueWorkout: () => void;
  onNavigateTab: (tab: 'dashboard' | 'plans' | 'stats') => void;
}

export const SolutionAppMockup: React.FC<SolutionAppMockupProps> = ({
  isVisible,
  onContinueWorkout,
  onNavigateTab,
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'programs' | 'workouts' | 'progress' | 'you'>('home');

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const completionPct = 72;
  const dashOffset = isVisible
    ? circumference - (completionPct / 100) * circumference
    : circumference;

  return (
    <div className="relative w-[246px] sm:w-[296px] lg:w-[306px] shrink-0 select-none">
      {/* Smartphone Frame */}
      <div className="rounded-[2.6rem] bg-[#191D1B] p-[9px] shadow-[0_32px_64px_-16px_rgba(25,29,27,0.24),0_0_0_1px_rgba(25,29,27,0.08)]">
        <div className="rounded-[2.05rem] bg-white overflow-hidden flex flex-col h-[500px] sm:h-[520px] border border-black/5">
          {/* Top Status Bar & Dynamic Island */}
          <div className="shrink-0 px-5 pt-2.5 pb-1 flex items-center justify-between bg-white">
            <span className="text-[10px] font-bold text-[#191D1B] tabular-nums">9:41</span>
            <div className="w-[68px] h-[16px] rounded-full bg-[#191D1B]" aria-hidden="true" />
            <div className="flex items-center gap-1 text-[#191D1B]">
              <Wifi className="w-3 h-3" />
              <div className="w-4 h-2 rounded-[2px] border border-[#191D1B] p-[1px] flex items-center">
                <div className="w-full h-full bg-[#191D1B] rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* App Wordmark */}
          <div className="shrink-0 text-center pt-1 pb-2">
            <span className="text-[12px] font-extrabold tracking-tight text-[#191D1B]">
              Workout<span className="text-[#43B52B]">Studio</span>
            </span>
          </div>

          {/* Main App Body */}
          <div className="flex-1 min-h-0 px-3.5 pb-2 flex flex-col justify-between overflow-hidden">
            {/* Greeting */}
            <div>
              <h4 className="text-[16px] font-extrabold text-[#191D1B] tracking-tight leading-tight">
                Hi Maya,
              </h4>
              <p className="text-[10px] text-[#737373] mt-0.5">
                Let&apos;s keep your momentum going!
              </p>

              {/* Featured Active Program Card */}
              <div className="relative mt-2.5 rounded-2xl overflow-hidden bg-[#191D1B] text-white h-[126px] shadow-md">
                <div className="absolute inset-0 flex items-center justify-end opacity-90">
                  <img
                    src="/src/assets/images/program_strength_builder_1794812339232.jpg"
                    alt="Strength Builder program"
                    referrerPolicy="no-referrer"
                    className="w-[62%] h-full object-cover object-top"
                  />
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#191D1B] via-[#191D1B]/95 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 h-full p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[9px] font-medium text-white/75">
                      <span>Your Program</span>
                      <span className="w-4 h-[1.5px] bg-[#43B52B] rounded-full" aria-hidden="true" />
                    </div>
                    <div className="text-[15px] font-extrabold text-white tracking-tight leading-tight mt-0.5">
                      Strength Builder
                    </div>
                    <div className="text-[10px] text-white/75 mt-0.5 tabular-nums">
                      Week 2 of 6
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={onContinueWorkout}
                      className="px-3.5 py-1.5 rounded-full bg-[#43B52B] hover:bg-[#2F951E] text-white text-[10px] font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                    >
                      <Play className="w-2.5 h-2.5 fill-white" />
                      <span>Continue Workout</span>
                      <ArrowRight className="w-2.5 h-2.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Your Progress Section */}
            <div className="mt-2.5">
              <h5 className="text-[11px] font-extrabold text-[#191D1B] tracking-tight mb-2">
                Your Progress
              </h5>

              <div className="grid grid-cols-[1.05fr_1fr] gap-2 items-center">
                {/* Circular Ring Progress Card */}
                <div className="p-2.5 rounded-2xl bg-white border border-[#E8EAE7] flex flex-col items-center justify-center shadow-[0_4px_12px_-4px_rgba(0,0,0,0.04)]">
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="#E8EAE7"
                        strokeWidth="6.5"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="#43B52B"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-sm font-extrabold text-[#191D1B] leading-none tabular-nums">
                        {isVisible ? `${completionPct}%` : '0%'}
                      </span>
                      <span className="text-[7px] font-semibold text-[#737373] leading-tight mt-0.5">
                        Program
                        <br />
                        Completed
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stacked Metrics */}
                <div className="space-y-1.5">
                  <div className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E8EAE7] flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-[#43B52B]/10 text-[#43B52B] flex items-center justify-center shrink-0">
                      <Calendar className="w-3 h-3" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-extrabold text-[#191D1B] leading-none tabular-nums">
                        9
                      </div>
                      <div className="text-[8px] text-[#737373] leading-tight mt-0.5">
                        Workouts
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E8EAE7] flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-[#43B52B]/10 text-[#43B52B] flex items-center justify-center shrink-0">
                      <Clock className="w-3 h-3" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-extrabold text-[#191D1B] leading-none tabular-nums">
                        285 min
                      </div>
                      <div className="text-[8px] text-[#737373] leading-tight mt-0.5">
                        Total Time
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E8EAE7] flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-[#43B52B]/10 text-[#43B52B] flex items-center justify-center shrink-0">
                      <Flame className="w-3 h-3" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-extrabold text-[#191D1B] leading-none tabular-nums">
                        1,920
                      </div>
                      <div className="text-[8px] text-[#737373] leading-tight mt-0.5">
                        Calories
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation Inside App */}
          <div className="shrink-0 h-12 bg-white border-t border-[#E8EAE7] px-3 flex items-center justify-between">
            {[
              { id: 'home' as const, label: 'Home', icon: Home, route: 'dashboard' as const },
              { id: 'programs' as const, label: 'Programs', icon: Layers, route: 'plans' as const },
              { id: 'workouts' as const, label: 'Workouts', icon: Dumbbell, route: 'dashboard' as const },
              { id: 'progress' as const, label: 'Progress', icon: ChartNoAxesColumnIncreasing, route: 'stats' as const },
              { id: 'you' as const, label: 'You', icon: User, route: 'dashboard' as const },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    onNavigateTab(tab.route);
                  }}
                  className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1.5 cursor-pointer transition-colors ${
                    active ? 'text-[#43B52B]' : 'text-[#858585] hover:text-[#191D1B]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="text-[8px] font-semibold tracking-tight">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
