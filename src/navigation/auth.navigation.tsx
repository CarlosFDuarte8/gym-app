import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SignInScreen } from '../screens/Auth';

const AuthStack = createNativeStackNavigator();

export const AuthNavigation: React.FC = () => {
  return (
    <AuthStack.Navigator
    id={undefined}
    >
      <AuthStack.Screen name="SignInScreen" component={SignInScreen} />
    </AuthStack.Navigator>
  );
};
