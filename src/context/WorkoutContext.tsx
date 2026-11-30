import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  WorkoutProgram,
  WorkoutSession,
  WorkoutHistoryItem,
  AppView,
  FitnessGoal,
  EquipmentPreference,
  ExperienceLevel,
  Challenge,
  Achievement,
  LeaderboardUser,
} from '../types';
import {
  initialUser,
  samplePrograms,
  sampleHistory,
  sampleChallenges,
  sampleAchievements,
  sampleLeaderboard,
} from '../data/mockData';

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
}

interface WorkoutContextType {
  // Navigation & View
  currentView: AppView;
  setCurrentView: (view: AppView) => void;

  // Modals & Flows
  isOnboardingOpen: boolean;
  setIsOnboardingOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  isGetAppModalOpen: boolean;
  setIsGetAppModalOpen: (open: boolean) => void;
  activeSessionForPlayer: WorkoutSession | null;
  activeProgramForPlayer: WorkoutProgram | null;
  startWorkout: (session: WorkoutSession, program: WorkoutProgram) => void;
  closeWorkoutPlayer: () => void;
  completedWorkoutData: {
    session: WorkoutSession;
    program: WorkoutProgram;
    durationSeconds: number;
    setsCompleted: number;
    totalReps: number;
  } | null;
  finishWorkoutSession: (
    session: WorkoutSession,
    program: WorkoutProgram,
    durationSeconds: number,
    feeling: 'Easy' | 'Just Right' | 'Challenging',
    notes?: string
  ) => void;
  clearCompletedWorkoutData: () => void;

  // User Profile
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;

  // Programs
  programs: WorkoutProgram[];
  activeProgram: WorkoutProgram | null;
  setActiveProgram: (programId: string) => void;
  addGeneratedPrograms: (newPrograms: WorkoutProgram[], makeActiveId?: string) => void;
  saveProgram: (programId: string) => void;
  restartProgram: (programId: string) => void;

  // Selected Date in Dashboard
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  nextDate: () => void;
  prevDate: () => void;
  resetToToday: () => void;

  // History & Stats
  history: WorkoutHistoryItem[];
  challenges: Challenge[];
  toggleChallengeEnrollment: (challengeId: string) => void;
  achievements: Achievement[];
  leaderboard: LeaderboardUser[];

  // Toasts
  toasts: ToastMessage[];
  addToast: (type: 'success' | 'info' | 'warning', title: string, message: string) => void;
  removeToast: (id: string) => void;

  // Reset Demo
  resetAllData: () => void;
}

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

const STORAGE_KEY_USER = 'ws_user_profile';
const STORAGE_KEY_PROGRAMS = 'ws_workout_programs';
const STORAGE_KEY_HISTORY = 'ws_workout_history';
const STORAGE_KEY_CHALLENGES = 'ws_challenges';
const STORAGE_KEY_ACHIEVEMENTS = 'ws_achievements';

export const WorkoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isGetAppModalOpen, setIsGetAppModalOpen] = useState(false);

  // Active workout player state
  const [activeSessionForPlayer, setActiveSessionForPlayer] = useState<WorkoutSession | null>(null);
  const [activeProgramForPlayer, setActiveProgramForPlayer] = useState<WorkoutProgram | null>(null);
  const [completedWorkoutData, setCompletedWorkoutData] = useState<{
    session: WorkoutSession;
    program: WorkoutProgram;
    durationSeconds: number;
    setsCompleted: number;
    totalReps: number;
  } | null>(null);

  // Selected date for dashboard schedule
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // User Profile
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      return saved ? JSON.parse(saved) : initialUser;
    } catch {
      return initialUser;
    }
  });

  // Programs
  const [programs, setPrograms] = useState<WorkoutProgram[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROGRAMS);
      return saved ? JSON.parse(saved) : samplePrograms;
    } catch {
      return samplePrograms;
    }
  });

  // History
  const [history, setHistory] = useState<WorkoutHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
      return saved ? JSON.parse(saved) : sampleHistory;
    } catch {
      return sampleHistory;
    }
  });

  // Challenges
  const [challenges, setChallenges] = useState<Challenge[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHALLENGES);
      return saved ? JSON.parse(saved) : sampleChallenges;
    } catch {
      return sampleChallenges;
    }
  });

  // Achievements
  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACHIEVEMENTS);
      return saved ? JSON.parse(saved) : sampleAchievements;
    } catch {
      return sampleAchievements;
    }
  });

  // Leaderboard
  const [leaderboard] = useState<LeaderboardUser[]>(sampleLeaderboard);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRAMS, JSON.stringify(programs));
    } catch (e) {
      console.error(e);
    }
  }, [programs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CHALLENGES, JSON.stringify(challenges));
    } catch (e) {
      console.error(e);
    }
  }, [challenges]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ACHIEVEMENTS, JSON.stringify(achievements));
    } catch (e) {
      console.error(e);
    }
  }, [achievements]);

  const activeProgram = programs.find((p) => p.status === 'active') || programs[0] || null;

  const addToast = (type: 'success' | 'info' | 'warning', title: string, message: string) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
    addToast('success', 'Profile Updated', 'Your fitness preferences have been saved.');
  };

  const setActiveProgram = (programId: string) => {
    setPrograms((prev) =>
      prev.map((p) => ({
        ...p,
        status: p.id === programId ? 'active' : p.status === 'active' ? 'upcoming' : p.status,
      }))
    );
    const selected = programs.find((p) => p.id === programId);
    if (selected) {
      addToast('success', 'Active Protocol Changed', `Now training on "${selected.title}".`);
    }
  };

  const addGeneratedPrograms = (newPrograms: WorkoutProgram[], makeActiveId?: string) => {
    setPrograms((prev) => {
      // If one is designated as active, change existing active to upcoming
      const targetActiveId = makeActiveId || (newPrograms.length > 0 ? newPrograms[0].id : null);
      const updatedExisting = targetActiveId
        ? prev.map((p) => ({
            ...p,
            status: p.status === 'active' ? ('upcoming' as const) : p.status,
          }))
        : prev;

      const preparedNew = newPrograms.map((np, idx) => ({
        ...np,
        status: np.id === targetActiveId ? ('active' as const) : ('upcoming' as const),
      }));

      return [...preparedNew, ...updatedExisting];
    });
    addToast('success', 'Programs Ready', 'Personalized AI programs added to your portfolio.');
  };

  const saveProgram = (programId: string) => {
    setPrograms((prev) =>
      prev.map((p) => (p.id === programId ? { ...p, status: 'saved' as const } : p))
    );
    addToast('info', 'Program Saved', 'Moved to saved programs collection.');
  };

  const restartProgram = (programId: string) => {
    setPrograms((prev) =>
      prev.map((p) => {
        if (p.id !== programId) return p;
        return {
          ...p,
          completionPercentage: 0,
          sessions: p.sessions.map((s) => ({
            ...s,
            completed: false,
            completedDate: undefined,
            exercises: s.exercises.map((e) => ({
              ...e,
              sets: e.sets.map((set) => ({ ...set, completed: false })),
            })),
          })),
        };
      })
    );
    addToast('info', 'Program Reset', 'Session progress cleared to Session 01.');
  };

  const startWorkout = (session: WorkoutSession, program: WorkoutProgram) => {
    setActiveSessionForPlayer(session);
    setActiveProgramForPlayer(program);
  };

  const closeWorkoutPlayer = () => {
    setActiveSessionForPlayer(null);
    setActiveProgramForPlayer(null);
  };

  const finishWorkoutSession = (
    session: WorkoutSession,
    program: WorkoutProgram,
    durationSeconds: number,
    feeling: 'Easy' | 'Just Right' | 'Challenging',
    notes?: string
  ) => {
    // 1. Calculate stats from completed session
    let setsCompleted = 0;
    let totalReps = 0;
    session.exercises.forEach((ex) => {
      ex.sets.forEach((set) => {
        if (set.completed) {
          setsCompleted += 1;
          totalReps += set.reps;
        }
      });
    });

    // 2. Create history item
    const newHistoryItem: WorkoutHistoryItem = {
      id: `hist_${Date.now()}`,
      sessionId: session.id,
      programId: program.id,
      programTitle: program.title,
      sessionTitle: session.title,
      category: session.category,
      completedDate: new Date().toISOString().split('T')[0],
      totalDurationSeconds: Math.max(durationSeconds, 60),
      exercisesCompleted: session.exercises.length,
      setsCompleted: setsCompleted || session.exercises.length * 3,
      totalReps: totalReps || session.exercises.length * 30,
      feedbackFeeling: feeling,
      notes,
    };

    setHistory((prev) => [newHistoryItem, ...prev]);

    // 3. Mark session completed and update program percentage
    setPrograms((prev) =>
      prev.map((p) => {
        if (p.id !== program.id) return p;
        const updatedSessions = p.sessions.map((s) =>
          s.id === session.id
            ? { ...s, completed: true, completedDate: new Date().toISOString() }
            : s
        );
        const completedCount = updatedSessions.filter((s) => s.completed).length;
        const completionPercentage = Math.round((completedCount / updatedSessions.length) * 100);

        return {
          ...p,
          sessions: updatedSessions,
          completionPercentage,
          status: completionPercentage === 100 ? ('completed' as const) : p.status,
        };
      })
    );

    // 4. Update achievements progress
    setAchievements((prev) =>
      prev.map((ach) => {
        if (ach.id === 'ach_01') return { ...ach, unlocked: true, progress: 1 };
        if (ach.id === 'ach_03') {
          const nextProg = ach.progress + 1;
          return {
            ...ach,
            progress: nextProg,
            unlocked: nextProg >= ach.maxProgress,
          };
        }
        if (ach.id === 'ach_04') {
          const nextReps = ach.progress + (totalReps || 90);
          return {
            ...ach,
            progress: nextReps,
            unlocked: nextReps >= ach.maxProgress,
          };
        }
        return ach;
      })
    );

    // 5. Close player and set completion reflection state
    setActiveSessionForPlayer(null);
    setActiveProgramForPlayer(null);
    setCompletedWorkoutData({
      session,
      program,
      durationSeconds,
      setsCompleted: setsCompleted || session.exercises.length * 3,
      totalReps: totalReps || session.exercises.length * 30,
    });
  };

  const clearCompletedWorkoutData = () => {
    setCompletedWorkoutData(null);
  };

  const toggleChallengeEnrollment = (challengeId: string) => {
    setChallenges((prev) =>
      prev.map((ch) => {
        if (ch.id !== challengeId) return ch;
        const newStatus = !ch.userEnrolled;
        if (newStatus) {
          addToast('success', 'Challenge Joined', `You joined "${ch.title}"!`);
        }
        return {
          ...ch,
          userEnrolled: newStatus,
          participantsCount: newStatus ? ch.participantsCount + 1 : ch.participantsCount - 1,
        };
      })
    );
  };

  // Date Navigation
  const nextDate = () => {
    setSelectedDate((prev) => {
      const next = new Date(prev);
      next.setDate(next.getDate() + 1);
      return next;
    });
  };

  const prevDate = () => {
    setSelectedDate((prev) => {
      const prevD = new Date(prev);
      prevD.setDate(prevD.getDate() - 1);
      return prevD;
    });
  };

  const resetToToday = () => {
    setSelectedDate(new Date());
  };

  const resetAllData = () => {
    setUser(initialUser);
    setPrograms(samplePrograms);
    setHistory(sampleHistory);
    setChallenges(sampleChallenges);
    setAchievements(sampleAchievements);
    localStorage.removeItem(STORAGE_KEY_USER);
    localStorage.removeItem(STORAGE_KEY_PROGRAMS);
    localStorage.removeItem(STORAGE_KEY_HISTORY);
    localStorage.removeItem(STORAGE_KEY_CHALLENGES);
    localStorage.removeItem(STORAGE_KEY_ACHIEVEMENTS);
    addToast('info', 'Data Restored', 'App data reset to default demo state.');
  };

  return (
    <WorkoutContext.Provider
      value={{
        currentView,
        setCurrentView,
        isOnboardingOpen,
        setIsOnboardingOpen,
        isProfileOpen,
        setIsProfileOpen,
        isGetAppModalOpen,
        setIsGetAppModalOpen,
        activeSessionForPlayer,
        activeProgramForPlayer,
        startWorkout,
        closeWorkoutPlayer,
        completedWorkoutData,
        finishWorkoutSession,
        clearCompletedWorkoutData,
        user,
        updateUser,
        programs,
        activeProgram,
        setActiveProgram,
        addGeneratedPrograms,
        saveProgram,
        restartProgram,
        selectedDate,
        setSelectedDate,
        nextDate,
        prevDate,
        resetToToday,
        history,
        challenges,
        toggleChallengeEnrollment,
        achievements,
        leaderboard,
        toasts,
        addToast,
        removeToast,
        resetAllData,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
};

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
};
