export interface NotificationConfig {
  id: string;
  title: string;
  body: string;
  data?: { [key: string]: string };
  sound?: boolean;
  vibration?: boolean;
  badge?: number;
  icon?: string;
  color?: string;
  priority?: 'min' | 'low' | 'default' | 'high' | 'max';
  category?: string;
}

export interface ScheduledNotification extends NotificationConfig {
  trigger: {
    type: 'date' | 'daily' | 'weekly' | 'monthly';
    date?: Date;
    hour?: number;
    minute?: number;
    weekday?: number; // 1-7 (segunda a domingo)
    day?: number; // dia do mês
    repeats?: boolean;
  };
  isActive: boolean;
  userId: string;
  createdAt: string;
  lastTriggered?: string;
  nextTrigger?: string;
}

export interface WorkoutNotification {
  type: 'workout_reminder' | 'rest_time' | 'exercise_complete' | 'workout_complete' | 'encouragement';
  workoutId?: string;
  exerciseId?: number;
  planId?: number;
  customMessage?: string;
  autoSchedule: boolean;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  type: WorkoutNotification['type'];
  title: string;
  body: string;
  isDefault: boolean;
  isCustom: boolean;
  language: 'pt' | 'en' | 'es';
  variables?: string[]; // variáveis que podem ser substituídas como {userName}, {exerciseName}
}

export interface NotificationHistory {
  id: string;
  notificationId: string;
  userId: string;
  title: string;
  body: string;
  sentAt: string;
  opened: boolean;
  openedAt?: string;
  action?: 'dismissed' | 'opened' | 'acted';
  data?: { [key: string]: string };
}

export interface NotificationSettings {
  enabled: boolean;
  workoutReminders: {
    enabled: boolean;
    schedule: DailySchedule[];
    advanceNotice: number; // minutos antes
    customMessage?: string;
  };
  restReminders: {
    enabled: boolean;
    customMessage?: string;
  };
  achievements: {
    enabled: boolean;
    sound: boolean;
    vibration: boolean;
  };
  motivational: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'none';
    timeOfDay: 'morning' | 'afternoon' | 'evening';
  };
  quiet: {
    enabled: boolean;
    startTime: string; // HH:mm
    endTime: string; // HH:mm
  };
}

export interface DailySchedule {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  enabled: boolean;
  time: string; // formato HH:mm
  customMessage?: string;
}

export interface PushNotificationPermission {
  status: 'granted' | 'denied' | 'undetermined';
  canAskAgain: boolean;
  settings: {
    allowsAlert: boolean;
    allowsBadge: boolean;
    allowsSound: boolean;
    allowsCriticalAlerts: boolean;
    allowsAnnouncements: boolean;
  };
}

export interface NotificationAction {
  id: string;
  title: string;
  type: 'foreground' | 'background' | 'destructive';
  input?: boolean;
  inputButtonTitle?: string;
  inputPlaceholder?: string;
}

export interface NotificationCategory {
  id: string;
  actions: NotificationAction[];
  intentIdentifiers?: string[];
  options?: {
    customDismissAction?: boolean;
    allowInCarPlay?: boolean;
    allowAnnouncement?: boolean;
  };
}

export interface NotificationResponse {
  notification: NotificationConfig;
  actionIdentifier: string;
  userText?: string;
}
