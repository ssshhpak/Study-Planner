import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LibraryProvider } from './src/context/LibraryContext';
import { AuthProvider } from './src/context/AuthContext';
import { LanguageProvider } from './src/context/LanguageContext';
import { ThemeProvider, useAppTheme } from './src/context/ThemeContext';
import AppNavigator from './src/navigation/AppNavigator';
import { getNavigationTheme } from './src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <LibraryProvider>
              <PlannerApp />
            </LibraryProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function PlannerApp() {
  const { colors, dark } = useAppTheme();
  return (
    <NavigationContainer theme={getNavigationTheme(colors, dark)}>
      <AppNavigator />
      <StatusBar style={dark ? 'light' : 'dark'} />
    </NavigationContainer>
  );
}
