import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import AddTaskScreen from '../screens/AddTaskScreen';
import CatalogScreen from '../screens/CatalogScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AccountScreen from '../screens/AccountScreen';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useAppTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();
const tabIcon = (symbol) => ({ color }) => <Text style={{ color, fontSize: 19 }}>{symbol}</Text>;

export default function AppNavigator() {
  const { t } = useLanguage();
  const { colors } = useAppTheme();
  const { user } = useAuth();
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.accent, tabBarInactiveTintColor: colors.muted, tabBarStyle: { height: 72, paddingTop: 9, paddingBottom: 9, borderTopColor: colors.border, backgroundColor: colors.card }, tabBarLabelStyle: { fontSize: 11, fontWeight: '700' } }}>
      <Tab.Screen name="Today" component={CatalogScreen} options={{ title: t('tab.today'), tabBarIcon: tabIcon('◷') }} />
      <Tab.Screen name="Tasks" component={FavoritesScreen} options={{ title: t('tab.tasks'), tabBarIcon: tabIcon('☷') }} />
      <Tab.Screen name="AddTask" component={AddTaskScreen} options={{ title: t('tab.add'), tabBarIcon: tabIcon('+') }} listeners={({ navigation }) => ({
        tabPress: (event) => {
          if (!user) {
            event.preventDefault();
            navigation.navigate('Account', { authMode: 'register', returnTo: 'AddTask' });
          }
        },
      })} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: t('tab.settings'), tabBarIcon: tabIcon('⚙') }} />
      <Tab.Screen name="Account" component={AccountScreen} options={{ title: t('tab.account'), tabBarIcon: tabIcon('◉') }} />
    </Tab.Navigator>
  );
}
