export type FitnessGoal =
  | 'Weight Loss'
  | 'Strength'
  | 'Tone'
  | 'Mobility & Flexibility'
  | 'Back/Knee Pain Relief'
  | 'Gain Muscles'
  | 'Cardio'
  | 'Endurance'
  | 'General Fitness'
  | 'Senior-Friendly Workouts';

export type EquipmentPreference =
  | 'Bodyweight Only'
  | 'Dumbbells'
  | 'Basic Equipment'
  | 'Cable Machine Only'
  | 'Full Gym';

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ExerciseSet {
  setNumber: number;
  reps: number;
  weightKg?: number;
  completed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  targetMuscles: string[];
  equipment: string;
  sets: ExerciseSet[];
  restSeconds: number;
  instructions: string;
  imageUrl?: string;
  tips?: string;
}

export interface WorkoutSession {
  id: string;
  programId: string;
  sessionNumber: number;
  title: string;
  durationMinutes: number;
  category: string; // e.g. "CORE", "FULL BODY", "UPPER BODY"
  completed: boolean;
  completedDate?: string;
  exercises: Exercise[];
}

export interface WorkoutProgram {
  id: string;
  userId?: string;
  title: string;
  description: string;
  durationWeeks: number;
  difficulty: Difficulty;
  goal: FitnessGoal | string;
  equipment: EquipmentPreference | string;
  coverImage: string;
  status: 'active' | 'upcoming' | 'completed' | 'saved';
  completionPercentage: number;
  isAiGenerated?: boolean;
  createdAt: string;
  sessions: WorkoutSession[];
}

export interface WorkoutHistoryItem {
  id: string;
  sessionId: string;
  programId: string;
  programTitle: string;
  sessionTitle: string;
  category: string;
  completedDate: string; // ISO date
  totalDurationSeconds: number;
  exercisesCompleted: number;
  setsCompleted: number;
  totalReps: number;
  feedbackFeeling: 'Easy' | 'Just Right' | 'Challenging';
  notes?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  participantsCount: number;
  userEnrolled: boolean;
  progressPercent: number;
  rewardPoints: number;
  category: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  unlockedAt?: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  workoutsCompleted: number;
  points: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  avatar: string;
  fitnessGoal: FitnessGoal;
  equipmentPreference: EquipmentPreference;
  experienceLevel: ExperienceLevel;
  weeklyFrequency: number; // e.g. 3, 4, 5
  preferredDurationMinutes: number; // e.g. 35, 45, 60
  limitations: string;
  notificationsEnabled: boolean;
  joinedDate: string;
}

export type AppView =
  | 'landing'
  | 'dashboard'
  | 'plans'
  | 'create'
  | 'stats'
  | 'arena'
  | 'privacy'
  | 'terms'
  | 'safety';
