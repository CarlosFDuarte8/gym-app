import { WorkoutStatus } from '../utils/constants';

export interface Exercise {
  exerciseId: number;
  categoryId: number;
  name: string;
  description: string;
  image: string;
  instructions?: string;
  muscleGroups?: string[];
  equipment?: string;
  difficulty?: 'Iniciante' | 'Intermediário' | 'Avançado';
}

export interface PlanExercise {
  exerciseId: number;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number; // em segundos para exercícios isométricos
  restTime?: number; // tempo de descanso específico para este exercício
  notes?: string;
}

export interface TrainingPlan {
  treinningPlanId: number;
  name: string;
  description: string;
  exercises: PlanExercise[];
  restTime: number; // tempo padrão de descanso entre exercícios
  type: string;
  intensity: 'Baixo' | 'Médio' | 'Alto';
  duration: number; // duração estimada em minutos
  recommendedDays: string[];
  goal?: string;
  level?: 'Iniciante' | 'Intermediário' | 'Avançado';
  createdAt: string;
  updatedAt?: string;
  userId?: string;
  isActive?: boolean;
}

export interface WorkoutExercise extends PlanExercise {
  completedSets: number;
  currentSet: number;
  isCompleted: boolean;
  actualWeight?: number[];
  actualReps?: number[];
  actualDuration?: number[];
  startTime?: string;
  endTime?: string;
}

export interface WorkoutSession {
  workoutId: string;
  planId: number;
  userId: string;
  date: string;
  startTime: string;
  endTime?: string;
  duration?: number; // duração real em minutos
  exercises: WorkoutExercise[];
  status: WorkoutStatus;
  notes?: string;
  rating?: number; // 1-5
  calories?: number;
  createdAt: string;
  updatedAt?: string;
  pausedAt?: string;
  resumedAt?: string;
  totalPauses?: number;
}

export interface WorkoutProgress {
  currentExerciseIndex: number;
  currentSet: number;
  totalExercises: number;
  totalSets: number;
  completedSets: number;
  progressPercentage: number;
  timeElapsed: number; // em segundos
  estimatedTimeRemaining: number; // em segundos
}

export interface WorkoutStats {
  totalWorkouts: number;
  totalDuration: number; // em minutos
  averageDuration: number;
  averageRating: number;
  currentStreak: number;
  longestStreak: number;
  weeklyAverage: number;
  monthlyAverage: number;
  favoriteExercises: { exerciseId: number; count: number }[];
  progressTrend: 'up' | 'down' | 'stable';
}

export interface PersonalRecord {
  id: string;
  exerciseId: number;
  userId: string;
  type: 'weight' | 'reps' | 'duration' | 'volume';
  value: number;
  unit: string;
  date: string;
  workoutId: string;
  previousRecord?: number;
  improvement?: number;
}

export interface WorkoutTemplate {
  templateId: string;
  name: string;
  description: string;
  exercises: PlanExercise[];
  type: 'Aquecimento' | 'Principal' | 'Finalizador' | 'Cardio' | 'Força' | 'Flexibilidade';
  duration: number;
  userId?: string;
  isPublic: boolean;
  createdAt: string;
}

export interface RestTimer {
  duration: number; // em segundos
  remaining: number;
  isActive: boolean;
  isPaused: boolean;
  startTime?: string;
  endTime?: string;
}
