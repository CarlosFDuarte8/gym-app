import {DefaultTheme as NavigationTheme} from '@react-navigation/native';
import {MD3LightTheme, MD3DarkTheme} from 'react-native-paper';

// Cores base para o tema fitness
const fitnessColors = {
  primary: '#1a2a6c',       // Azul escuro - cor principal
  secondary: '#fdbb2d',     // Amarelo dourado - energia
  accent: '#b21f1f',        // Vermelho - ação/urgência
  background: '#f8f9fa',    // Fundo claro
  surface: '#ffffff',       // Superfícies brancas
  text: '#2b2d42',         // Texto escuro
  error: '#e63946',         // Erros
  success: '#2a9d8f',      // Sucesso
  warning: '#f4a261',       // Avisos
  info: '#457b9d',          // Informações
};

export const lightTheme = {
  ...MD3LightTheme,
  roundness: 8, // Bordas mais arredondadas
  colors: {
    ...MD3LightTheme.colors,
    // Cores principais
    primary: fitnessColors.primary,
    onPrimary: '#ffffff',
    primaryContainer: '#e2e8f0',
    onPrimaryContainer: fitnessColors.primary,
    secondary: fitnessColors.secondary,
    onSecondary: '#000000',
    secondaryContainer: '#fef3c7',
    onSecondaryContainer: fitnessColors.secondary,
    tertiary: fitnessColors.accent,
    onTertiary: '#ffffff',
    
    // Cores de fundo e superfície
    background: fitnessColors.background,
    onBackground: fitnessColors.text,
    surface: fitnessColors.surface,
    onSurface: fitnessColors.text,
    surfaceVariant: '#f1f5f9',
    onSurfaceVariant: '#64748b',
    
    // Cores de estado
    error: fitnessColors.error,
    onError: '#ffffff',
    errorContainer: '#fee2e2',
    onErrorContainer: fitnessColors.error,
    success: fitnessColors.success,
    warning: fitnessColors.warning,
    info: fitnessColors.info,
    
    // Outros elementos
    outline: '#e2e8f0',
    outlineVariant: '#cbd5e1',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#1e293b',
    inverseOnSurface: '#f1f5f9',
    inversePrimary: '#93c5fd',
    elevation: {
      level0: 'transparent',
      level1: '#ffffff',
      level2: '#ffffff',
      level3: '#ffffff',
      level4: '#ffffff',
      level5: '#ffffff',
    },
    
    // Cores customizadas adicionais
    accent: fitnessColors.accent,
    card: fitnessColors.surface,
    textPrimary: fitnessColors.text,
    border: '#e2e8f0',
    input: '#f1f5f9',
    placeholder: '#94a3b8',
    icon: '#64748b',
    tag: '#e2e8f0',
    navigationPrimary: fitnessColors.primary,
    loader: '#cbd5e1',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  roundness: 8,
  colors: {
    ...MD3DarkTheme.colors,
    // Cores principais
    primary: '#93c5fd',
    onPrimary: '#1e3a8a',
    primaryContainer: '#1e3a8a',
    onPrimaryContainer: '#93c5fd',
    secondary: '#fcd34d',
    onSecondary: '#000000',
    secondaryContainer: '#92400e',
    onSecondaryContainer: '#fcd34d',
    tertiary: '#fca5a5',
    onTertiary: '#7f1d1d',
    
    // Cores de fundo e superfície
    background: '#0f172a',
    onBackground: '#e2e8f0',
    surface: '#1e293b',
    onSurface: '#e2e8f0',
    surfaceVariant: '#334155',
    onSurfaceVariant: '#cbd5e1',
    
    // Cores de estado
    error: '#fca5a5',
    onError: '#7f1d1d',
    errorContainer: '#7f1d1d',
    onErrorContainer: '#fca5a5',
    success: '#86efac',
    warning: '#fdba74',
    info: '#7dd3fc',
    
    // Outros elementos
    outline: '#475569',
    outlineVariant: '#334155',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#e2e8f0',
    inverseOnSurface: '#1e293b',
    inversePrimary: '#1e3a8a',
    elevation: {
      level0: 'transparent',
      level1: '#1e293b',
      level2: '#1e293b',
      level3: '#1e293b',
      level4: '#1e293b',
      level5: '#1e293b',
    },
    
    // Cores customizadas adicionais
    accent: '#fca5a5',
    card: '#1e293b',
    textPrimary: '#e2e8f0',
    border: '#334155',
    input: '#334155',
    placeholder: '#94a3b8',
    icon: '#cbd5e1',
    tag: '#334155',
    navigationPrimary: '#93c5fd',
    loader: '#475569',
  },
};

// Temas de navegação
export const navigationLightTheme = {
  ...NavigationTheme,
  colors: {
    ...NavigationTheme.colors,
    primary: fitnessColors.primary,
    background: fitnessColors.background,
    card: fitnessColors.surface,
    text: fitnessColors.text,
    border: '#e2e8f0',
    notification: fitnessColors.accent,
  },
};

export const navigationDarkTheme = {
  ...NavigationTheme,
  dark: true,
  colors: {
    ...NavigationTheme.colors,
    primary: '#93c5fd',
    background: '#0f172a',
    card: '#1e293b',
    text: '#e2e8f0',
    border: '#334155',
    notification: '#fca5a5',
  },
};

export type AppTheme = typeof lightTheme;

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

export const navigationThemes = {
  light: navigationLightTheme,
  dark: navigationDarkTheme,
} as const;

export type ThemeType = keyof typeof themes;