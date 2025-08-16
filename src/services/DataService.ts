import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';
import { category } from '../mocks/gym';

export class DataService {
  /**
   * Inicializa os dados padrão para um usuário
   */
  static async initializeUserData(userId: string): Promise<void> {
    try {
      // Verificar se já existem categorias para este usuário
      const userCategoriesKey = `${STORAGE_KEYS.CATEGORIES}_${userId}`;
      const existingCategories = await AsyncStorage.getItem(userCategoriesKey);
      
      if (!existingCategories) {
        // Criar categorias padrão apenas se não existirem
        await AsyncStorage.setItem(userCategoriesKey, JSON.stringify(category));
      }

      // Inicializar outras estruturas vazias se não existirem
      const dataKeys = [
        `${STORAGE_KEYS.EXERCISES}_${userId}`,
        `${STORAGE_KEYS.TRAINING_PLANS}_${userId}`,
        `${STORAGE_KEYS.WORKOUT_SESSIONS}_${userId}`,
        `${STORAGE_KEYS.USER_PROGRESS}_${userId}`,
        `${STORAGE_KEYS.PERSONAL_RECORDS}_${userId}`,
      ];

      for (const key of dataKeys) {
        const existingData = await AsyncStorage.getItem(key);
        if (!existingData) {
          await AsyncStorage.setItem(key, JSON.stringify([]));
        }
      }

      console.log(`Dados inicializados para usuário ${userId}`);
    } catch (error) {
      console.error('Erro ao inicializar dados do usuário:', error);
    }
  }

  /**
   * Carrega os dados de uma categoria específica para um usuário
   */
  static async getUserData<T>(userId: string, dataType: string): Promise<T[]> {
    try {
      const key = `${dataType}_${userId}`;
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Erro ao carregar dados ${dataType} para usuário ${userId}:`, error);
      return [];
    }
  }

  /**
   * Salva dados para um usuário específico
   */
  static async saveUserData<T>(userId: string, dataType: string, data: T[]): Promise<void> {
    try {
      const key = `${dataType}_${userId}`;
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Erro ao salvar dados ${dataType} para usuário ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Adiciona um item aos dados de um usuário
   */
  static async addUserDataItem<T>(userId: string, dataType: string, newItem: T): Promise<void> {
    try {
      const existingData = await this.getUserData<T>(userId, dataType);
      existingData.push(newItem);
      await this.saveUserData(userId, dataType, existingData);
    } catch (error) {
      console.error(`Erro ao adicionar item ${dataType} para usuário ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Atualiza um item específico nos dados de um usuário
   */
  static async updateUserDataItem<T extends { [key: string]: any }>(
    userId: string, 
    dataType: string, 
    itemId: string | number, 
    updatedItem: T,
    idField: string = 'id'
  ): Promise<void> {
    try {
      const existingData = await this.getUserData<T>(userId, dataType);
      const itemIndex = existingData.findIndex(item => item[idField] === itemId);
      
      if (itemIndex !== -1) {
        existingData[itemIndex] = updatedItem;
        await this.saveUserData(userId, dataType, existingData);
      } else {
        throw new Error(`Item com ${idField} ${itemId} não encontrado`);
      }
    } catch (error) {
      console.error(`Erro ao atualizar item ${dataType} para usuário ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Remove um item específico dos dados de um usuário
   */
  static async removeUserDataItem<T extends { [key: string]: any }>(
    userId: string, 
    dataType: string, 
    itemId: string | number,
    idField: string = 'id'
  ): Promise<void> {
    try {
      const existingData = await this.getUserData<T>(userId, dataType);
      const filteredData = existingData.filter(item => item[idField] !== itemId);
      await this.saveUserData(userId, dataType, filteredData);
    } catch (error) {
      console.error(`Erro ao remover item ${dataType} para usuário ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Limpa todos os dados do usuário, mantendo apenas as categorias padrão
   */
  static async resetUserData(userId: string): Promise<void> {
    try {
      // Dados que devem ser limpos (resetados para array vazio)
      const dataKeysToReset = [
        `${STORAGE_KEYS.EXERCISES}_${userId}`,
        `${STORAGE_KEYS.TRAINING_PLANS}_${userId}`,
        `${STORAGE_KEYS.WORKOUT_SESSIONS}_${userId}`,
        `${STORAGE_KEYS.USER_WORKOUTS}_${userId}`,
        `${STORAGE_KEYS.USER_PROGRESS}_${userId}`,
        `${STORAGE_KEYS.PERSONAL_RECORDS}_${userId}`,
        `${STORAGE_KEYS.PHYSICAL_ASSESSMENTS}_${userId}`,
        `${STORAGE_KEYS.CURRENT_WORKOUT}_${userId}`,
        `${STORAGE_KEYS.CURRENT_WORKOUT}_progress_${userId}`,
      ];

      // Limpar dados
      await Promise.all(dataKeysToReset.map(key => AsyncStorage.removeItem(key)));

      // Recriar categorias padrão
      const userCategoriesKey = `${STORAGE_KEYS.CATEGORIES}_${userId}`;
      await AsyncStorage.setItem(userCategoriesKey, JSON.stringify(category));

      // Recriar estruturas vazias
      const emptyDataKeys = [
        `${STORAGE_KEYS.EXERCISES}_${userId}`,
        `${STORAGE_KEYS.TRAINING_PLANS}_${userId}`,
        `${STORAGE_KEYS.WORKOUT_SESSIONS}_${userId}`,
        `${STORAGE_KEYS.USER_PROGRESS}_${userId}`,
        `${STORAGE_KEYS.PERSONAL_RECORDS}_${userId}`,
      ];

      await Promise.all(
        emptyDataKeys.map(key => AsyncStorage.setItem(key, JSON.stringify([])))
      );

      console.log(`Dados do usuário ${userId} foram resetados com sucesso`);
    } catch (error) {
      console.error(`Erro ao resetar dados do usuário ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Exporta todos os dados de um usuário
   */
  static async exportUserData(userId: string): Promise<{
    exportDate: string;
    userId: string;
    version: string;
    data: { [key: string]: any[] };
  }> {
    try {
      const exportData = {
        exportDate: new Date().toISOString(),
        userId,
        version: '1.0.0',
        data: {} as { [key: string]: any[] },
      };

      // Tipos de dados para exportar
      const dataTypes = [
        { key: STORAGE_KEYS.CATEGORIES, name: 'categories' },
        { key: STORAGE_KEYS.EXERCISES, name: 'exercises' },
        { key: STORAGE_KEYS.TRAINING_PLANS, name: 'training_plans' },
        { key: STORAGE_KEYS.WORKOUT_SESSIONS, name: 'workout_sessions' },
        { key: STORAGE_KEYS.USER_PROGRESS, name: 'user_progress' },
        { key: STORAGE_KEYS.PERSONAL_RECORDS, name: 'personal_records' },
        { key: STORAGE_KEYS.PHYSICAL_ASSESSMENTS, name: 'physical_assessments' },
      ];

      // Exportar cada tipo de dado
      for (const dataType of dataTypes) {
        const data = await this.getUserData<any>(userId, dataType.key);
        exportData.data[dataType.name] = data;
      }

      return exportData;
    } catch (error) {
      console.error(`Erro ao exportar dados do usuário ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Importa dados para um usuário (sobrescreve dados existentes)
   */
  static async importUserData(userId: string, importData: {
    data: { [key: string]: any[] };
    version?: string;
  }): Promise<void> {
    try {
      if (!importData.data || typeof importData.data !== 'object') {
        throw new Error('Formato de dados de importação inválido');
      }

      // Mapeamento dos nomes de dados para chaves de storage
      const dataTypeMapping = {
        'categories': STORAGE_KEYS.CATEGORIES,
        'exercises': STORAGE_KEYS.EXERCISES,
        'training_plans': STORAGE_KEYS.TRAINING_PLANS,
        'workout_sessions': STORAGE_KEYS.WORKOUT_SESSIONS,
        'user_progress': STORAGE_KEYS.USER_PROGRESS,
        'personal_records': STORAGE_KEYS.PERSONAL_RECORDS,
        'physical_assessments': STORAGE_KEYS.PHYSICAL_ASSESSMENTS,
      };

      // Importar cada tipo de dado
      for (const [dataName, data] of Object.entries(importData.data)) {
        const storageKey = dataTypeMapping[dataName as keyof typeof dataTypeMapping];
        if (storageKey && Array.isArray(data)) {
          await this.saveUserData(userId, storageKey, data);
        }
      }

      console.log(`Dados importados com sucesso para usuário ${userId}`);
    } catch (error) {
      console.error(`Erro ao importar dados para usuário ${userId}:`, error);
      throw error;
    }
  }

  /**
   * Obtém estatísticas básicas dos dados do usuário
   */
  static async getUserDataStats(userId: string): Promise<{
    totalWorkouts: number;
    totalPlans: number;
    totalExercises: number;
    lastWorkout?: string;
    dataSize: number;
  }> {
    try {
      const workouts = await this.getUserData<any>(userId, STORAGE_KEYS.WORKOUT_SESSIONS);
      const plans = await this.getUserData<any>(userId, STORAGE_KEYS.TRAINING_PLANS);
      const exercises = await this.getUserData<any>(userId, STORAGE_KEYS.EXERCISES);

      // Calcular tamanho aproximado dos dados
      const allData = { workouts, plans, exercises };
      const dataSize = JSON.stringify(allData).length;

      // Encontrar último treino
      const lastWorkout = workouts.length > 0 
        ? workouts.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]?.date
        : undefined;

      return {
        totalWorkouts: workouts.length,
        totalPlans: plans.length,
        totalExercises: exercises.length,
        lastWorkout,
        dataSize,
      };
    } catch (error) {
      console.error(`Erro ao obter estatísticas do usuário ${userId}:`, error);
      return {
        totalWorkouts: 0,
        totalPlans: 0,
        totalExercises: 0,
        dataSize: 0,
      };
    }
  }

  /**
   * Verifica se um usuário tem dados inicializados
   */
  static async isUserDataInitialized(userId: string): Promise<boolean> {
    try {
      const userCategoriesKey = `${STORAGE_KEYS.CATEGORIES}_${userId}`;
      const categories = await AsyncStorage.getItem(userCategoriesKey);
      return categories !== null;
    } catch (error) {
      console.error(`Erro ao verificar inicialização dos dados do usuário ${userId}:`, error);
      return false;
    }
  }

  /**
   * Obtém o próximo ID disponível para um tipo de dados
   */
  static async getNextId<T extends { [key: string]: any }>(
    userId: string, 
    dataType: string, 
    idField: string = 'id'
  ): Promise<number> {
    try {
      const data = await this.getUserData<T>(userId, dataType);
      const maxId = data.reduce((max, item) => {
        const id = typeof item[idField] === 'number' ? item[idField] : parseInt(item[idField], 10);
        return isNaN(id) ? max : Math.max(max, id);
      }, 0);
      return maxId + 1;
    } catch (error) {
      console.error(`Erro ao obter próximo ID para ${dataType}:`, error);
      return 1;
    }
  }
}
