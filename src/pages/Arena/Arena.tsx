import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import {
  Trophy,
  Flame,
  Target,
  Award,
  Users,
  CheckCircle2,
  Lock,
  ChevronRight,
  Sparkles,
  Dumbbell,
  ShieldCheck,
} from 'lucide-react';

export const Arena: React.FC = () => {
  const { challenges, toggleChallengeEnrollment, achievements, leaderboard, user } =
    useWorkout();

  const [activeTab, setActiveTab] = useState<'challenges' | 'leaderboard' | 'achievements'>('challenges');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 space-y-6">
      {/* Arena Banner Header */}
      <div className="rounded-3xl bg-[#191D1B] text-white p-6 sm:p-8 shadow-xl border border-white/10 relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#43B52B]/20 text-[#43B52B] text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>COMMUNITY ARENA</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            TRAIN TOGETHER. CLIMB THE RANKS.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Join community challenges, unlock progressive badges, and compare training volume with athletes worldwide.
          </p>
        </div>
      </div>

      {/* Arena Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#F5F6F7] rounded-xl w-full max-w-md overflow-x-auto">
        <button
          onClick={() => setActiveTab('challenges')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
            activeTab === 'challenges'
              ? 'bg-white text-[#191D1B] shadow-sm'
              : 'text-[#858585] hover:text-[#202124]'
          }`}
        >
          Challenges ({challenges.length})
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
            activeTab === 'leaderboard'
              ? 'bg-white text-[#191D1B] shadow-sm'
              : 'text-[#858585] hover:text-[#202124]'
          }`}
        >
          Leaderboard
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
            activeTab === 'achievements'
              ? 'bg-white text-[#191D1B] shadow-sm'
              : 'text-[#858585] hover:text-[#202124]'
          }`}
        >
          Badges ({achievements.filter((a) => a.unlocked).length}/{achievements.length})
        </button>
      </div>

      {/* TAB 1: Challenges */}
      {activeTab === 'challenges' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {challenges.map((chal) => (
              <div
                key={chal.id}
                className="bg-white rounded-3xl border border-[#E7E8E9] p-5 shadow-sm space-y-4 flex flex-col justify-between hover:border-[#43B52B]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#43B52B] uppercase tracking-wider">
                      {chal.category} · {chal.durationDays} Days
                    </span>
                    <span className="text-xs font-black text-[#191D1B] tabular-nums">
                      +{chal.rewardPoints} pts
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#191D1B] mt-2">{chal.title}</h3>
                  <p className="text-xs text-[#858585] mt-1 leading-relaxed">
                    {chal.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#F5F6F7]">
                  <div className="flex items-center justify-between text-xs text-[#858585]">
                    <span className="flex items-center gap-1 font-medium">
                      <Users className="w-3.5 h-3.5" />
                      {chal.participantsCount.toLocaleString()} participants
                    </span>
                    {chal.userEnrolled && (
                      <span className="text-[#43B52B] font-bold">
                        {chal.progressPercent}% Completed
                      </span>
                    )}
                  </div>

                  {chal.userEnrolled && (
                    <div className="w-full bg-[#F5F6F7] rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-[#43B52B] h-full rounded-full"
                        style={{ width: `${chal.progressPercent}%` }}
                      />
                    </div>
                  )}

                  <button
                    onClick={() => toggleChallengeEnrollment(chal.id)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                      chal.userEnrolled
                        ? 'bg-[#F5F6F7] text-[#202124] hover:bg-rose-50 hover:text-rose-600'
                        : 'bg-[#43B52B] hover:bg-[#2F951E] text-white shadow-sm'
                    }`}
                  >
                    {chal.userEnrolled ? 'Leave Challenge' : 'Join Challenge'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Leaderboard */}
      {activeTab === 'leaderboard' && (
        <div className="bg-white rounded-3xl border border-[#E7E8E9] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E7E8E9]">
            <h3 className="text-sm font-bold text-[#191D1B] uppercase tracking-wider">
              Weekly Points Standings
            </h3>
            <span className="text-xs text-[#858585]">Resets Sunday 23:59 UTC</span>
          </div>

          <div className="space-y-2">
            {leaderboard.map((ath) => {
              const isUser = ath.isCurrentUser;
              return (
                <div
                  key={ath.rank}
                  className={`p-3.5 sm:p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                    isUser
                      ? 'bg-[#43B52B]/10 border-[#43B52B] shadow-sm'
                      : 'bg-[#F5F6F7]/50 border-[#E7E8E9] hover:bg-[#F5F6F7]'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span
                      className={`w-6 text-center text-sm font-black tabular-nums ${
                        ath.rank <= 3 ? 'text-[#43B52B]' : 'text-[#858585]'
                      }`}
                    >
                      #{ath.rank}
                    </span>

                    <img
                      src={ath.avatar}
                      alt={ath.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-xl object-cover ring-1 ring-black/5"
                    />

                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#191D1B] flex items-center gap-1.5">
                        <span>{ath.name}</span>
                        {isUser && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#43B52B] text-white">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#858585]">
                        {ath.workoutsCompleted} completed workouts
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm sm:text-base font-black text-[#191D1B] tabular-nums">
                      {ath.points.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-[#43B52B] font-bold uppercase tracking-wider">
                      Points
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Achievements & Badges */}
      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((ach) => {
            const isUnlocked = ach.unlocked;
            const progressPct = Math.min(
              100,
              Math.round((ach.progress / ach.maxProgress) * 100)
            );

            return (
              <div
                key={ach.id}
                className={`p-5 rounded-3xl border flex flex-col justify-between transition-all ${
                  isUnlocked
                    ? 'bg-white border-[#43B52B]/40 shadow-sm'
                    : 'bg-[#F5F6F7]/50 border-[#E7E8E9] opacity-75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isUnlocked
                          ? 'bg-[#43B52B] text-white shadow-md shadow-[#43B52B]/20'
                          : 'bg-slate-200 text-slate-400'
                      }`}
                    >
                      {ach.iconName === 'Award' && <Award className="w-6 h-6" />}
                      {ach.iconName === 'Flame' && <Flame className="w-6 h-6" />}
                      {ach.iconName === 'Target' && <Target className="w-6 h-6" />}
                      {ach.iconName === 'Dumbbell' && <Dumbbell className="w-6 h-6" />}
                      {ach.iconName === 'Trophy' && <Trophy className="w-6 h-6" />}
                    </div>

                    {isUnlocked ? (
                      <span className="px-2 py-0.5 rounded-full bg-[#43B52B]/10 text-[#43B52B] text-[10px] font-bold">
                        UNLOCKED
                      </span>
                    ) : (
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Locked</span>
                      </div>
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-[#191D1B]">{ach.title}</h4>
                  <p className="text-xs text-[#858585] mt-1 leading-relaxed">{ach.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7E8E9]/60 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#858585]">
                    <span>Progress</span>
                    <span className="tabular-nums">
                      {ach.progress} / {ach.maxProgress}
                    </span>
                  </div>
                  <div className="w-full bg-[#E7E8E9] rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-[#43B52B] h-full rounded-full transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
