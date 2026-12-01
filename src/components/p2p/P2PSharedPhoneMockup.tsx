import React, { useState } from 'react';
import { Check, Copy, Dumbbell, RefreshCw, Users } from 'lucide-react';
import { AppView } from '../../types';

interface SharedPlanSnapshot {
  id: string;
  planName: string;
  durationLabel: string;
  youName: string;
  youPct: number;
  friendName: string;
  friendPct: number;
}

const SHARED_PLANS: SharedPlanSnapshot[] = [
  {
    id: 'strength',
    planName: 'Strength Builder',
    durationLabel: '4 Weeks',
    youName: 'You',
    youPct: 80,
    friendName: 'Friend',
    friendPct: 76,
  },
  {
    id: 'core',
    planName: 'Core & Restore',
    durationLabel: '4 Weeks',
    youName: 'You',
    youPct: 68,
    friendName: 'Maya R.',
    friendPct: 72,
  },
  {
    id: 'athletic',
    planName: 'Full Body Athletic',
    durationLabel: '6 Weeks',
    youName: 'You',
    youPct: 91,
    friendName: 'Liam K.',
    friendPct: 88,
  },
];

interface P2PSharedPhoneMockupProps {
  isVisible: boolean;
  onShareInvite: () => void;
  onNavigateView: (view: AppView) => void;
}

export const P2PSharedPhoneMockup: React.FC<P2PSharedPhoneMockupProps> = ({
  isVisible,
  onShareInvite,
  onNavigateView,
}) => {
  const [planIndex, setPlanIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentPlan = SHARED_PLANS[planIndex];

  const handleCyclePlan = () => {
    setPlanIndex((prev) => (prev + 1) % SHARED_PLANS.length);
  };

  const handleCopyInvite = () => {
    onShareInvite();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`relative flex justify-center lg:justify-end transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="relative w-full max-w-[300px] sm:w-[306px] select-none">
        {/* Hardware Frame */}
        <div className="rounded-[2.6rem] bg-[#191D1B] p-[9px] shadow-[0_32px_64px_-16px_rgba(25,29,27,0.26),0_0_0_1px_rgba(25,29,27,0.08)]">
          <div className="rounded-[2.05rem] bg-white overflow-hidden flex flex-col border border-black/5">
            {/* Dynamic Island */}
            <div className="pt-3 pb-2 flex justify-center bg-white">
              <div className="w-[78px] h-[17px] rounded-full bg-[#191D1B]" aria-hidden="true" />
            </div>

            {/* Inner Content */}
            <div className="px-4 pt-2 pb-4 space-y-4">
              {/* Shared Plan Header */}
              <div className="flex items-center gap-3 pb-3 border-b border-[#EEF0EE]">
                <div className="w-10 h-10 rounded-xl bg-[#43B52B]/14 text-[#2F951E] flex items-center justify-center shrink-0">
                  <Dumbbell className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <div className="text-[13.5px] font-extrabold text-[#191D1B] leading-tight truncate">
                    Shared Workout Plan
                  </div>
                  <div className="text-[11px] font-medium text-[#5F6368] mt-0.5 truncate">
                    {currentPlan.planName} · {currentPlan.durationLabel}
                  </div>
                </div>
              </div>

              {/* You Progress Row */}
              <div className="flex items-center gap-3">
                <img
                  src="/assets/images/p2p_avatar_you_1796127516630.jpg"
                  alt="Your profile avatar"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover object-top ring-2 ring-[#43B52B]/25 shrink-0 bg-[#F2F4F2]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[13px] font-extrabold text-[#191D1B]">
                      {currentPlan.youName}
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#191D1B] tabular-nums">
                      {currentPlan.youPct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#E8ECE9] overflow-hidden">
                    <div
                      style={{ width: isVisible ? `${currentPlan.youPct}%` : '0%' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2F951E] via-[#43B52B] to-[#8CE043] transition-all duration-500 ease-out"
                    />
                  </div>
                </div>
              </div>

              {/* Center Interactive P2P Sync Cycle Control */}
              <div className="flex justify-center py-0.5">
                <button
                  type="button"
                  onClick={handleCyclePlan}
                  title="Switch shared plan example"
                  aria-label="Switch between shared workout plans"
                  className="w-9 h-9 rounded-full bg-[#F2FAEF] hover:bg-[#43B52B]/15 text-[#43B52B] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </button>
              </div>

              {/* Friend Progress Row */}
              <div className="flex items-center gap-3">
                <img
                  src="/assets/images/p2p_avatar_friend_1796127517867.jpg"
                  alt="Training partner avatar"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover object-top ring-2 ring-[#43B52B]/25 shrink-0 bg-[#F2F4F2]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[13px] font-extrabold text-[#191D1B] truncate">
                      {currentPlan.friendName}
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#191D1B] tabular-nums">
                      {currentPlan.friendPct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#E8ECE9] overflow-hidden">
                    <div
                      style={{ width: isVisible ? `${currentPlan.friendPct}%` : '0%' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2F951E] via-[#43B52B] to-[#8CE043] transition-all duration-500 ease-out"
                    />
                  </div>
                </div>
              </div>

              {/* Interactive Partner Footer Actions */}
              <div className="pt-2 border-t border-[#EEF0EE] grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="py-2 px-2.5 rounded-xl bg-[#43B52B] hover:bg-[#2F951E] text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Share Plan</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateView('arena')}
                  className="py-2 px-2.5 rounded-xl bg-[#F4FAF0] hover:bg-[#E8F5E3] text-[#191D1B] border border-[#DCEBD6] text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Users className="w-3.5 h-3.5 text-[#43B52B] shrink-0" aria-hidden="true" />
                  <span>Open Arena</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
