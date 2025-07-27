import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from '../screens/Home';
import WorkoutDetailScreen from '../screens/WorkoutDetail';
import BottomTabNavigator from './bottom.navigation';
import PhysicalAssessmentScreen from '../screens/PhysicalAssessment';

const AppStack = createNativeStackNavigator();

export const AppNavigation: React.FC = () => {
  return (
    <AppStack.Navigator id={undefined} initialRouteName="BottomTabNavigator">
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
        options={{ title: 'Bem-Vindo' }}
      />
      <AppStack.Screen
        name="PhysicalAssessment"
        component={PhysicalAssessmentScreen}
        options={{ title: 'Avaliação Física' }}
      />
    </AppStack.Navigator>
  );
};
