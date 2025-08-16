import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, WORKOUT_STATUS } from '../utils/constants';
import { WorkoutSession, WorkoutProgress, TrainingPlan, WorkoutExercise, RestTimer } from '../types/workout';
import { useAuth } from './AuthContext';
import { DataService } from '../services/DataService';

interface WorkoutContextType {
  // Estado do treino
  currentWorkout: WorkoutSession | null;
  workoutProgress: WorkoutProgress | null;
  isWorkoutActive: boolean;
  isWorkoutPaused: boolean;
  isWorkoutMinimized: boolean;
  
  // Timer de descanso
  restTimer: RestTimer | null;
  
  // Funções de controle
  startWorkout: (plan: TrainingPlan) => Promise<void>;
  pauseWorkout: () => Promise<void>;
  resumeWorkout: () => Promise<void>;
  minimizeWorkout: () => Promise<void>;
  maximizeWorkout: () => Promise<void>;
  completeWorkout: (rating?: number, notes?: string) => Promise<void>;
  cancelWorkout: () => Promise<void>;
  
  // Controle de exercícios
  completeSet: (exerciseIndex: number, setNumber: number, weight?: number, reps?: number, duration?: number) => Promise<void>;
  skipExercise: (exerciseIndex: number) => Promise<void>;
  goToExercise: (exerciseIndex: number) => Promise<void>;
  
  // Timer de descanso
  startRestTimer: (duration: number) => void;
  stopRestTimer: () => void;
  
  // Progresso e estatísticas
  updateProgress: () => void;
  getWorkoutSummary: () => {
    totalSets: number;
    completedSets: number;
    timeElapsed: number;
    estimatedTimeRemaining: number;
    progressPercentage: number;
  };
}

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export const WorkoutProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [currentWorkout, setCurrentWorkout] = useState<WorkoutSession | null>(null);
  const [workoutProgress, setWorkoutProgress] = useState<WorkoutProgress | null>(null);
  const [restTimer, setRestTimer] = useState<RestTimer | null>(null);

  // Estados derivados
  const isWorkoutActive = currentWorkout !== null && currentWorkout.status === WORKOUT_STATUS.IN_PROGRESS;
  const isWorkoutPaused = currentWorkout !== null && currentWorkout.status === WORKOUT_STATUS.PAUSED;
  const isWorkoutMinimized = currentWorkout !== null && currentWorkout.status === WORKOUT_STATUS.MINIMIZED;

  // Carregar estado ao inicializar
  useEffect(() => {
    if (user) {
      loadWorkoutState();
    }
  }, [user]);

  const generateWorkoutId = (): string => {
    return `workout_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const startWorkout = async (plan: TrainingPlan): Promise<void> => {
    if (!user) throw new Error('Usuário não autenticado');

    if (currentWorkout) {
      await cancelWorkout();
    }

    const workoutId = generateWorkoutId();
    const now = new Date().toISOString();

    const workoutExercises: WorkoutExercise[] = plan.exercises.map(planExercise => ({
      ...planExercise,
      completedSets: 0,
      currentSet: 1,
      isCompleted: false,
      actualWeight: [],
      actualReps: [],
      actualDuration: [],
    }));

    const newWorkout: WorkoutSession = {
      workoutId,
      planId: plan.treinningPlanId,
      userId: user.id,
      date: now.split('T')[0],
      startTime: now,
      exercises: workoutExercises,
      status: WORKOUT_STATUS.IN_PROGRESS,
      createdAt: now,
      totalPauses: 0,
    };

    setCurrentWorkout(newWorkout);
    updateProgress();
    await saveWorkoutState();
  };

  const pauseWorkout = async (): Promise<void> => {
    if (!currentWorkout) return;

    const updatedWorkout = {
      ...currentWorkout,
      status: WORKOUT_STATUS.PAUSED,
      pausedAt: new Date().toISOString(),
      totalPauses: (currentWorkout.totalPauses || 0) + 1,
    };

    setCurrentWorkout(updatedWorkout);
    await saveWorkoutState();
  };

  const resumeWorkout = async (): Promise<void> => {
    if (!currentWorkout) return;

    const updatedWorkout = {
      ...currentWorkout,
      status: WORKOUT_STATUS.IN_PROGRESS,
      resumedAt: new Date().toISOString(),
    };

    setCurrentWorkout(updatedWorkout);
    await saveWorkoutState();
  };

  const minimizeWorkout = async (): Promise<void> => {
    if (!currentWorkout) return;

    const updatedWorkout = {
      ...currentWorkout,
      status: WORKOUT_STATUS.MINIMIZED,
    };

    setCurrentWorkout(updatedWorkout);
    await saveWorkoutState();
  };

  const maximizeWorkout = async (): Promise<void> => {
    if (!currentWorkout) return;

    const updatedWorkout = {
      ...currentWorkout,
      status: WORKOUT_STATUS.IN_PROGRESS,
    };

    setCurrentWorkout(updatedWorkout);
    await saveWorkoutState();
  };

  const completeWorkout = async (rating?: number, notes?: string): Promise<void> => {
    if (!currentWorkout || !user) return;

    const endTime = new Date().toISOString();
    const startTime = new Date(currentWorkout.startTime);
    const duration = Math.round((new Date(endTime).getTime() - startTime.getTime()) / 1000 / 60);

    const completedWorkout: WorkoutSession = {
      ...currentWorkout,
      endTime,
      duration,
      status: WORKOUT_STATUS.COMPLETED,
      rating,
      notes,
      updatedAt: endTime,
    };

    // Salvar treino concluído no histórico
    await DataService.addUserDataItem(user.id, STORAGE_KEYS.WORKOUT_SESSIONS, completedWorkout);

    // Limpar estado atual
    setCurrentWorkout(null);
    setWorkoutProgress(null);
    stopRestTimer();
    await clearWorkoutState();
  };

  const cancelWorkout = async (): Promise<void> => {
    if (!currentWorkout) return;

    setCurrentWorkout(null);
    setWorkoutProgress(null);
    stopRestTimer();
    await clearWorkoutState();
  };

  const completeSet = async (
    exerciseIndex: number,
    setNumber: number,
    weight?: number,
    reps?: number,
    duration?: number
  ): Promise<void> => {
    if (!currentWorkout) return;

    const updatedExercises = [...currentWorkout.exercises];
    const exercise = updatedExercises[exerciseIndex];

    if (!exercise) return;

    if (weight !== undefined) {
      exercise.actualWeight = exercise.actualWeight || [];
      exercise.actualWeight[setNumber - 1] = weight;
    }

    if (reps !== undefined) {
      exercise.actualReps = exercise.actualReps || [];
      exercise.actualReps[setNumber - 1] = reps;
    }

    if (duration !== undefined) {
      exercise.actualDuration = exercise.actualDuration || [];
      exercise.actualDuration[setNumber - 1] = duration;
    }

    exercise.completedSets = setNumber;
    exercise.currentSet = Math.min(setNumber + 1, exercise.sets);

    if (exercise.completedSets >= exercise.sets) {
      exercise.isCompleted = true;
      exercise.endTime = new Date().toISOString();
    }

    const updatedWorkout = {
      ...currentWorkout,
      exercises: updatedExercises,
      updatedAt: new Date().toISOString(),
    };

    setCurrentWorkout(updatedWorkout);
    updateProgress();
    await saveWorkoutState();
  };

  const skipExercise = async (exerciseIndex: number): Promise<void> => {
    if (!currentWorkout) return;

    const updatedExercises = [...currentWorkout.exercises];
    const exercise = updatedExercises[exerciseIndex];

    if (!exercise) return;

    exercise.isCompleted = true;
    exercise.completedSets = 0;
    exercise.endTime = new Date().toISOString();

    const updatedWorkout = {
      ...currentWorkout,
      exercises: updatedExercises,
      updatedAt: new Date().toISOString(),
    };

    setCurrentWorkout(updatedWorkout);
    updateProgress();
    await saveWorkoutState();
  };

  const goToExercise = async (exerciseIndex: number): Promise<void> => {
    if (!currentWorkout) return;
    updateProgress();
  };

  const startRestTimer = (duration: number): void => {
    const newTimer: RestTimer = {
      duration,
      remaining: duration,
      isActive: true,
      isPaused: false,
      startTime: new Date().toISOString(),
    };

    setRestTimer(newTimer);

    const interval = setInterval(() => {
      setRestTimer(current => {
        if (!current || current.isPaused || !current.isActive) {
          return current;
        }

        const newRemaining = current.remaining - 1;

        if (newRemaining <= 0) {
          clearInterval(interval);
          return {
            ...current,
            remaining: 0,
            isActive: false,
            endTime: new Date().toISOString(),
          };
        }

        return {
          ...current,
          remaining: newRemaining,
        };
      });
    }, 1000);
  };

  const stopRestTimer = (): void => {
    setRestTimer(null);
  };

  const updateProgress = (): void => {
    if (!currentWorkout) {
      setWorkoutProgress(null);
      return;
    }

    const totalExercises = currentWorkout.exercises.length;
    const totalSets = currentWorkout.exercises.reduce((sum, ex) => sum + ex.sets, 0);
    const completedSets = currentWorkout.exercises.reduce((sum, ex) => sum + ex.completedSets, 0);
    
    let currentExerciseIndex = 0;
    for (let i = 0; i < currentWorkout.exercises.length; i++) {
      if (!currentWorkout.exercises[i].isCompleted) {
        currentExerciseIndex = i;
        break;
      }
    }

    const currentExercise = currentWorkout.exercises[currentExerciseIndex];
    const currentSet = currentExercise ? currentExercise.currentSet : 1;

    const progressPercentage = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

    const now = new Date().getTime();
    const startTime = new Date(currentWorkout.startTime).getTime();
    const timeElapsed = Math.round((now - startTime) / 1000);

    const estimatedTimeRemaining = progressPercentage > 0 
      ? Math.round((timeElapsed / progressPercentage) * (100 - progressPercentage))
      : 0;

    const progress: WorkoutProgress = {
      currentExerciseIndex,
      currentSet,
      totalExercises,
      totalSets,
      completedSets,
      progressPercentage,
      timeElapsed,
      estimatedTimeRemaining,
    };

    setWorkoutProgress(progress);
  };

  const getWorkoutSummary = () => {
    if (!workoutProgress) {
      return {
        totalSets: 0,
        completedSets: 0,
        timeElapsed: 0,
        estimatedTimeRemaining: 0,
        progressPercentage: 0,
      };
    }

    return {
      totalSets: workoutProgress.totalSets,
      completedSets: workoutProgress.completedSets,
      timeElapsed: workoutProgress.timeElapsed,
      estimatedTimeRemaining: workoutProgress.estimatedTimeRemaining,
      progressPercentage: workoutProgress.progressPercentage,
    };
  };

  const saveWorkoutState = async (): Promise<void> => {
    if (!user || !currentWorkout) return;

    try {
      const workoutStateKey = `${STORAGE_KEYS.CURRENT_WORKOUT}_${user.id}`;
      await AsyncStorage.setItem(workoutStateKey, JSON.stringify(currentWorkout));
    } catch (error) {
      console.error('Erro ao salvar estado do treino:', error);
    }
  };

  const loadWorkoutState = async (): Promise<void> => {
    if (!user) return;

    try {
      const workoutStateKey = `${STORAGE_KEYS.CURRENT_WORKOUT}_${user.id}`;
      const workoutData = await AsyncStorage.getItem(workoutStateKey);
      
      if (workoutData) {
        const workout: WorkoutSession = JSON.parse(workoutData);
        setCurrentWorkout(workout);
        updateProgress();
      }
    } catch (error) {
      console.error('Erro ao carregar estado do treino:', error);
    }
  };

  const clearWorkoutState = async (): Promise<void> => {
    if (!user) return;

    try {
      const workoutStateKey = `${STORAGE_KEYS.CURRENT_WORKOUT}_${user.id}`;
      await AsyncStorage.removeItem(workoutStateKey);
    } catch (error) {
      console.error('Erro ao limpar estado do treino:', error);
    }
  };

  const contextValue: WorkoutContextType = {
    currentWorkout,
    workoutProgress,
    isWorkoutActive,
    isWorkoutPaused,
    isWorkoutMinimized,
    restTimer,
    startWorkout,
    pauseWorkout,
    resumeWorkout,
    minimizeWorkout,
    maximizeWorkout,
    completeWorkout,
    cancelWorkout,
    completeSet,
    skipExercise,
    goToExercise,
    startRestTimer,
    stopRestTimer,
    updateProgress,
    getWorkoutSummary,
  };

  return (
    <WorkoutContext.Provider value={contextValue}>
      {children}
    </WorkoutContext.Provider>
  );
};

export const useWorkout = (): WorkoutContextType => {
  const context = useContext(WorkoutContext);
  if (context === undefined) {
    throw new Error('useWorkout deve ser usado dentro de um WorkoutProvider');
  }
  return context;
};

export default WorkoutContext;
