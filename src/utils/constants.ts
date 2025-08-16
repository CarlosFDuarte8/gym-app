// Constantes para o aplicativo Gym
export const APP_CONFIG = {
  name: 'My Gym App',
  version: '1.0.0',
  description: 'Aplicativo completo para gerenciamento de academia e treinos',
};

// Configurações de AsyncStorage
export const STORAGE_KEYS = {
  USERS: '@RNApp:gym_users',
  CATEGORIES: '@RNApp:gym_categories',
  EXERCISES: '@RNApp:gym_exercises',
  TRAINING_PLANS: '@RNApp:gym_training_plans',
  USER_WORKOUTS: '@RNApp:gym_user_workouts',
  USER_PROFILE: '@RNApp:gym_user_profile',
  SETTINGS: '@RNApp:gym_settings',
  ACHIEVEMENTS: '@RNApp:gym_achievements',
  PHYSICAL_ASSESSMENTS: '@RNApp:gym_assessments',
  WORKOUT_SESSIONS: '@RNApp:gym_workout_sessions',
  PERSONAL_RECORDS: '@RNApp:gym_personal_records',
  NOTIFICATION_SETTINGS: '@RNApp:gym_notification_settings',
  NOTIFICATION_HISTORY: '@RNApp:gym_notification_history',
  USER_PROGRESS: '@RNApp:gym_user_progress',
  APP_STATE: '@RNApp:gym_app_state',
  FIRST_TIME_USER: '@RNApp:gym_first_time_user',
  CURRENT_WORKOUT: '@RNApp:gym_current_workout',
  REST_TIMER: '@RNApp:gym_rest_timer',
};

// Níveis de dificuldade
export const DIFFICULTY_LEVELS = {
  BEGINNER: 'Iniciante',
  INTERMEDIATE: 'Intermediário',
  ADVANCED: 'Avançado',
} as const;

// Tipos de treino
export const WORKOUT_TYPES = {
  STRENGTH: 'Força',
  HYPERTROPHY: 'Hipertrofia',
  CARDIO: 'Cardio',
  FUNCTIONAL: 'Funcional',
  MOBILITY: 'Mobilidade',
  ENDURANCE: 'Resistência',
} as const;

// Níveis de intensidade
export const INTENSITY_LEVELS = {
  LOW: 'Baixo',
  MEDIUM: 'Médio',
  HIGH: 'Alto',
} as const;

// Dias da semana
export const WEEK_DAYS = [
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
  'Domingo',
] as const;

// Equipamentos comuns
export const EQUIPMENT_TYPES = [
  'Peso corporal',
  'Halteres',
  'Barra',
  'Máquina',
  'Elástico',
  'Kettlebell',
  'TRX',
  'Bola Suíça',
  'Step',
  'Banco',
  'Smith Machine',
  'Pulley',
  'Esteira',
  'Bicicleta Ergométrica',
  'Elíptico',
  'Barras Paralelas',
] as const;

// Grupos musculares principais
export const MUSCLE_GROUPS = [
  'Quadríceps',
  'Isquiotibiais',
  'Glúteos',
  'Panturrilhas',
  'Gastrocnêmio',
  'Sóleo',
  'Bíceps',
  'Tríceps',
  'Deltóide Anterior',
  'Deltóide Médio',
  'Deltóide Posterior',
  'Peitoral Maior',
  'Peitoral Superior',
  'Latíssimo',
  'Rombóides',
  'Trapézio',
  'Eretores da Espinha',
  'Reto Abdominal',
  'Oblíquos',
  'Core',
  'Braquiorradial',
  'Sistema Cardiovascular',
  'Corpo Todo',
] as const;

// Configurações de tema
export const THEME_COLORS = {
  primary: '#6200EE',
  secondary: '#03DAC6',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  error: '#B00020',
  success: '#4CAF50',
  warning: '#FF9800',
  info: '#2196F3',
};

// Configurações de navegação
export const NAVIGATION_ROUTES = {
  AUTH_STACK: 'AuthStack',
  APP_STACK: 'AppStack',
  BOTTOM_TABS: 'BottomTabs',
  
  // Auth screens
  LOGIN: 'Login',
  REGISTER: 'Register',
  
  // Main screens
  HOME: 'Home',
  WORKOUT: 'Workout',
  MENU: 'Menu',
  
  // Management screens
  CATEGORY_MANAGEMENT: 'CategoryManagement',
  EXERCISE_MANAGEMENT: 'ExerciseManagement',
  TRAINING_PLAN_MANAGEMENT: 'TrainingPlanManagement',
  TRAINING_PLAN_DETAIL: 'TrainingPlanDetail',
  REPORTS: 'Reports',
  PHYSICAL_ASSESSMENT: 'PhysicalAssessment',
  WORKOUT_DETAIL: 'WorkoutDetail',
} as const;

// Configurações de formulários
export const FORM_VALIDATION = {
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  DESCRIPTION_MAX_LENGTH: 200,
  INSTRUCTIONS_MAX_LENGTH: 1000,
  PASSWORD_MIN_LENGTH: 6,
  
  // Validações de treino
  MIN_SETS: 1,
  MAX_SETS: 10,
  MIN_REPS: 1,
  MAX_REPS: 100,
  MIN_DURATION: 1,
  MAX_DURATION: 480, // 8 horas
  MIN_REST_TIME: 10,
  MAX_REST_TIME: 600, // 10 minutos
};

// Configurações de mídia
export const MEDIA_CONFIG = {
  IMAGE_QUALITY: 0.8,
  IMAGE_MAX_WIDTH: 800,
  IMAGE_MAX_HEIGHT: 600,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
};

// Mensagens padrão
export const MESSAGES = {
  SUCCESS: {
    SAVE: 'Dados salvos com sucesso!',
    DELETE: 'Item removido com sucesso!',
    UPDATE: 'Dados atualizados com sucesso!',
    WORKOUT_COMPLETE: 'Treino concluído com sucesso!',
  },
  ERROR: {
    GENERIC: 'Ocorreu um erro inesperado.',
    NETWORK: 'Erro de conexão. Verifique sua internet.',
    VALIDATION: 'Por favor, verifique os dados informados.',
    NOT_FOUND: 'Item não encontrado.',
    PERMISSION: 'Permissão negada.',
  },
  CONFIRMATION: {
    DELETE: 'Tem certeza que deseja excluir este item?',
    CANCEL_WORKOUT: 'Tem certeza que deseja cancelar o treino?',
    LOGOUT: 'Tem certeza que deseja sair?',
  },
};

// Configurações de animação
export const ANIMATION_CONFIG = {
  FAST: 200,
  MEDIUM: 300,
  SLOW: 500,
  
  // Tipos de animação
  FADE_IN: 'fadeIn',
  SLIDE_UP: 'slideUp',
  SLIDE_DOWN: 'slideDown',
  SCALE: 'scale',
};

// Configurações de notificação
export const NOTIFICATION_CONFIG = {
  WORKOUT_REMINDER: {
    title: 'Hora do Treino! 💪',
    body: 'Não esqueça do seu treino de hoje.',
  },
  REST_REMINDER: {
    title: 'Descanso Concluído',
    body: 'Está na hora do próximo exercício!',
  },
  ACHIEVEMENT: {
    title: 'Conquista Desbloqueada! 🏆',
    body: 'Parabéns por atingir uma nova meta!',
  },
  ENCOURAGEMENT: {
    title: 'Continue Firme! 🔥',
    body: 'Você está indo muito bem!',
  },
  WORKOUT_COMPLETE: {
    title: 'Treino Concluído! ✅',
    body: 'Parabéns por completar o treino!',
  },
  STREAK_REMINDER: {
    title: 'Mantenha a Sequência! 📈',
    body: 'Você tem {days} dias seguidos treinando!',
  },
};

// Configurações padrão de notificação
export const DEFAULT_NOTIFICATION_SCHEDULE = [
  { day: 'monday' as const, time: '06:00', enabled: true },
  { day: 'tuesday' as const, time: '06:00', enabled: true },
  { day: 'wednesday' as const, time: '06:00', enabled: true },
  { day: 'thursday' as const, time: '06:00', enabled: true },
  { day: 'friday' as const, time: '06:00', enabled: true },
  { day: 'saturday' as const, time: '08:00', enabled: true },
  { day: 'sunday' as const, time: '09:00', enabled: false },
];

// Configurações de gráficos e relatórios
export const CHART_CONFIG = {
  COLORS: [
    '#6200EE',
    '#03DAC6',
    '#FF5722',
    '#4CAF50',
    '#FF9800',
    '#2196F3',
    '#9C27B0',
    '#795548',
  ],
  ANIMATION_DURATION: 1000,
};

// Status de treino
export const WORKOUT_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  PAUSED: 'paused',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  MINIMIZED: 'minimized',
} as const;

// Tipos de conquistas
export const ACHIEVEMENT_TYPES = {
  WORKOUT_COUNT: 'workout_count',
  CONSISTENCY: 'consistency',
  PERSONAL_RECORD: 'personal_record',
  WEIGHT_GOAL: 'weight_goal',
  DURATION_GOAL: 'duration_goal',
} as const;

export type DifficultyLevel = typeof DIFFICULTY_LEVELS[keyof typeof DIFFICULTY_LEVELS];
export type WorkoutType = typeof WORKOUT_TYPES[keyof typeof WORKOUT_TYPES];
export type IntensityLevel = typeof INTENSITY_LEVELS[keyof typeof INTENSITY_LEVELS];
export type WeekDay = typeof WEEK_DAYS[number];
export type EquipmentType = typeof EQUIPMENT_TYPES[number];
export type MuscleGroup = typeof MUSCLE_GROUPS[number];
export type WorkoutStatus = typeof WORKOUT_STATUS[keyof typeof WORKOUT_STATUS];
export type AchievementType = typeof ACHIEVEMENT_TYPES[keyof typeof ACHIEVEMENT_TYPES];
