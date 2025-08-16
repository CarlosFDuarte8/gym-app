import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { TrainingPlan, Exercise } from '../types/workout';
import { DataService } from '../services/DataService';
import { STORAGE_KEYS } from '../utils/constants';
import { useAuth } from './AuthContext';

interface TrainingPlanContextType {
  // Estado dos planos
  plans: TrainingPlan[];
  exercises: Exercise[];
  isLoading: boolean;
  
  // CRUD de planos
  createPlan: (plan: Omit<TrainingPlan, 'treinningPlanId' | 'createdAt' | 'userId'>) => Promise<TrainingPlan>;
  updatePlan: (planId: number, updates: Partial<TrainingPlan>) => Promise<void>;
  deletePlan: (planId: number) => Promise<void>;
  getPlanById: (planId: number) => TrainingPlan | undefined;
  
  // Filtros e busca
  getPlansByDay: (day: string) => TrainingPlan[];
  getPlansByType: (type: string) => TrainingPlan[];
  searchPlans: (query: string) => TrainingPlan[];
  
  // Exercícios
  getExerciseById: (exerciseId: number) => Exercise | undefined;
  getExercisesByCategory: (categoryId: number) => Exercise[];
  
  // Progresso de planos
  getPlanProgress: (planId: number) => Promise<{
    totalWorkouts: number;
    completedWorkouts: number;
    lastWorkout?: string;
    nextWorkout?: number;
  }>;
  
  // Carregamento de dados
  refreshData: () => Promise<void>;
  clearAllData: () => Promise<void>;
}

const TrainingPlanContext = createContext<TrainingPlanContextType | undefined>(undefined);

export const TrainingPlanProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [plans, setPlans] = useState<TrainingPlan[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refreshData = useCallback(async (): Promise<void> => {
    if (!user) return;

    setIsLoading(true);
    try {
      // Verificar se os dados do usuário foram inicializados
      const isInitialized = await DataService.isUserDataInitialized(user.id);
      if (!isInitialized) {
        await DataService.initializeUserData(user.id);
      }

      // Carregar planos e exercícios
      const [plansData, exercisesData] = await Promise.all([
        DataService.getUserData<TrainingPlan>(user.id, STORAGE_KEYS.TRAINING_PLANS),
        DataService.getUserData<Exercise>(user.id, STORAGE_KEYS.EXERCISES),
      ]);

      setPlans(plansData);
      setExercises(exercisesData);
    } catch (error) {
      console.error('Erro ao carregar dados dos planos:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  // Carregar dados quando o usuário muda
  useEffect(() => {
    if (user) {
      refreshData();
    } else {
      setPlans([]);
      setExercises([]);
    }
  }, [user, refreshData]);

  const createPlan = async (planData: Omit<TrainingPlan, 'treinningPlanId' | 'createdAt' | 'userId'>): Promise<TrainingPlan> => {
    if (!user) throw new Error('Usuário não autenticado');

    try {
      const nextId = await DataService.getNextId<TrainingPlan>(user.id, STORAGE_KEYS.TRAINING_PLANS, 'treinningPlanId');
      
      const newPlan: TrainingPlan = {
        ...planData,
        treinningPlanId: nextId,
        userId: user.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      };

      await DataService.addUserDataItem(user.id, STORAGE_KEYS.TRAINING_PLANS, newPlan);
      
      // Atualizar estado local
      setPlans(prev => [...prev, newPlan]);
      
      return newPlan;
    } catch (error) {
      console.error('Erro ao criar plano:', error);
      throw error;
    }
  };

  const updatePlan = async (planId: number, updates: Partial<TrainingPlan>): Promise<void> => {
    if (!user) throw new Error('Usuário não autenticado');

    try {
      const existingPlan = plans.find(p => p.treinningPlanId === planId);
      if (!existingPlan) {
        throw new Error('Plano não encontrado');
      }

      const updatedPlan: TrainingPlan = {
        ...existingPlan,
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      await DataService.updateUserDataItem(
        user.id, 
        STORAGE_KEYS.TRAINING_PLANS, 
        planId, 
        updatedPlan, 
        'treinningPlanId'
      );

      // Atualizar estado local
      setPlans(prev => prev.map(p => p.treinningPlanId === planId ? updatedPlan : p));
    } catch (error) {
      console.error('Erro ao atualizar plano:', error);
      throw error;
    }
  };

  const deletePlan = async (planId: number): Promise<void> => {
    if (!user) throw new Error('Usuário não autenticado');

    try {
      await DataService.removeUserDataItem(
        user.id, 
        STORAGE_KEYS.TRAINING_PLANS, 
        planId, 
        'treinningPlanId'
      );

      // Atualizar estado local
      setPlans(prev => prev.filter(p => p.treinningPlanId !== planId));
    } catch (error) {
      console.error('Erro ao deletar plano:', error);
      throw error;
    }
  };

  const getPlanById = (planId: number): TrainingPlan | undefined => {
    return plans.find(p => p.treinningPlanId === planId);
  };

  const getPlansByDay = (day: string): TrainingPlan[] => {
    return plans.filter(plan => 
      plan.recommendedDays.includes(day) && plan.isActive !== false
    );
  };

  const getPlansByType = (type: string): TrainingPlan[] => {
    return plans.filter(plan => 
      plan.type.toLowerCase().includes(type.toLowerCase()) && plan.isActive !== false
    );
  };

  const searchPlans = (query: string): TrainingPlan[] => {
    const searchTerm = query.toLowerCase();
    return plans.filter(plan => 
      (plan.name.toLowerCase().includes(searchTerm) ||
       plan.description.toLowerCase().includes(searchTerm) ||
       plan.goal?.toLowerCase().includes(searchTerm) ||
       plan.type.toLowerCase().includes(searchTerm)) &&
      plan.isActive !== false
    );
  };

  const getExerciseById = (exerciseId: number): Exercise | undefined => {
    return exercises.find(e => e.exerciseId === exerciseId);
  };

  const getExercisesByCategory = (categoryId: number): Exercise[] => {
    return exercises.filter(e => e.categoryId === categoryId);
  };

  const getPlanProgress = async (planId: number): Promise<{
    totalWorkouts: number;
    completedWorkouts: number;
    lastWorkout?: string;
    nextWorkout?: number;
  }> => {
    if (!user) {
      return { totalWorkouts: 0, completedWorkouts: 0 };
    }

    try {
      // Carregar histórico de treinos
      const workoutSessions = await DataService.getUserData(user.id, STORAGE_KEYS.WORKOUT_SESSIONS);
      
      // Filtrar treinos deste plano
      const planWorkouts = workoutSessions.filter((session: any) => 
        session.planId === planId && session.status === 'completed'
      );

      // Encontrar último treino
      const lastWorkout = planWorkouts.length > 0
        ? planWorkouts.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]?.date
        : undefined;

      // Calcular próximo treino (baseado na sequência de exercícios)
      const plan = getPlanById(planId);
      const nextWorkout = plan && planWorkouts.length < plan.exercises.length 
        ? planWorkouts.length 
        : undefined;

      return {
        totalWorkouts: plan?.exercises.length || 0,
        completedWorkouts: planWorkouts.length,
        lastWorkout,
        nextWorkout,
      };
    } catch (error) {
      console.error('Erro ao obter progresso do plano:', error);
      return { totalWorkouts: 0, completedWorkouts: 0 };
    }
  };

  const clearAllData = async (): Promise<void> => {
    if (!user) return;

    try {
      await DataService.resetUserData(user.id);
      await refreshData(); // Recarregar dados após reset
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      throw error;
    }
  };

  const contextValue: TrainingPlanContextType = {
    plans,
    exercises,
    isLoading,
    createPlan,
    updatePlan,
    deletePlan,
    getPlanById,
    getPlansByDay,
    getPlansByType,
    searchPlans,
    getExerciseById,
    getExercisesByCategory,
    getPlanProgress,
    refreshData,
    clearAllData,
  };

  return (
    <TrainingPlanContext.Provider value={contextValue}>
      {children}
    </TrainingPlanContext.Provider>
  );
};

export const useTrainingPlans = (): TrainingPlanContextType => {
  const context = useContext(TrainingPlanContext);
  if (context === undefined) {
    throw new Error('useTrainingPlans deve ser usado dentro de um TrainingPlanProvider');
  }
  return context;
};

export default TrainingPlanContext;
