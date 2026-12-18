import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getShadow, palettes } from '../theme';

const STORAGE_KEY = 'study-planner/theme-v1';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => { if (saved === 'light' || saved === 'dark') setMode(saved); })
      .catch((error) => console.warn('Could not load theme', error))
      .finally(() => setReady(true));
  }, []);

  const updateMode = (nextMode) => {
    if (nextMode !== 'light' && nextMode !== 'dark') return;
    setMode(nextMode);
    AsyncStorage.setItem(STORAGE_KEY, nextMode).catch((error) => console.warn('Could not save theme', error));
  };

  const value = useMemo(() => ({ mode, dark: mode === 'dark', colors: palettes[mode], shadow: getShadow(mode === 'dark'), setMode: updateMode }), [mode]);
  return <ThemeContext.Provider value={value}>{ready ? children : null}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useAppTheme must be used inside ThemeProvider');
  return context;
}
