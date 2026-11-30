import {
  UserProfile,
  WorkoutProgram,
  WorkoutHistoryItem,
  Challenge,
  Achievement,
  LeaderboardUser,
} from '../types';

export const initialUser: UserProfile = {
  id: 'usr_001',
  name: 'Maya Rivera',
  email: 'maya.rivera@workoutstudio.com',
  age: 29,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  fitnessGoal: 'Strength',
  equipmentPreference: 'Dumbbells',
  experienceLevel: 'Intermediate',
  weeklyFrequency: 4,
  preferredDurationMinutes: 40,
  limitations: 'Mild lower back sensitivity',
  notificationsEnabled: true,
  joinedDate: '2026-09-15',
};

export const samplePrograms: WorkoutProgram[] = [
  {
    id: 'prog_core_restore',
    title: 'Core & Restore: Post-Natal Tummy Transformation',
    description:
      'A progressive restorative regimen designed to safely rebuild deep core stability, pelvic floor resilience, and functional postural strength.',
    durationWeeks: 4,
    difficulty: 'Beginner',
    goal: 'Tone',
    equipment: 'Bodyweight Only',
    coverImage: '/src/assets/images/workout_core_restore_1793792183444.jpg',
    status: 'active',
    completionPercentage: 25,
    createdAt: '2026-11-01',
    sessions: [
      {
        id: 'sess_cr_01',
        programId: 'prog_core_restore',
        sessionNumber: 1,
        title: 'Gentle Core Activation',
        durationMinutes: 35,
        category: 'CORE',
        completed: true,
        completedDate: '2026-11-02',
        exercises: [
          {
            id: 'ex_cr_01',
            name: 'Diaphragmatic Breathing & Pelvic Tilt',
            targetMuscles: ['Transverse Abdominis', 'Pelvic Floor'],
            equipment: 'Mat',
            restSeconds: 45,
            instructions:
              'Lie supine with knees bent. Inhale deeply through the ribs, then exhale gently engaging the pelvic floor and flattening lower back.',
            sets: [
              { setNumber: 1, reps: 10, completed: true },
              { setNumber: 2, reps: 10, completed: true },
              { setNumber: 3, reps: 10, completed: true },
            ],
          },
          {
            id: 'ex_cr_02',
            name: 'Supine Heel Slides',
            targetMuscles: ['Lower Abs', 'Hip Flexors'],
            equipment: 'Bodyweight',
            restSeconds: 45,
            instructions:
              'Maintain neutral spine while slowly extending one heel across the mat and drawing it back with core control.',
            sets: [
              { setNumber: 1, reps: 12, completed: true },
              { setNumber: 2, reps: 12, completed: true },
              { setNumber: 3, reps: 12, completed: true },
            ],
          },
          {
            id: 'ex_cr_03',
            name: 'Modified Glute Bridge Hold',
            targetMuscles: ['Gluteus Maximus', 'Core Stability'],
            equipment: 'Bodyweight',
            restSeconds: 60,
            instructions:
              'Drive through heels to elevate hips. Squeeze glutes at top for 3 seconds while maintaining rib cage down.',
            sets: [
              { setNumber: 1, reps: 12, completed: true },
              { setNumber: 2, reps: 12, completed: true },
            ],
          },
        ],
      },
      {
        id: 'sess_cr_02',
        programId: 'prog_core_restore',
        sessionNumber: 2,
        title: 'Full Body Reintroduction',
        durationMinutes: 40,
        category: 'FULL BODY',
        completed: true,
        completedDate: '2026-11-03',
        exercises: [
          {
            id: 'ex_cr_04',
            name: 'Bodyweight Box Squats',
            targetMuscles: ['Quadriceps', 'Glutes'],
            equipment: 'Bodyweight',
            restSeconds: 60,
            instructions:
              'Sit back with tall posture until thighs gently touch the bench/box, pause, then press through the floor to stand.',
            sets: [
              { setNumber: 1, reps: 12, completed: true },
              { setNumber: 2, reps: 12, completed: true },
              { setNumber: 3, reps: 12, completed: true },
            ],
          },
          {
            id: 'ex_cr_05',
            name: 'Wall Push-Ups',
            targetMuscles: ['Pectorals', 'Triceps', 'Serratus'],
            equipment: 'Wall',
            restSeconds: 45,
            instructions:
              'Stand arm length from wall. Incline body in plank alignment, lower chest with elbows at 45 degrees, and press away smoothly.',
            sets: [
              { setNumber: 1, reps: 10, completed: true },
              { setNumber: 2, reps: 10, completed: true },
              { setNumber: 3, reps: 10, completed: true },
            ],
          },
        ],
      },
      {
        id: 'sess_cr_03',
        programId: 'prog_core_restore',
        sessionNumber: 3,
        title: 'Core & Pelvic Floor Focus',
        durationMinutes: 35,
        category: 'CORE, PELVIC FLOOR',
        completed: false,
        exercises: [
          {
            id: 'ex_cr_06',
            name: 'Quadruped Bird Dog Holds',
            targetMuscles: ['Multifidus', 'Erector Spinae', 'Glutes'],
            equipment: 'Mat',
            restSeconds: 60,
            instructions:
              'On hands and knees, extend opposite arm and leg horizontally. Pause for 3 seconds with hips level without arching.',
            sets: [
              { setNumber: 1, reps: 10, completed: false },
              { setNumber: 2, reps: 10, completed: false },
              { setNumber: 3, reps: 10, completed: false },
            ],
          },
          {
            id: 'ex_cr_07',
            name: 'Side Lying Clamshells',
            targetMuscles: ['Gluteus Medius', 'External Rotators'],
            equipment: 'Bodyweight',
            restSeconds: 45,
            instructions:
              'Lie on side with knees bent at 90 degrees. Rotate top knee upward while keeping feet touching and pelvis motionless.',
            sets: [
              { setNumber: 1, reps: 15, completed: false },
              { setNumber: 2, reps: 15, completed: false },
            ],
          },
          {
            id: 'ex_cr_08',
            name: 'Dead Bug Arm Only Progression',
            targetMuscles: ['Transverse Abdominis', 'Anterior Core'],
            equipment: 'Mat',
            restSeconds: 60,
            instructions:
              'Lie on back with legs in tabletop. Lower one arm overhead while actively imprinting your spine to prevent rib flare.',
            sets: [
              { setNumber: 1, reps: 12, completed: false },
              { setNumber: 2, reps: 12, completed: false },
            ],
          },
        ],
      },
      {
        id: 'sess_cr_04',
        programId: 'prog_core_restore',
        sessionNumber: 4,
        title: 'Building Core Stability',
        durationMinutes: 40,
        category: 'CORE',
        completed: false,
        exercises: [
          {
            id: 'ex_cr_09',
            name: 'Elevated Forearm Plank',
            targetMuscles: ['Full Abdominal Wall', 'Shoulders'],
            equipment: 'Bench',
            restSeconds: 60,
            instructions:
              'Forearms on sturdy elevated surface. Hold active hollow body posture with glutes squeezed for 30 seconds.',
            sets: [
              { setNumber: 1, reps: 30, completed: false },
              { setNumber: 2, reps: 30, completed: false },
              { setNumber: 3, reps: 30, completed: false },
            ],
          },
          {
            id: 'ex_cr_10',
            name: 'Supported Pallof Press Iso Hold',
            targetMuscles: ['Anti-Rotation Core', 'Obliques'],
            equipment: 'Resistance Band / Cable',
            restSeconds: 45,
            instructions:
              'Stand tall with band anchored at chest height. Press hands forward and resist trunk rotation for 5 seconds per rep.',
            sets: [
              { setNumber: 1, reps: 8, completed: false },
              { setNumber: 2, reps: 8, completed: false },
            ],
          },
        ],
      },
      {
        id: 'sess_cr_05',
        programId: 'prog_core_restore',
        sessionNumber: 5,
        title: 'Progressive Full Body',
        durationMinutes: 45,
        category: 'FULL BODY',
        completed: false,
        exercises: [
          {
            id: 'ex_cr_11',
            name: 'Goblet Squat (Light Dumbbell)',
            targetMuscles: ['Quadriceps', 'Core', 'Upper Back'],
            equipment: 'Dumbbells',
            restSeconds: 60,
            instructions:
              'Hold dumbbell vertically against chest. Lower into full control squat keeping elbows tucked inside knees.',
            sets: [
              { setNumber: 1, reps: 10, weightKg: 8, completed: false },
              { setNumber: 2, reps: 10, weightKg: 8, completed: false },
              { setNumber: 3, reps: 10, weightKg: 8, completed: false },
            ],
          },
        ],
      },
      {
        id: 'sess_cr_06',
        programId: 'prog_core_restore',
        sessionNumber: 6,
        title: 'Core & Oblique Awakening',
        durationMinutes: 35,
        category: 'CORE, OBLIQUES',
        completed: false,
        exercises: [
          {
            id: 'ex_cr_12',
            name: 'Supported Side Plank (Knees Bent)',
            targetMuscles: ['Internal & External Obliques', 'QL'],
            equipment: 'Mat',
            restSeconds: 60,
            instructions:
              'Rest on forearm with knees bent behind you. Lift hips until body forms a straight line from shoulder to knee.',
            sets: [
              { setNumber: 1, reps: 25, completed: false },
              { setNumber: 2, reps: 25, completed: false },
            ],
          },
        ],
      },
      {
        id: 'sess_cr_07',
        programId: 'prog_core_restore',
        sessionNumber: 7,
        title: 'Core Strength & Endurance',
        durationMinutes: 45,
        category: 'FULL BODY',
        completed: false,
        exercises: [
          {
            id: 'ex_cr_13',
            name: 'Kettlebell Deadlift to Stride',
            targetMuscles: ['Hamstrings', 'Posterior Chain'],
            equipment: 'Basic Equipment',
            restSeconds: 60,
            instructions:
              'Hinge at hips with neutral spine to pick up weight, drive hips through to stand with authoritative lockout.',
            sets: [
              { setNumber: 1, reps: 10, weightKg: 12, completed: false },
              { setNumber: 2, reps: 10, weightKg: 12, completed: false },
            ],
          },
        ],
      },
      {
        id: 'sess_cr_08',
        programId: 'prog_core_restore',
        sessionNumber: 8,
        title: 'Functional Full Body Integration',
        durationMinutes: 50,
        category: 'FULL BODY',
        completed: false,
        exercises: [
          {
            id: 'ex_cr_14',
            name: 'Farmer Walk Carry',
            targetMuscles: ['Grip', 'Traps', 'Braced Core'],
            equipment: 'Dumbbells',
            restSeconds: 60,
            instructions:
              'Carry heavy weights by your sides with upright posture, steady cadence, and braced midsection for 40 meters.',
            sets: [
              { setNumber: 1, reps: 40, weightKg: 14, completed: false },
              { setNumber: 2, reps: 40, weightKg: 14, completed: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'prog_upper_strength',
    title: 'Upper Body Strength & Postural Hypertrophy',
    description:
      'Hypertrophy and strength development targeting shoulders, chest, back width, and arm mechanics with precise rest intervals.',
    durationWeeks: 4,
    difficulty: 'Intermediate',
    goal: 'Strength',
    equipment: 'Dumbbells',
    coverImage: '/src/assets/images/workout_upper_body_1793792183165.jpg',
    status: 'upcoming',
    completionPercentage: 0,
    createdAt: '2026-10-28',
    sessions: [
      {
        id: 'sess_us_01',
        programId: 'prog_upper_strength',
        sessionNumber: 1,
        title: 'Push-Pull Foundation',
        durationMinutes: 45,
        category: 'UPPER BODY',
        completed: false,
        exercises: [
          {
            id: 'ex_us_01',
            name: 'Dumbbell Incline Bench Press',
            targetMuscles: ['Upper Chest', 'Front Delts', 'Triceps'],
            equipment: 'Dumbbells',
            restSeconds: 75,
            instructions:
              'Set bench to 30 degrees. Retract shoulder blades, press dumbbells upward in a gentle arc while maintaining elbow tracking.',
            sets: [
              { setNumber: 1, reps: 10, weightKg: 18, completed: false },
              { setNumber: 2, reps: 10, weightKg: 18, completed: false },
              { setNumber: 3, reps: 8, weightKg: 20, completed: false },
            ],
          },
          {
            id: 'ex_us_02',
            name: 'Single-Arm Dumbbell Row',
            targetMuscles: ['Latissimus Dorsi', 'Rhomboids'],
            equipment: 'Dumbbells',
            restSeconds: 60,
            instructions:
              'Support one knee and hand on flat bench. Pull dumbbell towards hip pocket keeping torso rigid and squeezing back at peak.',
            sets: [
              { setNumber: 1, reps: 12, weightKg: 16, completed: false },
              { setNumber: 2, reps: 12, weightKg: 16, completed: false },
              { setNumber: 3, reps: 10, weightKg: 18, completed: false },
            ],
          },
          {
            id: 'ex_us_03',
            name: 'Seated Dumbbell Shoulder Press',
            targetMuscles: ['Anterior & Lateral Deltoids'],
            equipment: 'Dumbbells',
            restSeconds: 60,
            instructions:
              'Press smoothly overhead without arching the lower back. Lock out elbows softly and control the 3-second descent.',
            sets: [
              { setNumber: 1, reps: 10, weightKg: 14, completed: false },
              { setNumber: 2, reps: 10, weightKg: 14, completed: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'prog_full_fitness',
    title: 'Full Body Athletic Conditioning',
    description:
      'High-yield compound training combining functional strength with metabolic intervals for maximum stamina and lean mass.',
    durationWeeks: 4,
    difficulty: 'Intermediate',
    goal: 'General Fitness',
    equipment: 'Basic Equipment',
    coverImage: '/src/assets/images/workout_full_body_1793792183786.jpg',
    status: 'saved',
    completionPercentage: 0,
    createdAt: '2026-10-25',
    sessions: [
      {
        id: 'sess_fb_01',
        programId: 'prog_full_fitness',
        sessionNumber: 1,
        title: 'Kinetic Chain Activation',
        durationMinutes: 40,
        category: 'FULL BODY',
        completed: false,
        exercises: [
          {
            id: 'ex_fb_01',
            name: 'Kettlebell Russian Swings',
            targetMuscles: ['Glutes', 'Hamstrings', 'Lats'],
            equipment: 'Kettlebell',
            restSeconds: 60,
            instructions:
              'Hinge deeply at hips, explode forward driving hips through to propel bell to eye level without using arm lift.',
            sets: [
              { setNumber: 1, reps: 15, weightKg: 16, completed: false },
              { setNumber: 2, reps: 15, weightKg: 16, completed: false },
              { setNumber: 3, reps: 15, weightKg: 20, completed: false },
            ],
          },
        ],
      },
    ],
  },
];

export const sampleHistory: WorkoutHistoryItem[] = [
  {
    id: 'hist_01',
    sessionId: 'sess_cr_01',
    programId: 'prog_core_restore',
    programTitle: 'Core & Restore',
    sessionTitle: 'Gentle Core Activation',
    category: 'CORE',
    completedDate: '2026-11-02',
    totalDurationSeconds: 2100, // 35 min
    exercisesCompleted: 3,
    setsCompleted: 8,
    totalReps: 92,
    feedbackFeeling: 'Just Right',
    notes: 'Felt deep lower abdominal engagement without lumbar strain.',
  },
  {
    id: 'hist_02',
    sessionId: 'sess_cr_02',
    programId: 'prog_core_restore',
    programTitle: 'Core & Restore',
    sessionTitle: 'Full Body Reintroduction',
    category: 'FULL BODY',
    completedDate: '2026-11-03',
    totalDurationSeconds: 2400, // 40 min
    exercisesCompleted: 2,
    setsCompleted: 6,
    totalReps: 66,
    feedbackFeeling: 'Challenging',
    notes: 'Good rhythm on box squats, felt great.',
  },
];

export const sampleChallenges: Challenge[] = [
  {
    id: 'chal_01',
    title: '7-Day Consistency Sprint',
    description: 'Complete at least 4 guided sessions in 7 calendar days to establish training rhythm.',
    durationDays: 7,
    participantsCount: 1420,
    userEnrolled: true,
    progressPercent: 50,
    rewardPoints: 250,
    category: 'Consistency',
  },
  {
    id: 'chal_02',
    title: '30-Day Strength Architecture',
    description: 'Log 16 resistance sessions within one month to build progressive muscular density.',
    durationDays: 30,
    participantsCount: 890,
    userEnrolled: false,
    progressPercent: 12,
    rewardPoints: 1000,
    category: 'Strength',
  },
  {
    id: 'chal_03',
    title: 'Core Precision Challenge',
    description: 'Master 10 foundational core stability protocols with zero skipped sets.',
    durationDays: 14,
    participantsCount: 2150,
    userEnrolled: true,
    progressPercent: 70,
    rewardPoints: 500,
    category: 'Core',
  },
];

export const sampleAchievements: Achievement[] = [
  {
    id: 'ach_01',
    title: 'First Workout',
    description: 'Completed your first guided session in WorkoutStudio.',
    iconName: 'Award',
    unlocked: true,
    progress: 1,
    maxProgress: 1,
    unlockedAt: '2026-11-02',
  },
  {
    id: 'ach_02',
    title: '7-Day Streak',
    description: 'Train or log activity across consecutive daily cycles.',
    iconName: 'Flame',
    unlocked: false,
    progress: 2,
    maxProgress: 7,
  },
  {
    id: 'ach_03',
    title: 'Consistency Champion',
    description: 'Complete 10 total guided training protocols.',
    iconName: 'Target',
    unlocked: false,
    progress: 2,
    maxProgress: 10,
  },
  {
    id: 'ach_04',
    title: 'Strength Builder',
    description: 'Surpass 1,000 total recorded repetitions across your workouts.',
    iconName: 'Dumbbell',
    unlocked: false,
    progress: 158,
    maxProgress: 1000,
  },
  {
    id: 'ach_05',
    title: 'Program Finisher',
    description: 'Finish all scheduled sessions in an active training protocol.',
    iconName: 'Trophy',
    unlocked: false,
    progress: 2,
    maxProgress: 8,
  },
];

export const sampleLeaderboard: LeaderboardUser[] = [
  { rank: 1, name: 'Marcus Vance', workoutsCompleted: 28, points: 3450, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
  { rank: 2, name: 'Elena Rostova', workoutsCompleted: 26, points: 3210, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { rank: 3, name: 'Devon Clarke', workoutsCompleted: 24, points: 2980, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
  { rank: 4, name: 'Maya Rivera (You)', workoutsCompleted: 2, points: 450, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', isCurrentUser: true },
  { rank: 5, name: 'Sarah Jin', workoutsCompleted: 21, points: 2400, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80' },
  { rank: 6, name: 'Liam Murphy', workoutsCompleted: 19, points: 2150, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80' },
];
