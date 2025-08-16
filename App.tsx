import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { NavigationRoute } from './src/navigation';
import { Provider as PaperProvider } from 'react-native-paper';
import { themes, navigationThemes } from './src/theme';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { WorkoutProvider } from './src/contexts/WorkoutContext';
import { NotificationProvider } from './src/contexts/NotificationContext';
import { WelcomeModal } from './src/components/WelcomeModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './src/utils/constants';
import { TrainingPlanProvider } from '~/contexts/TrainingPlanContext';

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const checkFirstTime = async () => {
      if (user && isAuthenticated) {
        try {
          const firstTimeKey = `${STORAGE_KEYS.FIRST_TIME_USER}_${user.id}`;
          const hasSeenWelcome = await AsyncStorage.getItem(firstTimeKey);

          if (!hasSeenWelcome) {
            setShowWelcome(true);
          }
        } catch (error) {
          console.error('Erro ao verificar primeiro acesso:', error);
        }
      }
    };

    checkFirstTime();
  }, [user, isAuthenticated]);

  const handleWelcomeDismiss = async () => {
    setShowWelcome(false);

    if (user) {
      try {
        const firstTimeKey = `${STORAGE_KEYS.FIRST_TIME_USER}_${user.id}`;
        await AsyncStorage.setItem(firstTimeKey, 'true');
      } catch (error) {
        console.error('Erro ao marcar primeiro acesso:', error);
      }
    }
  };

  return (
    <>
      <NavigationRoute />
      <WelcomeModal visible={showWelcome} onDismiss={handleWelcomeDismiss} />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PaperProvider theme={themes.light}>
        <NavigationContainer theme={navigationThemes.light}>
          <WorkoutProvider>
            <TrainingPlanProvider>
              <NotificationProvider>
                <AppContent />
              </NotificationProvider>
            </TrainingPlanProvider>
          </WorkoutProvider>
        </NavigationContainer>
      </PaperProvider>
    </AuthProvider>
  );
}
