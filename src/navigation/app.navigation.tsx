import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from '../screens/Home';
import WorkoutDetailScreen from '../screens/WorkoutDetail';
import BottomTabNavigator from './bottom.navigation';
import PhysicalAssessmentScreen from '../screens/PhysicalAssessment';
import CategoryManagementScreen from '../screens/CategoryManagement';
import ExerciseManagementScreen from '../screens/ExerciseManagement';
import TrainingPlanManagementScreen from '../screens/TrainingPlanManagement';
import TrainingPlanDetailScreen from '../screens/TrainingPlanDetail';
import ReportsScreen from '../screens/Reports';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import NotificationSettingsScreen from '../screens/NotificationSettingsScreen';

export type AppStackParamList = {
  BottomTabNavigator: undefined;
  HomeScreen: undefined;
  WorkoutDetail: { plan: any };
  PhysicalAssessment: undefined;
  CategoryManagement: undefined;
  ExerciseManagement: { categoryId?: number };
  TrainingPlanManagement: undefined;
  TrainingPlanDetail: { planId: any };
  Reports: undefined;
  Settings: undefined;
  Profile: undefined;
  NotificationSettings: undefined;
};

const AppStack = createNativeStackNavigator<AppStackParamList>();

export const AppNavigation: React.FC = () => {
  return (
    <AppStack.Navigator initialRouteName="BottomTabNavigator">
      <AppStack.Screen
        name="BottomTabNavigator"
        component={BottomTabNavigator}
        options={{ title: 'Bem-Vindo', headerShown: false }}
      />
      <AppStack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ title: 'Bem-Vindo', headerShown: false }}
      />
      <AppStack.Screen
        name="WorkoutDetail"
        component={WorkoutDetailScreen}
        options={{ title: 'Treino em Andamento' }}
      />
      <AppStack.Screen
        name="PhysicalAssessment"
        component={PhysicalAssessmentScreen}
        options={{ title: 'Avaliação Física' }}
      />
      <AppStack.Screen
        name="CategoryManagement"
        component={CategoryManagementScreen}
        options={{ title: 'Gerenciar Categorias' }}
      />
      <AppStack.Screen
        name="ExerciseManagement"
        component={ExerciseManagementScreen}
        options={{ title: 'Gerenciar Exercícios' }}
      />
      <AppStack.Screen
        name="TrainingPlanManagement"
        component={TrainingPlanManagementScreen}
        options={{ title: 'Gerenciar Planos' }}
      />
      <AppStack.Screen
        name="TrainingPlanDetail"
        component={TrainingPlanDetailScreen}
        options={{ title: 'Detalhes do Plano' }}
      />
      <AppStack.Screen
        name="Reports"
        component={ReportsScreen}
        options={{ title: 'Relatórios' }}
      />
      <AppStack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Configurações' }}
      />
      <AppStack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Perfil' }}
      />
      <AppStack.Screen
        name="NotificationSettings"
        component={NotificationSettingsScreen}
        options={{ title: 'Configurações de Notificação' }}
      />
    </AppStack.Navigator>
  );
};
