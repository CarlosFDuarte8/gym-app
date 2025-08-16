import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import { Platform } from 'react-native';
import { STORAGE_KEYS, NOTIFICATION_CONFIG, DEFAULT_NOTIFICATION_SCHEDULE } from '../utils/constants';
import { 
  NotificationSettings, 
  DailySchedule, 
  NotificationHistory 
} from '../types/notification';
import { useAuth } from './AuthContext';

// Configurar comportamento das notificações
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

interface NotificationContextType {
  // Estado das notificações
  settings: NotificationSettings | null;
  hasPermission: boolean;
  history: NotificationHistory[];
  
  // Controle de permissões
  requestPermission: () => Promise<boolean>;
  
  // Configurações
  updateSettings: (newSettings: Partial<NotificationSettings>) => Promise<void>;
  updateWorkoutSchedule: (schedule: DailySchedule[]) => Promise<void>;
  
  // Notificações imediatas
  sendWorkoutReminder: (title?: string, body?: string) => Promise<void>;
  sendRestReminder: (duration: number) => Promise<void>;
  sendAchievementNotification: (title: string, description: string) => Promise<void>;
  sendEncouragementMessage: () => Promise<void>;
  
  // Notificações agendadas
  scheduleWorkoutReminders: () => Promise<void>;
  cancelAllScheduledNotifications: () => Promise<void>;
  
  // Histórico
  markNotificationAsRead: (notificationId: string) => Promise<void>;
  clearNotificationHistory: () => Promise<void>;
  
  // Teste
  sendTestNotification: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [history, setHistory] = useState<NotificationHistory[]>([]);

  const getDefaultSettings = useCallback((): NotificationSettings => ({
    enabled: true,
    workoutReminders: {
      enabled: true,
      schedule: DEFAULT_NOTIFICATION_SCHEDULE,
      advanceNotice: 15,
    },
    restReminders: {
      enabled: true,
    },
    achievements: {
      enabled: true,
      sound: true,
      vibration: true,
    },
    motivational: {
      enabled: true,
      frequency: 'daily',
      timeOfDay: 'morning',
    },
    quiet: {
      enabled: false,
      startTime: '22:00',
      endTime: '07:00',
    },
  }), []);

  const loadNotificationSettings = useCallback(async (): Promise<void> => {
    if (!user) return;

    try {
      const settingsKey = `${STORAGE_KEYS.NOTIFICATION_SETTINGS}_${user.id}`;
      const savedSettings = await AsyncStorage.getItem(settingsKey);
      
      if (savedSettings) {
        const parsedSettings: NotificationSettings = JSON.parse(savedSettings);
        setSettings(parsedSettings);
      } else {
        const defaultSettings = getDefaultSettings();
        setSettings(defaultSettings);
        await saveNotificationSettings(defaultSettings);
      }
    } catch (error) {
      console.error('Erro ao carregar configurações de notificação:', error);
      setSettings(getDefaultSettings());
    }
  }, [user, getDefaultSettings]);

  const loadNotificationHistory = useCallback(async (): Promise<void> => {
    if (!user) return;

    try {
      const historyKey = `${STORAGE_KEYS.NOTIFICATION_HISTORY}_${user.id}`;
      const savedHistory = await AsyncStorage.getItem(historyKey);
      
      if (savedHistory) {
        const parsedHistory: NotificationHistory[] = JSON.parse(savedHistory);
        setHistory(parsedHistory);
      }
    } catch (error) {
      console.error('Erro ao carregar histórico de notificações:', error);
    }
  }, [user]);

  const checkPermission = useCallback(async (): Promise<void> => {
    try {
      const { status } = await Notifications.getPermissionsAsync();
      setHasPermission(status === 'granted');
    } catch (error) {
      console.error('Erro ao verificar permissões:', error);
      setHasPermission(false);
    }
  }, []);

  // Carregar configurações ao inicializar
  useEffect(() => {
    if (user) {
      loadNotificationSettings();
      loadNotificationHistory();
      checkPermission();
    }
  }, [user, loadNotificationSettings, loadNotificationHistory, checkPermission]);

  const addToHistory = useCallback(async (notification: any): Promise<void> => {
    if (!user) return;

    const historyItem: NotificationHistory = {
      id: notification.request.identifier,
      notificationId: notification.request.identifier,
      userId: user.id,
      title: notification.request.content.title || '',
      body: notification.request.content.body || '',
      sentAt: new Date().toISOString(),
      opened: false,
      data: notification.request.content.data || {},
    };

    const updatedHistory = [historyItem, ...history].slice(0, 100);
    setHistory(updatedHistory);
    await saveNotificationHistory(updatedHistory);
  }, [user, history]);

  const markNotificationAsRead = useCallback(async (notificationId: string): Promise<void> => {
    const updatedHistory = history.map(item => 
      item.id === notificationId 
        ? { ...item, opened: true, openedAt: new Date().toISOString() }
        : item
    );

    setHistory(updatedHistory);
    await saveNotificationHistory(updatedHistory);
  }, [history]);

  // Escutar notificações recebidas
  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(addToHistory);
    const responseSubscription = Notifications.addNotificationResponseReceivedListener(response => {
      markNotificationAsRead(response.notification.request.identifier);
    });

    return () => {
      subscription.remove();
      responseSubscription.remove();
    };
  }, [addToHistory, markNotificationAsRead]);

  const requestPermission = async (): Promise<boolean> => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      const granted = finalStatus === 'granted';
      setHasPermission(granted);

      // Configurar canais no Android
      if (granted && Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('workout-reminders', {
          name: 'Lembretes de Treino',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#6200EE',
        });
      }

      return granted;
    } catch (error) {
      console.error('Erro ao solicitar permissão:', error);
      return false;
    }
  };

  const saveNotificationSettings = async (newSettings: NotificationSettings): Promise<void> => {
    if (!user) return;

    try {
      const settingsKey = `${STORAGE_KEYS.NOTIFICATION_SETTINGS}_${user.id}`;
      await AsyncStorage.setItem(settingsKey, JSON.stringify(newSettings));
    } catch (error) {
      console.error('Erro ao salvar configurações de notificação:', error);
    }
  };

  const saveNotificationHistory = async (historyData: NotificationHistory[]): Promise<void> => {
    if (!user) return;

    try {
      const historyKey = `${STORAGE_KEYS.NOTIFICATION_HISTORY}_${user.id}`;
      await AsyncStorage.setItem(historyKey, JSON.stringify(historyData));
    } catch (error) {
      console.error('Erro ao salvar histórico de notificações:', error);
    }
  };

  const updateSettings = async (newSettings: Partial<NotificationSettings>): Promise<void> => {
    if (!settings) return;

    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    await saveNotificationSettings(updatedSettings);

    if (newSettings.workoutReminders) {
      await scheduleWorkoutReminders();
    }
  };

  const updateWorkoutSchedule = async (schedule: DailySchedule[]): Promise<void> => {
    if (!settings) return;

    const updatedSettings = {
      ...settings,
      workoutReminders: {
        ...settings.workoutReminders,
        schedule,
      },
    };

    await updateSettings(updatedSettings);
  };

  const sendWorkoutReminder = async (title?: string, body?: string): Promise<void> => {
    if (!settings?.enabled || !settings?.workoutReminders.enabled || !hasPermission) return;

    const notificationTitle = title || NOTIFICATION_CONFIG.WORKOUT_REMINDER.title;
    const notificationBody = body || settings.workoutReminders.customMessage || NOTIFICATION_CONFIG.WORKOUT_REMINDER.body;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: notificationTitle,
          body: notificationBody,
          data: { type: 'workout_reminder' },
          sound: settings.achievements.sound,
        },
        trigger: null, // Notificação imediata
      });
    } catch (error) {
      console.error('Erro ao enviar notificação de treino:', error);
    }
  };

  const sendRestReminder = async (duration: number): Promise<void> => {
    if (!settings?.enabled || !settings?.restReminders.enabled || !hasPermission) return;

    const title = NOTIFICATION_CONFIG.REST_REMINDER.title;
    const body = settings.restReminders.customMessage || NOTIFICATION_CONFIG.REST_REMINDER.body;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: { type: 'rest_timer', duration: duration.toString() },
          sound: settings.achievements.sound,
        },
        trigger: { 
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: duration 
        },
      });
    } catch (error) {
      console.error('Erro ao agendar notificação de descanso:', error);
    }
  };

  const sendAchievementNotification = async (title: string, description: string): Promise<void> => {
    if (!settings?.enabled || !settings?.achievements.enabled || !hasPermission) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `🏆 ${title}`,
          body: description,
          data: { type: 'achievement' },
          sound: settings.achievements.sound,
        },
        trigger: null,
      });
    } catch (error) {
      console.error('Erro ao enviar notificação de conquista:', error);
    }
  };

  const sendEncouragementMessage = async (): Promise<void> => {
    if (!settings?.enabled || !settings?.motivational.enabled || !hasPermission) return;

    const messages = [
      'Você está indo muito bem! Continue assim! 💪',
      'Cada treino te deixa mais forte! 🔥',
      'Sua dedicação é inspiradora! ⭐',
      'Você está no caminho certo! 🎯',
      'Persistência é a chave do sucesso! 🗝️',
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: NOTIFICATION_CONFIG.ENCOURAGEMENT.title,
          body: randomMessage,
          data: { type: 'encouragement' },
          sound: false,
        },
        trigger: null,
      });
    } catch (error) {
      console.error('Erro ao enviar mensagem de encorajamento:', error);
    }
  };

  const scheduleWorkoutReminders = async (): Promise<void> => {
    if (!settings?.enabled || !settings?.workoutReminders.enabled || !hasPermission) return;

    try {
      // Cancelar notificações existentes de treino
      const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
      
      for (const notification of scheduledNotifications) {
        const data = notification.content.data as { type?: string };
        if (data?.type === 'workout_reminder') {
          await Notifications.cancelScheduledNotificationAsync(notification.identifier);
        }
      }

      // Agendar novas notificações para hoje e amanhã (simplificado)
      for (const dayConfig of settings.workoutReminders.schedule) {
        if (!dayConfig.enabled) continue;

        const [hour, minute] = dayConfig.time.split(':').map(Number);
        const now = new Date();
        const notificationDate = new Date();
        notificationDate.setHours(hour, minute, 0, 0);

        // Se já passou a hora de hoje, agendar para amanhã
        if (notificationDate <= now) {
          notificationDate.setDate(notificationDate.getDate() + 1);
        }

        const title = NOTIFICATION_CONFIG.WORKOUT_REMINDER.title;
        const body = dayConfig.customMessage || settings.workoutReminders.customMessage || NOTIFICATION_CONFIG.WORKOUT_REMINDER.body;

        await Notifications.scheduleNotificationAsync({
          content: {
            title,
            body,
            data: { 
              type: 'workout_reminder',
              day: dayConfig.day,
            },
            sound: settings.achievements.sound,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: notificationDate
          },
        });
      }
    } catch (error) {
      console.error('Erro ao agendar lembretes de treino:', error);
    }
  };

  const cancelAllScheduledNotifications = async (): Promise<void> => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Erro ao cancelar notificações:', error);
    }
  };

  const clearNotificationHistory = async (): Promise<void> => {
    setHistory([]);
    if (user) {
      const historyKey = `${STORAGE_KEYS.NOTIFICATION_HISTORY}_${user.id}`;
      await AsyncStorage.removeItem(historyKey);
    }
  };

  const sendTestNotification = async (): Promise<void> => {
    if (!hasPermission) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🧪 Notificação de Teste',
          body: 'Se você viu esta notificação, tudo está funcionando perfeitamente!',
          data: { type: 'test' },
          sound: true,
        },
        trigger: { 
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 1 
        },
      });
    } catch (error) {
      console.error('Erro ao enviar notificação de teste:', error);
    }
  };

  const contextValue: NotificationContextType = {
    settings,
    hasPermission,
    history,
    requestPermission,
    updateSettings,
    updateWorkoutSchedule,
    sendWorkoutReminder,
    sendRestReminder,
    sendAchievementNotification,
    sendEncouragementMessage,
    scheduleWorkoutReminders,
    cancelAllScheduledNotifications,
    markNotificationAsRead,
    clearNotificationHistory,
    sendTestNotification,
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications deve ser usado dentro de um NotificationProvider');
  }
  return context;
};

export default NotificationContext;
