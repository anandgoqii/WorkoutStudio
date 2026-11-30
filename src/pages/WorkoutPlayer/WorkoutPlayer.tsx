import React, { useState, useEffect } from 'react';
import { useWorkout } from '../../context/WorkoutContext';
import {
  X,
  Info,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  Clock,
  RotateCcw,
  Dumbbell,
  ShieldAlert,
  Flame,
} from 'lucide-react';
import { Exercise, ExerciseSet } from '../../types';

export const WorkoutPlayer: React.FC = () => {
  const {
    activeSessionForPlayer,
    activeProgramForPlayer,
    closeWorkoutPlayer,
    finishWorkoutSession,
  } = useWorkout();

  if (!activeSessionForPlayer || !activeProgramForPlayer) return null;

  const session = activeSessionForPlayer;
  const program = activeProgramForPlayer;

  // Active exercise index
  const [currentExerciseIdx, setCurrentExerciseIdx] = useState(0);
  const currentExercise: Exercise = session.exercises[currentExerciseIdx] || session.exercises[0];

  // Local state for exercise sets tracking
  const [exerciseSetsState, setExerciseSetsState] = useState<Record<string, ExerciseSet[]>>(() => {
    const initial: Record<string, ExerciseSet[]> = {};
    session.exercises.forEach((ex) => {
      initial[ex.id] = ex.sets.map((s) => ({ ...s }));
    });
    return initial;
  });

  // Session Timer State (Counts down from duration in seconds)
  const initialDurationSeconds = (session.durationMinutes || 40) * 60;
  const [remainingSeconds, setRemainingSeconds] = useState(initialDurationSeconds);
  const [isPaused, setIsPaused] = useState(false);

  // Rest Timer State
  const [isResting, setIsResting] = useState(false);
  const [restSecondsRemaining, setRestSecondsRemaining] = useState(currentExercise.restSeconds || 60);

  // Modals
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  // Main Session Timer Effect
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Rest Timer Effect
  useEffect(() => {
    if (!isResting) return;

    const restTimer = setInterval(() => {
      setRestSecondsRemaining((prev) => {
        if (prev <= 1) {
          setIsResting(false);
          return currentExercise.restSeconds || 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(restTimer);
  }, [isResting, currentExercise.restSeconds]);

  // Format seconds to MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleToggleSet = (exerciseId: string, setIndex: number) => {
    setExerciseSetsState((prev) => {
      const currentSets = prev[exerciseId] || [];
      const updatedSets = currentSets.map((s, idx) => {
        if (idx !== setIndex) return s;
        const newCompleted = !s.completed;
        // Trigger rest timer if set was marked completed
        if (newCompleted) {
          setIsResting(true);
          setRestSecondsRemaining(currentExercise.restSeconds || 60);
        }
        return { ...s, completed: newCompleted };
      });
      return { ...prev, [exerciseId]: updatedSets };
    });
  };

  const currentSets = exerciseSetsState[currentExercise.id] || currentExercise.sets;

  const handleNextExercise = () => {
    setIsResting(false);
    if (currentExerciseIdx < session.exercises.length - 1) {
      setCurrentExerciseIdx(currentExerciseIdx + 1);
    }
  };

  const handlePrevExercise = () => {
    setIsResting(false);
    if (currentExerciseIdx > 0) {
      setCurrentExerciseIdx(currentExerciseIdx - 1);
    }
  };

  const handleFinishPrompt = () => {
    // Calculate total duration elapsed
    const elapsedSeconds = initialDurationSeconds - remainingSeconds;
    // Update active session sets with state
    const completedSession = {
      ...session,
      exercises: session.exercises.map((ex) => ({
        ...ex,
        sets: exerciseSetsState[ex.id] || ex.sets,
      })),
    };
    finishWorkoutSession(completedSession, program, elapsedSeconds, 'Just Right');
  };

  // Image selection based on program/category
  const exerciseImage =
    session.category.includes('CORE')
      ? '/src/assets/images/workout_core_restore_1793792183444.jpg'
      : session.category.includes('UPPER')
      ? '/src/assets/images/workout_upper_body_1793792183165.jpg'
      : '/src/assets/images/workout_full_body_1793792183786.jpg';

  return (
    <div className="fixed inset-0 z-50 bg-[#191D1B] text-white flex flex-col overflow-hidden">
      {/* 1. Workout Player Header */}
      <header className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between shrink-0 bg-black/40 backdrop-blur-md">
        <button
          onClick={() => setShowInfoModal(true)}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1.5 text-xs"
        >
          <Info className="w-4 h-4 text-[#43B52B]" />
          <span className="hidden sm:inline">Technique Guide</span>
        </button>

        <div className="text-center">
          <div className="text-[10px] font-bold text-[#43B52B] uppercase tracking-wider">
            {program.title}
          </div>
          <div className="text-xs font-bold text-white truncate max-w-[200px] sm:max-w-md">
            {session.title} · Exercise {currentExerciseIdx + 1} of {session.exercises.length}
          </div>
        </div>

        <button
          onClick={() => setShowExitConfirm(true)}
          className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Exit Workout"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* 2. Main Player Body (Scrollable) */}
      <main className="flex-1 overflow-y-auto px-4 py-4 sm:py-6 max-w-4xl w-full mx-auto space-y-6">
        {/* Large Session Countdown Timer Banner */}
        <div className="text-center py-2 relative">
          <div className="text-5xl sm:text-6xl font-black tracking-tight tabular-nums font-mono text-white">
            {formatTime(remainingSeconds)}
          </div>
          <div className="flex items-center justify-center gap-2 mt-2">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                isPaused
                  ? 'bg-amber-500 text-black hover:bg-amber-400'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'RESUME' : 'PAUSE'}</span>
            </button>

            {isResting && (
              <div className="px-3 py-1.5 rounded-full bg-[#43B52B] text-black text-xs font-bold font-mono flex items-center gap-1.5 animate-pulse">
                <Clock className="w-3.5 h-3.5" />
                <span>REST: {restSecondsRemaining}s</span>
                <button
                  onClick={() => setIsResting(false)}
                  className="ml-1 text-[10px] underline cursor-pointer"
                >
                  Skip
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Workout Visual Demo */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-black/60 shadow-2xl h-48 sm:h-64">
          <img
            src={exerciseImage}
            alt={currentExercise.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {currentExercise.targetMuscles.map((muscle) => (
                <span
                  key={muscle}
                  className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold text-[#43B52B]"
                >
                  {muscle}
                </span>
              ))}
              <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold text-slate-300">
                {currentExercise.equipment}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">{currentExercise.name}</h3>
          </div>
        </div>

        {/* Exercise Coaching Instructions */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
          <div className="text-xs font-bold text-[#43B52B] uppercase tracking-wider">
            Movement Form & Breathing Cue
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {currentExercise.instructions}
          </p>
        </div>

        {/* 3. Set Tracking List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>SET TRACKING ({currentSets.filter((s) => s.completed).length}/{currentSets.length})</span>
            <span className="text-[#43B52B] font-mono">Rest interval: {currentExercise.restSeconds}s</span>
          </div>

          <div className="space-y-2">
            {currentSets.map((set, setIdx) => {
              const isDone = set.completed;
              return (
                <button
                  key={set.setNumber}
                  onClick={() => handleToggleSet(currentExercise.id, setIdx)}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer active:scale-99 ${
                    isDone
                      ? 'bg-[#43B52B]/15 border-[#43B52B] text-white shadow-sm'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        isDone ? 'bg-[#43B52B] text-black' : 'bg-white/10 text-white'
                      }`}
                    >
                      {set.setNumber}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold">
                        Set {set.setNumber}: {set.reps} Repetitions
                      </div>
                      {set.weightKg && (
                        <div className="text-[11px] text-[#43B52B]">{set.weightKg} kg target load</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold">
                      {isDone ? 'COMPLETED' : 'TAP TO LOG'}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                        isDone ? 'bg-[#43B52B] text-black' : 'border border-white/20'
                      }`}
                    >
                      {isDone && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* 4. Workout Controls Footer */}
      <footer className="p-4 border-t border-white/10 bg-black/70 backdrop-blur-md flex items-center justify-between gap-3 shrink-0 max-w-4xl w-full mx-auto">
        <button
          onClick={handlePrevExercise}
          disabled={currentExerciseIdx === 0}
          className="p-3 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">PREV</span>
        </button>

        <button
          onClick={handleFinishPrompt}
          className="flex-1 py-3 px-4 rounded-xl bg-[#43B52B] hover:bg-[#2F951E] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#43B52B]/20 transition-all cursor-pointer text-center"
        >
          FINISH WORKOUT
        </button>

        <button
          onClick={handleNextExercise}
          disabled={currentExerciseIdx === session.exercises.length - 1}
          className="p-3 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors"
        >
          <span className="hidden sm:inline">NEXT</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#191D1B] border border-white/10 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Exit Active Workout?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Exiting without finishing means this session's progress will not be logged to your statistics and timeline.
            </p>
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Resume Training
              </button>
              <button
                onClick={() => {
                  setShowExitConfirm(false);
                  closeWorkoutPlayer();
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Exit Session
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Info Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#191D1B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="text-sm font-bold text-white">Technique & Recovery Guidance</div>
              <button
                onClick={() => setShowInfoModal(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <p>
                <strong>Tempo Control:</strong> Lower the weight under complete muscular control (2-3 seconds), pause briefly at the stretch, then initiate the concentric contraction with force.
              </p>
              <p>
                <strong>Rest Timing:</strong> Rest intervals exist to replenish ATP and clear local fatigue. Do not rush into the next set before the rest clock strikes zero.
              </p>
              <p>
                <strong>Stop on Joint Discomfort:</strong> Muscle burn is expected; sharp joint or ligament pinch is not. Stop immediately if you experience pain.
              </p>
            </div>
            <button
              onClick={() => setShowInfoModal(false)}
              className="w-full py-2.5 bg-[#43B52B] text-black font-bold text-xs rounded-xl cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
