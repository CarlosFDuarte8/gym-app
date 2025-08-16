import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';
import { category } from '../mocks/gym';

// Tipos
export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  createdAt: string;
  lastLogin: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  updateUserProfile: (userData: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  getAllUsers: () => Promise<User[]>;
  deleteUser: (userId: string) => Promise<{ success: boolean; error?: string }>;
  resetUserData: (userId?: string) => Promise<{ success: boolean; error?: string }>;
  exportUserData: (userId?: string) => Promise<{ success: boolean; data?: any; error?: string }>;
  importUserData: (data: any, userId?: string) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Usuário mestre padrão
const MASTER_USER: User = {
  id: 'master-001',
  email: 'carlos@duarte.app',
  name: 'Carlos Duarte',
  isAdmin: true,
  createdAt: new Date().toISOString(),
  lastLogin: new Date().toISOString(),
};

const MASTER_PASSWORD = 'Abcd@123';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  // Inicializar dados na primeira execução
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Verificar se já existe usuários
      const users = await loadUsers();
      
      // Se não existe o usuário mestre, criar
      if (!users.find(u => u.email === MASTER_USER.email)) {
        await createMasterUser();
      }

      // Verificar se existe um usuário logado
      const currentUserId = await AsyncStorage.getItem('@current_user_id');
      if (currentUserId) {
        const user = users.find(u => u.id === currentUserId);
        if (user) {
          setAuthState({
            user,
            isLoading: false,
            isAuthenticated: true,
          });
          return;
        }
      }

      setAuthState(prev => ({ ...prev, isLoading: false }));
    } catch (error) {
      console.error('Erro ao inicializar app:', error);
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const createMasterUser = async () => {
    try {
      const users = await loadUsers();
      const passwords = await loadPasswords();
      
      // Adicionar usuário mestre
      users.push(MASTER_USER);
      passwords[MASTER_USER.id] = MASTER_PASSWORD;
      
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      await AsyncStorage.setItem('@user_passwords', JSON.stringify(passwords));

      // Criar categorias padrão para o usuário mestre
      await createDefaultCategoriesForUser(MASTER_USER.id);
    } catch (error) {
      console.error('Erro ao criar usuário mestre:', error);
    }
  };

  const createDefaultCategoriesForUser = async (userId: string) => {
    try {
      const userCategoriesKey = `${STORAGE_KEYS.CATEGORIES}_${userId}`;
      await AsyncStorage.setItem(userCategoriesKey, JSON.stringify(category));
    } catch (error) {
      console.error('Erro ao criar categorias padrão:', error);
    }
  };

  const loadUsers = async (): Promise<User[]> => {
    try {
      const usersData = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      return usersData ? JSON.parse(usersData) : [];
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      return [];
    }
  };

  const loadPasswords = async (): Promise<{ [userId: string]: string }> => {
    try {
      const passwordsData = await AsyncStorage.getItem('@user_passwords');
      return passwordsData ? JSON.parse(passwordsData) : {};
    } catch (error) {
      console.error('Erro ao carregar senhas:', error);
      return {};
    }
  };

  const saveUsers = async (users: User[]) => {
    await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  };

  const savePasswords = async (passwords: { [userId: string]: string }) => {
    await AsyncStorage.setItem('@user_passwords', JSON.stringify(passwords));
  };

  const generateUserId = (): string => {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  // Funções de autenticação
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const users = await loadUsers();
      const passwords = await loadPasswords();

      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!user) {
        return { success: false, error: 'Usuário não encontrado' };
      }

      const storedPassword = passwords[user.id];
      if (storedPassword !== password) {
        return { success: false, error: 'Senha incorreta' };
      }

      // Atualizar último login
      user.lastLogin = new Date().toISOString();
      await saveUsers(users);

      // Salvar usuário atual
      await AsyncStorage.setItem('@current_user_id', user.id);

      setAuthState({
        user,
        isLoading: false,
        isAuthenticated: true,
      });

      return { success: true };
    } catch (error) {
      console.error('Erro no login:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  const register = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const users = await loadUsers();
      const passwords = await loadPasswords();

      // Verificar se email já existe
      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: 'Email já cadastrado' };
      }

      // Criar novo usuário
      const newUser: User = {
        id: generateUserId(),
        email: email.toLowerCase(),
        name,
        isAdmin: false,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };

      users.push(newUser);
      passwords[newUser.id] = password;

      await saveUsers(users);
      await savePasswords(passwords);

      // Criar categorias padrão para o novo usuário
      await createDefaultCategoriesForUser(newUser.id);

      // Fazer login automático
      await AsyncStorage.setItem('@current_user_id', newUser.id);

      setAuthState({
        user: newUser,
        isLoading: false,
        isAuthenticated: true,
      });

      return { success: true };
    } catch (error) {
      console.error('Erro no registro:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem('@current_user_id');
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      });
    } catch (error) {
      console.error('Erro no logout:', error);
    }
  };

  const resetPassword = async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const users = await loadUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        return { success: false, error: 'Email não encontrado' };
      }

      // Para demonstração, vamos apenas simular o reset
      // Em um app real, seria enviado um email com link de reset
      console.log(`Reset de senha solicitado para: ${email}`);
      
      return { success: true };
    } catch (error) {
      console.error('Erro no reset de senha:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  const updateUserProfile = async (userData: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!authState.user) {
        return { success: false, error: 'Usuário não autenticado' };
      }

      const users = await loadUsers();
      const userIndex = users.findIndex(u => u.id === authState.user!.id);

      if (userIndex === -1) {
        return { success: false, error: 'Usuário não encontrado' };
      }

      // Atualizar dados do usuário
      users[userIndex] = { ...users[userIndex], ...userData };
      await saveUsers(users);

      // Atualizar estado local
      setAuthState(prev => ({
        ...prev,
        user: users[userIndex],
      }));

      return { success: true };
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  // Funções administrativas (apenas para usuários admin)
  const getAllUsers = async (): Promise<User[]> => {
    if (!authState.user?.isAdmin) {
      throw new Error('Acesso negado');
    }
    return await loadUsers();
  };

  const deleteUser = async (userId: string): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!authState.user?.isAdmin) {
        return { success: false, error: 'Acesso negado' };
      }

      if (userId === MASTER_USER.id) {
        return { success: false, error: 'Não é possível deletar o usuário mestre' };
      }

      const users = await loadUsers();
      const passwords = await loadPasswords();

      // Remover usuário
      const filteredUsers = users.filter(u => u.id !== userId);
      delete passwords[userId];

      await saveUsers(filteredUsers);
      await savePasswords(passwords);

      // Limpar dados do usuário
      await clearUserData(userId);

      return { success: true };
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  const clearUserData = async (userId: string) => {
    try {
      const keys = [
        `${STORAGE_KEYS.CATEGORIES}_${userId}`,
        `${STORAGE_KEYS.EXERCISES}_${userId}`,
        `${STORAGE_KEYS.TRAINING_PLANS}_${userId}`,
        `${STORAGE_KEYS.USER_WORKOUTS}_${userId}`,
        `${STORAGE_KEYS.USER_PROFILE}_${userId}`,
        `${STORAGE_KEYS.PHYSICAL_ASSESSMENTS}_${userId}`,
      ];

      await Promise.all(keys.map(key => AsyncStorage.removeItem(key)));
    } catch (error) {
      console.error('Erro ao limpar dados do usuário:', error);
    }
  };

  const resetUserData = async (userId?: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const targetUserId = userId || authState.user?.id;
      
      if (!targetUserId) {
        return { success: false, error: 'Usuário não especificado' };
      }

      // Verificar permissões
      if (userId && !authState.user?.isAdmin && userId !== authState.user?.id) {
        return { success: false, error: 'Acesso negado' };
      }

      // Limpar todos os dados exceto categorias
      const keysToReset = [
        `${STORAGE_KEYS.EXERCISES}_${targetUserId}`,
        `${STORAGE_KEYS.TRAINING_PLANS}_${targetUserId}`,
        `${STORAGE_KEYS.USER_WORKOUTS}_${targetUserId}`,
        `${STORAGE_KEYS.USER_PROFILE}_${targetUserId}`,
        `${STORAGE_KEYS.PHYSICAL_ASSESSMENTS}_${targetUserId}`,
      ];

      await Promise.all(keysToReset.map(key => AsyncStorage.removeItem(key)));

      // Recriar categorias padrão
      await createDefaultCategoriesForUser(targetUserId);

      return { success: true };
    } catch (error) {
      console.error('Erro ao resetar dados:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  const exportUserData = async (userId?: string): Promise<{ success: boolean; data?: any; error?: string }> => {
    try {
      const targetUserId = userId || authState.user?.id;
      
      if (!targetUserId) {
        return { success: false, error: 'Usuário não especificado' };
      }

      // Verificar permissões
      if (userId && !authState.user?.isAdmin && userId !== authState.user?.id) {
        return { success: false, error: 'Acesso negado' };
      }

      const dataKeys = [
        `${STORAGE_KEYS.CATEGORIES}_${targetUserId}`,
        `${STORAGE_KEYS.EXERCISES}_${targetUserId}`,
        `${STORAGE_KEYS.TRAINING_PLANS}_${targetUserId}`,
        `${STORAGE_KEYS.USER_WORKOUTS}_${targetUserId}`,
        `${STORAGE_KEYS.USER_PROFILE}_${targetUserId}`,
        `${STORAGE_KEYS.PHYSICAL_ASSESSMENTS}_${targetUserId}`,
      ];

      const exportData: any = {
        exportDate: new Date().toISOString(),
        userId: targetUserId,
        version: '1.0.0',
        data: {},
      };

      for (const key of dataKeys) {
        const data = await AsyncStorage.getItem(key);
        if (data) {
          const keyName = key.replace(`_${targetUserId}`, '');
          exportData.data[keyName] = JSON.parse(data);
        }
      }

      return { success: true, data: exportData };
    } catch (error) {
      console.error('Erro ao exportar dados:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  const importUserData = async (data: any, userId?: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const targetUserId = userId || authState.user?.id;
      
      if (!targetUserId) {
        return { success: false, error: 'Usuário não especificado' };
      }

      // Verificar permissões
      if (userId && !authState.user?.isAdmin && userId !== authState.user?.id) {
        return { success: false, error: 'Acesso negado' };
      }

      // Validar estrutura dos dados
      if (!data.data || typeof data.data !== 'object') {
        return { success: false, error: 'Formato de dados inválido' };
      }

      // Importar dados
      for (const [key, value] of Object.entries(data.data)) {
        const storageKey = `${key}_${targetUserId}`;
        await AsyncStorage.setItem(storageKey, JSON.stringify(value));
      }

      return { success: true };
    } catch (error) {
      console.error('Erro ao importar dados:', error);
      return { success: false, error: 'Erro interno do sistema' };
    }
  };

  const contextValue: AuthContextType = {
    ...authState,
    login,
    register,
    logout,
    resetPassword,
    updateUserProfile,
    getAllUsers,
    deleteUser,
    resetUserData,
    exportUserData,
    importUserData,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};

export default AuthContext;
