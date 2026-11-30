import React, { useState } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import {
  Trophy,
  CheckCircle2,
  Clock,
  Dumbbell,
  Layers,
  Sparkles,
  ArrowRight,
  Smile,
  Zap,
} from 'lucide-react';

export const CompletionModal: React.FC = () => {
  const {
    completedWorkoutData,
    clearCompletedWorkoutData,
    setCurrentView,
    addToast,
  } = useWorkout();

  const [feeling, setFeeling] = useState<'Easy' | 'Just Right' | 'Challenging'>('Just Right');
  const [reflectionNotes, setReflectionNotes] = useState('');

  if (!completedWorkoutData) return null;

  const { session, program, durationSeconds, setsCompleted, totalReps } =
    completedWorkoutData;

  const minutesElapsed = Math.max(1, Math.round(durationSeconds / 60));

  const handleFinish = () => {
    addToast(
      'success',
      'Session Recorded!',
      `Logged ${minutesElapsed}m workout into your training history.`
    );
    clearCompletedWorkoutData();
    setCurrentView('dashboard');
  };

  return (
    <div className="fixed inset-0 z-60 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-[#E7E8E9] overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 text-center animate-in zoom-in-95 duration-200">
        {/* Celebration Trophy Icon */}
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-[#43B52B]/20 rounded-full animate-ping" />
          <div className="relative w-20 h-20 rounded-full bg-[#43B52B] text-white flex items-center justify-center shadow-xl shadow-[#43B52B]/30">
            <Trophy className="w-10 h-10" />
          </div>
        </div>

        {/* Headlines */}
        <div className="space-y-1.5">
          <div className="text-xs font-black text-[#43B52B] uppercase tracking-widest">
            PROGRAM COMPLETION & REFLECTION
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#191D1B] uppercase tracking-tight">
            GREAT WORK!
          </h2>
          <p className="text-xs sm:text-sm text-[#858585]">
            You've completed today's training session on <strong>{session.title}</strong>.
          </p>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
          <div className="p-3 rounded-2xl bg-[#F5F6F7] border border-[#E7E8E9]">
            <div className="text-xl font-black text-[#191D1B] tabular-nums">
              {minutesElapsed}m
            </div>
            <div className="text-[10px] text-[#858585] font-bold uppercase mt-0.5">Duration</div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F5F6F7] border border-[#E7E8E9]">
            <div className="text-xl font-black text-[#191D1B] tabular-nums">
              {session.exercises.length}
            </div>
            <div className="text-[10px] text-[#858585] font-bold uppercase mt-0.5">Exercises</div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F5F6F7] border border-[#E7E8E9]">
            <div className="text-xl font-black text-[#191D1B] tabular-nums">
              {setsCompleted}
            </div>
            <div className="text-[10px] text-[#858585] font-bold uppercase mt-0.5">Sets Done</div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F5F6F7] border border-[#E7E8E9]">
            <div className="text-xl font-black text-[#43B52B] tabular-nums">
              {totalReps}
            </div>
            <div className="text-[10px] text-[#858585] font-bold uppercase mt-0.5">Total Reps</div>
          </div>
        </div>

        {/* Reflection Feedback: "How did this workout feel?" */}
        <div className="space-y-3 text-left pt-2 border-t border-[#E7E8E9]">
          <label className="block text-xs font-bold text-[#191D1B] text-center">
            How did this workout feel?
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['Easy', 'Just Right', 'Challenging'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFeeling(opt)}
                className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center ${
                  feeling === opt
                    ? 'border-[#43B52B] bg-[#43B52B] text-white shadow-sm'
                    : 'border-[#E7E8E9] bg-white text-[#202124] hover:bg-[#F5F6F7]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={reflectionNotes}
            onChange={(e) => setReflectionNotes(e.target.value)}
            placeholder="Personal workout notes (optional)..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E8E9] focus:outline-none focus:border-[#43B52B] text-xs font-medium bg-[#F5F6F7]/50"
          />
        </div>

        {/* Primary CTA */}
        <div className="pt-2">
          <button
            onClick={handleFinish}
            className="w-full py-4 rounded-xl bg-[#43B52B] hover:bg-[#2F951E] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#43B52B]/30 transition-all cursor-pointer active:scale-98 flex items-center justify-center gap-2"
          >
            <span>FINISH WORKOUT & SAVE STATS</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
