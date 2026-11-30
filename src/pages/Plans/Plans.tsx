import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import { WorkoutProgram, WorkoutSession } from '../../types';
import {
  CalendarDays,
  Sparkles,
  Clock,
  Play,
  RotateCcw,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  X,
  Layers,
  ArrowRight,
} from 'lucide-react';

export const Plans: React.FC = () => {
  const {
    programs,
    activeProgram,
    setActiveProgram,
    restartProgram,
    saveProgram,
    startWorkout,
    setIsOnboardingOpen,
    setCurrentView,
  } = useWorkout();

  const [activeTab, setActiveTab] = useState<'active' | 'upcoming' | 'completed' | 'saved'>('active');
  const [detailModalProgram, setDetailModalProgram] = useState<WorkoutProgram | null>(null);

  // Filter programs by tab
  const filteredPrograms = programs.filter((p) => {
    if (activeTab === 'active') return p.status === 'active';
    if (activeTab === 'upcoming') return p.status === 'upcoming';
    if (activeTab === 'completed') return p.status === 'completed';
    if (activeTab === 'saved') return p.status === 'saved';
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 space-y-6">
      {/* Plans Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#E7E8E9]">
        <div>
          <h2 className="text-2xl font-black text-[#191D1B] uppercase tracking-tight">
            WORKOUT PLANS & PROTOCOLS
          </h2>
          <p className="text-xs text-[#858585] mt-0.5">
            Manage your active curriculum, scheduled upcoming blocks, and archived achievements.
          </p>
        </div>

        <button
          onClick={() => setIsOnboardingOpen(true)}
          className="px-4 py-2.5 bg-[#43B52B] hover:bg-[#2F951E] text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>GENERATE NEW PLAN</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#F5F6F7] rounded-xl w-full max-w-md overflow-x-auto">
        {(['active', 'upcoming', 'completed', 'saved'] as const).map((tab) => {
          const count = programs.filter((p) => p.status === tab).length;
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer text-center ${
                isActive
                  ? 'bg-white text-[#191D1B] shadow-sm'
                  : 'text-[#858585] hover:text-[#202124]'
              }`}
            >
              <span>{tab}</span>
              <span className="ml-1 text-[10px] text-[#858585]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Program Cards Grid */}
      {filteredPrograms.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-[#E7E8E9] space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#F5F6F7] text-[#858585] flex items-center justify-center mx-auto">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#191D1B] capitalize">No {activeTab} Programs</h3>
          <p className="text-xs text-[#858585] max-w-sm mx-auto">
            {activeTab === 'saved'
              ? 'Save any program to this collection to train on it later.'
              : activeTab === 'completed'
              ? 'Complete all sessions in your active protocol to earn completion honors.'
              : 'Generate an AI customized workout program to add to this queue.'}
          </p>
          <button
            onClick={() => setIsOnboardingOpen(true)}
            className="px-5 py-2.5 bg-[#43B52B] text-white text-xs font-bold rounded-xl cursor-pointer"
          >
            Generate Plan Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPrograms.map((prog) => {
            const nextUncompletedSession =
              prog.sessions.find((s) => !s.completed) || prog.sessions[0];

            return (
              <div
                key={prog.id}
                className="bg-white rounded-3xl border border-[#E7E8E9] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-[#F5F6F7] overflow-hidden">
                    <img
                      src={prog.coverImage}
                      alt={prog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-lg text-[10px] font-bold text-[#43B52B] uppercase">
                      {prog.goal}
                    </div>

                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-[10px] font-bold text-white">
                      {prog.durationWeeks} WEEKS · {prog.difficulty}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="text-base font-bold leading-tight line-clamp-1">{prog.title}</h3>
                      <div className="text-[11px] text-slate-300 mt-0.5">
                        {prog.sessions.length} Guided Sessions · {prog.equipment}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-xs text-[#858585] leading-relaxed line-clamp-2">
                      {prog.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#858585]">Completion</span>
                        <span className="font-bold text-[#43B52B] tabular-nums">
                          {prog.completionPercentage}%
                        </span>
                      </div>
                      <div className="w-full bg-[#F5F6F7] rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-[#43B52B] h-full rounded-full"
                          style={{ width: `${Math.max(prog.completionPercentage, 4)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-5 pt-0 space-y-2 border-t border-[#F5F6F7]">
                  <div className="flex items-center gap-2 pt-3">
                    {prog.status === 'active' ? (
                      <button
                        onClick={() => startWorkout(nextUncompletedSession, prog)}
                        className="flex-1 py-2.5 bg-[#43B52B] hover:bg-[#2F951E] text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>RESUME (S{nextUncompletedSession.sessionNumber})</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setActiveProgram(prog.id);
                          setCurrentView('dashboard');
                        }}
                        className="flex-1 py-2.5 bg-[#191D1B] hover:bg-black text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        SET AS ACTIVE
                      </button>
                    )}

                    <button
                      onClick={() => setDetailModalProgram(prog)}
                      className="px-3.5 py-2.5 bg-[#F5F6F7] hover:bg-[#E7E8E9] text-[#202124] font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#858585] pt-1">
                    <button
                      onClick={() => restartProgram(prog.id)}
                      className="hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Restart</span>
                    </button>

                    {prog.status !== 'saved' && (
                      <button
                        onClick={() => saveProgram(prog.id)}
                        className="hover:text-[#43B52B] flex items-center gap-1 cursor-pointer"
                      >
                        <Bookmark className="w-3 h-3" />
                        <span>Save to Library</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Program Detailed Breakdown Modal */}
      {detailModalProgram && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-[#E7E8E9]">
            <div className="p-5 border-b border-[#E7E8E9] flex items-center justify-between shrink-0">
              <div>
                <span className="text-[10px] font-bold text-[#43B52B] uppercase">Curriculum Breakdown</span>
                <h3 className="text-base font-bold text-[#191D1B]">{detailModalProgram.title}</h3>
              </div>
              <button
                onClick={() => setDetailModalProgram(null)}
                className="p-1.5 text-[#858585] hover:text-[#202124] rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <p className="text-xs text-[#858585] leading-relaxed">
                {detailModalProgram.description}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#191D1B] uppercase tracking-wider">
                  Timeline Sessions ({detailModalProgram.sessions.length})
                </h4>
                {detailModalProgram.sessions.map((sess) => (
                  <div
                    key={sess.id}
                    className="p-4 rounded-2xl bg-[#F5F6F7] border border-[#E7E8E9] space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#191D1B]">
                        0{sess.sessionNumber}. {sess.title}
                      </span>
                      <span className="text-[#43B52B] font-semibold">{sess.durationMinutes} Min · {sess.category}</span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {sess.exercises.map((ex, idx) => (
                        <div key={idx} className="text-xs text-[#202124] flex items-start gap-2">
                          <span className="text-[#43B52B] font-black">•</span>
                          <div>
                            <span className="font-medium">{ex.name}</span>
                            <span className="text-[11px] text-[#858585] ml-2">
                              {ex.sets.length} sets × {ex.sets[0]?.reps || 10} reps ({ex.equipment})
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-[#E7E8E9] flex gap-3 shrink-0">
              <button
                onClick={() => setDetailModalProgram(null)}
                className="flex-1 py-2.5 text-xs font-bold text-[#858585] bg-[#F5F6F7] rounded-xl cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setActiveProgram(detailModalProgram.id);
                  setDetailModalProgram(null);
                  setCurrentView('dashboard');
                }}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-[#43B52B] rounded-xl cursor-pointer"
              >
                Set as Active Protocol
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
