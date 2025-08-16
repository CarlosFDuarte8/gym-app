export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  createdAt: string;
  lastLogin: string;
  avatar?: string;
  dateOfBirth?: string;
  phone?: string;
  isFirstTime?: boolean;
}

export interface UserProfile {
  userId: string;
  personalInfo: {
    height: number; // em cm
    weight: number; // em kg
    age: number;
    gender: 'male' | 'female' | 'other';
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  };
  goals: {
    primary: 'lose_weight' | 'gain_muscle' | 'maintain' | 'strength' | 'endurance';
    targetWeight?: number;
    targetBodyFat?: number;
    targetDate?: string;
    weeklyWorkouts: number;
    dailyCalories?: number;
  };
  preferences: {
    preferredWorkoutTime: 'morning' | 'afternoon' | 'evening' | 'flexible';
    workoutDuration: 'short' | 'medium' | 'long'; // 30min, 60min, 90min+
    restDays: string[];
    notifications: boolean;
    units: 'metric' | 'imperial';
    language: 'pt' | 'en' | 'es';
    theme: 'light' | 'dark' | 'auto';
  };
  restrictions: {
    injuries?: string[];
    disabilities?: string[];
    medications?: string[];
    allergies?: string[];
    equipment?: string[]; // equipamentos disponíveis
  };
  statistics: {
    totalWorkouts: number;
    totalTime: number; // em minutos
    currentStreak: number;
    longestStreak: number;
    joinDate: string;
    lastWorkout?: string;
  };
}

export interface UserSettings {
  userId: string;
  notifications: {
    workoutReminders: boolean;
    restDayReminders: boolean;
    achievementNotifications: boolean;
    motivationalMessages: boolean;
    customReminders: NotificationSchedule[];
  };
  privacy: {
    profileVisibility: 'public' | 'friends' | 'private';
    shareWorkouts: boolean;
    shareProgress: boolean;
    allowFriendRequests: boolean;
  };
  app: {
    autoPlay: boolean;
    soundEffects: boolean;
    vibration: boolean;
    keepScreenOn: boolean;
    autoAdvanceExercises: boolean;
    showTips: boolean;
  };
  sync: {
    autoBackup: boolean;
    backupFrequency: 'daily' | 'weekly' | 'monthly';
    lastBackup?: string;
    cloudSync: boolean;
  };
}

export interface NotificationSchedule {
  id: string;
  title: string;
  message: string;
  days: string[]; // dias da semana
  time: string; // formato HH:mm
  isActive: boolean;
  type: 'workout' | 'rest' | 'custom';
  sound?: string;
  vibration?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'workout' | 'consistency' | 'progress' | 'special';
  requirement: {
    type: 'workout_count' | 'streak' | 'weight_lifted' | 'time_exercised' | 'specific_exercise';
    value: number;
    timeframe?: 'day' | 'week' | 'month' | 'year' | 'all_time';
  };
  isUnlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0-100
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserProgress {
  userId: string;
  date: string;
  measurements: {
    weight?: number;
    bodyFat?: number;
    muscleMass?: number;
    bmi?: number;
    waist?: number;
    chest?: number;
    arms?: number;
    thighs?: number;
  };
  photos?: {
    front?: string;
    side?: string;
    back?: string;
  };
  notes?: string;
  mood?: 1 | 2 | 3 | 4 | 5;
  energy?: 1 | 2 | 3 | 4 | 5;
}

export interface ExportData {
  exportDate: string;
  userId: string;
  userEmail: string;
  version: string;
  data: {
    profile: UserProfile;
    settings: UserSettings;
    workouts: any[];
    progress: UserProgress[];
    achievements: Achievement[];
    customExercises: any[];
    customPlans: any[];
  };
  metadata: {
    totalWorkouts: number;
    dateRange: {
      start: string;
      end: string;
    };
    fileSize: number;
    checksum: string;
  };
}
