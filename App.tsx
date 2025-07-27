import { NavigationContainer } from '@react-navigation/native';
import { NavigationRoute } from './src/navigation';
import {Provider as PaperProvider } from 'react-native-paper';
import { themes, navigationThemes } from './src/theme';



export default function App() {
  return (
    <PaperProvider theme={themes.light}>
      <NavigationContainer theme={navigationThemes.light}>
        <NavigationRoute />
      </NavigationContainer>
    </PaperProvider>
  );
}
