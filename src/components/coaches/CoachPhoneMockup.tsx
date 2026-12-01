import React, { useState } from 'react';
import { BadgeCheck, Check, TrendingUp, Users } from 'lucide-react';
import { AppView } from '../../types';

export type CoachPhoneTab = 'Plans' | 'Members' | 'Progress';

interface CoachPlanItem {
  id: string;
  title: string;
  duration: string;
  followers: number;
  image: string;
}

const INITIAL_COACH_PLANS: CoachPlanItem[] = [
  {
    id: 'strength-builder',
    title: 'Strength Builder',
    duration: '4 Weeks',
    followers: 328,
    image: '/assets/images/explore_strength_builder_1795089778471.jpg',
  },
  {
    id: 'fat-loss-hiit',
    title: 'Fat Loss HIIT',
    duration: '6 Weeks',
    followers: 246,
    image: '/assets/images/explore_weight_loss_1795089776908.jpg',
  },
  {
    id: 'mobility-recovery',
    title: 'Mobility & Recovery',
    duration: '4 Weeks',
    followers: 189,
    image: '/assets/images/explore_mobility_flexibility_1795089777138.jpg',
  },
];

const COHORT_MEMBERS = [
  {
    id: 'm1',
    name: 'Rohan M.',
    plan: 'Strength Builder · Wk 3',
    pct: 84,
    avatar: '/assets/images/p2p_avatar_you_1796127516630.jpg',
  },
  {
    id: 'm2',
    name: 'Elena R.',
    plan: 'Fat Loss HIIT · Wk 5',
    pct: 92,
    avatar: '/assets/images/p2p_avatar_friend_1796127517867.jpg',
  },
  {
    id: 'm3',
    name: 'Daniel R.',
    plan: 'Strength Builder · Wk 4',
    pct: 78,
    avatar: '/assets/images/result_daniel.png',
  },
];

interface CoachPhoneMockupProps {
  isVisible: boolean;
  activeTab: CoachPhoneTab;
  onTabChange: (tab: CoachPhoneTab) => void;
  onFollowPlan: (planTitle: string, isNowFollowing: boolean) => void;
  onNavigateView: (view: AppView) => void;
}

export const CoachPhoneMockup: React.FC<CoachPhoneMockupProps> = ({
  isVisible,
  activeTab,
  onTabChange,
  onFollowPlan,
  onNavigateView,
}) => {
  const [followedIds, setFollowedIds] = useState<string[]>(['strength-builder']);

  const handleToggleFollow = (plan: CoachPlanItem) => {
    const isAlreadyFollowing = followedIds.includes(plan.id);
    const next = isAlreadyFollowing
      ? followedIds.filter((id) => id !== plan.id)
      : [...followedIds, plan.id];
    setFollowedIds(next);
    onFollowPlan(plan.title, !isAlreadyFollowing);
  };

  return (
    <div
      className={`relative flex justify-center transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="relative w-full max-w-[300px] sm:w-[308px] select-none">
        {/* Hardware Frame */}
        <div className="rounded-[2.6rem] bg-[#191D1B] p-[9px] shadow-[0_32px_64px_-16px_rgba(25,29,27,0.26),0_0_0_1px_rgba(25,29,27,0.08)]">
          <div className="rounded-[2.05rem] bg-white overflow-hidden flex flex-col border border-black/5">
            {/* Dynamic Island */}
            <div className="pt-3 pb-2 flex justify-center bg-white">
              <div className="w-[78px] h-[17px] rounded-full bg-[#191D1B]" aria-hidden="true" />
            </div>

            {/* Coach Profile Header */}
            <div className="px-4 pt-1 pb-3">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/images/coach_arjun_avatar_1796128944872.jpg"
                  alt="Coach Arjun profile photo"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-[#43B52B]/25 shrink-0 bg-[#F2F4F2]"
                />
                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[14.5px] font-extrabold text-[#191D1B] tracking-tight truncate">
                      Coach Arjun
                    </span>
                    <BadgeCheck
                      className="w-4 h-4 text-[#43B52B] fill-[#43B52B]/15 shrink-0"
                      aria-label="Verified trainer"
                    />
                  </div>
                  <div className="text-[10.5px] font-medium text-[#5F6368] mt-0.5 truncate">
                    Strength · HIIT · Mobility
                  </div>
                </div>
              </div>

              {/* Segmented Interactive Tabs */}
              <div className="mt-3.5 grid grid-cols-3 p-0.5 rounded-full bg-[#F2F4F2] border border-[#E7E8E9]">
                {(['Plans', 'Members', 'Progress'] as CoachPhoneTab[]).map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => onTabChange(tab)}
                      className={`py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#43B52B] text-white shadow-sm'
                          : 'text-[#5F6368] hover:text-[#191D1B]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content Body */}
            <div className="px-3.5 pb-4 min-h-[268px] flex flex-col justify-between">
              {activeTab === 'Plans' && (
                <div className="space-y-2.5">
                  {INITIAL_COACH_PLANS.map((plan) => {
                    const isFollowing = followedIds.includes(plan.id);
                    const count = plan.followers + (isFollowing && plan.id !== 'strength-builder' ? 1 : 0);
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => handleToggleFollow(plan)}
                        className={`w-full p-2 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                          isFollowing
                            ? 'bg-[#F4FAF0] border-[#43B52B]/40'
                            : 'bg-[#F8FAF8] border-[#E7E8E9] hover:border-[#43B52B]/35'
                        }`}
                      >
                        <img
                          src={plan.image}
                          alt={plan.title}
                          referrerPolicy="no-referrer"
                          className="w-16 h-12 rounded-xl object-cover shrink-0 bg-[#E7ECE8]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[12px] font-extrabold text-[#191D1B] truncate">
                              {plan.title}
                            </span>
                            {isFollowing && (
                              <span className="w-4 h-4 rounded-full bg-[#43B52B] text-white flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-[#5F6368] font-medium">
                            {plan.duration}
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 text-[10px] font-bold text-[#2F951E] tabular-nums">
                            <Users className="w-3 h-3 text-[#43B52B] shrink-0" aria-hidden="true" />
                            <span>{count} Following</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {activeTab === 'Members' && (
                <div className="space-y-2.5">
                  {COHORT_MEMBERS.map((member) => (
                    <div
                      key={member.id}
                      className="p-2.5 rounded-2xl bg-[#F8FAF8] border border-[#E7E8E9] flex items-center gap-2.5"
                    >
                      <img
                        src={member.avatar}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover object-top shrink-0 ring-1 ring-[#43B52B]/30"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-extrabold text-[#191D1B] truncate">
                            {member.name}
                          </span>
                          <span className="text-[11px] font-extrabold text-[#43B52B] tabular-nums">
                            {member.pct}%
                          </span>
                        </div>
                        <div className="text-[9.5px] text-[#5F6368] truncate">
                          {member.plan}
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#E5EAE6] overflow-hidden">
                          <div
                            style={{ width: `${member.pct}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-[#2F951E] to-[#8CE043]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => onNavigateView('arena')}
                    className="w-full py-2 rounded-xl bg-[#F4FAF0] hover:bg-[#E7F4E2] text-[11px] font-bold text-[#2F951E] transition-colors cursor-pointer"
                  >
                    View Community Leaderboard
                  </button>
                </div>
              )}

              {activeTab === 'Progress' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-xl bg-[#F4FAF0] border border-[#DCECD6]">
                      <div className="text-[10px] font-semibold text-[#5F6368]">Plan Adherence</div>
                      <div className="text-[17px] font-extrabold text-[#191D1B] tabular-nums mt-0.5">
                        91%
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F4FAF0] border border-[#DCECD6]">
                      <div className="text-[10px] font-semibold text-[#5F6368]">Active Athletes</div>
                      <div className="text-[17px] font-extrabold text-[#43B52B] tabular-nums mt-0.5">
                        763
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F8FAF8] border border-[#E7E8E9]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-extrabold text-[#191D1B]">
                        Cohort Completion
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2F951E]">
                        <TrendingUp className="w-3 h-3" aria-hidden="true" />
                        +14% MoM
                      </span>
                    </div>
                    <div className="h-[74px] flex items-end justify-between gap-2 pt-2 border-b border-[#E7E8E9] pb-1">
                      {[42, 56, 63, 74, 82, 91].map((pct, i) => (
                        <div key={i} className="flex-1 h-full flex items-end">
                          <div
                            style={{ height: `${pct}%` }}
                            className="w-full rounded-t-md bg-gradient-to-t from-[#2F951E] via-[#43B52B] to-[#9BE44D]"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between text-[8.5px] font-medium text-[#5F6368] pt-1">
                      <span>W1</span>
                      <span>W2</span>
                      <span>W3</span>
                      <span>W4</span>
                      <span>W5</span>
                      <span>W6</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateView('plans')}
                    className="w-full py-2 rounded-xl bg-[#43B52B] hover:bg-[#2F951E] text-[11px] font-bold text-white transition-colors cursor-pointer"
                  >
                    Browse All Programs
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
