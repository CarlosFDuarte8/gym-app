import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './constants';

// Funções para AsyncStorage
export const StorageUtils = {
  // Salvar dados
  async save(key: string, data: any): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Erro ao salvar dados:', error);
      throw error;
    }
  },

  // Carregar dados
  async load(key: string): Promise<any> {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      return null;
    }
  },

  // Remover dados
  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Erro ao remover dados:', error);
      throw error;
    }
  },

  // Limpar todos os dados
  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      throw error;
    }
  },
};

// Funções para formatação
export const FormatUtils = {
  // Formatar duração em minutos para hh:mm
  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}min`;
    }
    return `${mins}min`;
  },

  // Formatar data para DD/MM/YYYY
  formatDate(date: string | Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR');
  },

  // Formatar data e hora para DD/MM/YYYY HH:MM
  formatDateTime(date: string | Date): string {
    const d = new Date(date);
    return d.toLocaleString('pt-BR');
  },

  // Formatar peso corporal
  formatWeight(weight: number): string {
    return `${weight.toFixed(1)} kg`;
  },

  // Formatar altura
  formatHeight(height: number): string {
    return `${height} cm`;
  },

  // Formatar percentual de gordura
  formatBodyFat(bodyFat: number): string {
    return `${bodyFat.toFixed(1)}%`;
  },

  // Formatar IMC
  formatBMI(bmi: number): string {
    return bmi.toFixed(1);
  },

  // Formatar tempo de descanso
  formatRestTime(seconds: number): string {
    if (seconds < 60) {
      return `${seconds}s`;
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    if (remainingSeconds === 0) {
      return `${minutes}min`;
    }
    return `${minutes}min ${remainingSeconds}s`;
  },

  // Capitalizar primeira letra
  capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  },

  // Truncar texto
  truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
  },
};

// Funções para cálculos
export const CalculationUtils = {
  // Calcular IMC
  calculateBMI(weight: number, height: number): number {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  },

  // Calcular calorias queimadas (estimativa básica)
  calculateCaloriesBurned(
    weight: number,
    durationMinutes: number,
    intensity: 'Baixo' | 'Médio' | 'Alto'
  ): number {
    const metValues = {
      'Baixo': 3.5,
      'Médio': 6.0,
      'Alto': 8.5,
    };
    
    const met = metValues[intensity];
    return Math.round((met * weight * durationMinutes) / 60);
  },

  // Calcular volume total de treino (séries x repetições x peso)
  calculateWorkoutVolume(exercises: Array<{sets: number, reps: number, weight?: number}>): number {
    return exercises.reduce((total, exercise) => {
      const weight = exercise.weight || 0;
      return total + (exercise.sets * exercise.reps * weight);
    }, 0);
  },

  // Calcular frequência semanal de treinos
  calculateWeeklyFrequency(workouts: Array<{date: string}>): number {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    return workouts.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate >= weekAgo && workoutDate <= today;
    }).length;
  },

  // Calcular média de avaliações
  calculateAverageRating(ratings: number[]): number {
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((total, rating) => total + rating, 0);
    return Number((sum / ratings.length).toFixed(1));
  },

  // Calcular progresso percentual
  calculateProgress(current: number, target: number): number {
    if (target === 0) return 0;
    return Math.min(100, Math.round((current / target) * 100));
  },

  // Calcular tempo estimado de treino
  calculateEstimatedDuration(
    exercises: Array<{sets: number}>,
    restTimeSeconds: number,
    exerciseDurationSeconds: number = 60
  ): number {
    const totalSets = exercises.reduce((total, exercise) => total + exercise.sets, 0);
    const totalExerciseTime = totalSets * exerciseDurationSeconds;
    const totalRestTime = (totalSets - 1) * restTimeSeconds; // Sem descanso após a última série
    
    return Math.round((totalExerciseTime + totalRestTime) / 60); // Retorna em minutos
  },
};

// Funções para validação
export const ValidationUtils = {
  // Validar email
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validar senha
  isValidPassword(password: string): boolean {
    return password.length >= 6;
  },

  // Validar nome
  isValidName(name: string): boolean {
    return name.trim().length >= 2;
  },

  // Validar peso
  isValidWeight(weight: number): boolean {
    return weight > 0 && weight <= 300;
  },

  // Validar altura
  isValidHeight(height: number): boolean {
    return height >= 100 && height <= 250;
  },

  // Validar idade
  isValidAge(age: number): boolean {
    return age >= 10 && age <= 120;
  },

  // Validar séries
  isValidSets(sets: number): boolean {
    return sets >= 1 && sets <= 10;
  },

  // Validar repetições
  isValidReps(reps: number): boolean {
    return reps >= 1 && reps <= 100;
  },

  // Validar tempo de descanso
  isValidRestTime(seconds: number): boolean {
    return seconds >= 10 && seconds <= 600;
  },
};

// Funções para manipulação de arrays
export const ArrayUtils = {
  // Remover item por ID
  removeById<T extends { id?: number; categoryId?: number; exerciseId?: number }>(
    array: T[],
    id: number,
    idField: keyof T = 'id' as keyof T
  ): T[] {
    return array.filter(item => item[idField] !== id);
  },

  // Atualizar item por ID
  updateById<T extends { id?: number; categoryId?: number; exerciseId?: number }>(
    array: T[],
    id: number,
    updatedItem: T,
    idField: keyof T = 'id' as keyof T
  ): T[] {
    return array.map(item => 
      item[idField] === id ? updatedItem : item
    );
  },

  // Encontrar item por ID
  findById<T extends { id?: number; categoryId?: number; exerciseId?: number }>(
    array: T[],
    id: number,
    idField: keyof T = 'id' as keyof T
  ): T | undefined {
    return array.find(item => item[idField] === id);
  },

  // Ordenar por campo
  sortBy<T>(array: T[], field: keyof T, order: 'asc' | 'desc' = 'asc'): T[] {
    return [...array].sort((a, b) => {
      const aValue = a[field];
      const bValue = b[field];
      
      if (aValue < bValue) return order === 'asc' ? -1 : 1;
      if (aValue > bValue) return order === 'asc' ? 1 : -1;
      return 0;
    });
  },

  // Filtrar por texto
  filterByText<T>(array: T[], searchText: string, fields: (keyof T)[]): T[] {
    if (!searchText.trim()) return array;
    
    const lowerSearchText = searchText.toLowerCase();
    return array.filter(item =>
      fields.some(field => {
        const value = item[field];
        return typeof value === 'string' && 
               value.toLowerCase().includes(lowerSearchText);
      })
    );
  },

  // Agrupar por campo
  groupBy<T>(array: T[], field: keyof T): { [key: string]: T[] } {
    return array.reduce((groups, item) => {
      const key = String(item[field]);
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(item);
      return groups;
    }, {} as { [key: string]: T[] });
  },

  // Obter valores únicos de um campo
  getUniqueValues<T>(array: T[], field: keyof T): any[] {
    const values = array.map(item => item[field]);
    return [...new Set(values)];
  },
};

// Funções para cores e temas
export const ColorUtils = {
  // Gerar cor aleatória
  getRandomColor(): string {
    const colors = [
      '#6200EE', '#03DAC6', '#FF5722', '#4CAF50',
      '#FF9800', '#2196F3', '#9C27B0', '#795548',
      '#607D8B', '#E91E63', '#009688', '#8BC34A',
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  },

  // Converter hex para rgba
  hexToRgba(hex: string, opacity: number): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  },

  // Obter cor baseada no nível de intensidade
  getIntensityColor(intensity: 'Baixo' | 'Médio' | 'Alto'): string {
    const colors = {
      'Baixo': '#4CAF50',
      'Médio': '#FF9800',
      'Alto': '#F44336',
    };
    return colors[intensity];
  },

  // Obter cor baseada na dificuldade
  getDifficultyColor(difficulty: 'Iniciante' | 'Intermediário' | 'Avançado'): string {
    const colors = {
      'Iniciante': '#4CAF50',
      'Intermediário': '#FF9800',
      'Avançado': '#F44336',
    };
    return colors[difficulty];
  },
};

// Funções para notificações e feedback
export const FeedbackUtils = {
  // Vibrar dispositivo
  vibrate(pattern?: number[]): void {
    // Implementar vibração se necessário
    console.log('Vibration:', pattern);
  },

  // Log de atividade
  logActivity(action: string, data?: any): void {
    console.log(`[${new Date().toISOString()}] ${action}`, data);
  },

  // Gerar feedback motivacional
  getMotivationalMessage(): string {
    const messages = [
      'Ótimo trabalho! Continue assim!',
      'Você está no caminho certo!',
      'Cada repetição te deixa mais forte!',
      'Persistência é a chave do sucesso!',
      'Você é mais forte do que imagina!',
      'Um treino de cada vez!',
      'Sua dedicação está valendo a pena!',
      'Continue superando seus limites!',
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  },
};

// Funções para manipulação de datas
export const DateUtils = {
  // Obter início da semana
  getStartOfWeek(date: Date = new Date()): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Segunda-feira como início
    return new Date(d.setDate(diff));
  },

  // Obter fim da semana
  getEndOfWeek(date: Date = new Date()): Date {
    const startOfWeek = this.getStartOfWeek(date);
    return new Date(startOfWeek.getTime() + 6 * 24 * 60 * 60 * 1000);
  },

  // Obter dias entre duas datas
  getDaysBetween(startDate: Date, endDate: Date): number {
    const timeDiff = endDate.getTime() - startDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  },

  // Verificar se é hoje
  isToday(date: string | Date): boolean {
    const today = new Date();
    const compareDate = new Date(date);
    
    return today.getDate() === compareDate.getDate() &&
           today.getMonth() === compareDate.getMonth() &&
           today.getFullYear() === compareDate.getFullYear();
  },

  // Verificar se é esta semana
  isThisWeek(date: string | Date): boolean {
    const compareDate = new Date(date);
    const startOfWeek = this.getStartOfWeek();
    const endOfWeek = this.getEndOfWeek();
    
    return compareDate >= startOfWeek && compareDate <= endOfWeek;
  },

  // Adicionar dias a uma data
  addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  },

  // Obter nome do dia da semana
  getDayName(date: Date): string {
    const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    return days[date.getDay()];
  },
};
