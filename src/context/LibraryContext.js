import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { initialState, libraryReducer } from './libraryReducer';
import { useAuth } from './AuthContext';
import { useAppTheme } from './ThemeContext';

export const STORAGE_KEY = 'study-planner/tasks-v1';
const PlannerContext = createContext(null);

export function LibraryProvider({ children }) {
  const { user } = useAuth();
  const { colors } = useAppTheme();
  const storageKey = user ? `${STORAGE_KEY}/${user.id}` : STORAGE_KEY;
  const [state, dispatch] = useReducer(libraryReducer, initialState);
  const [ready, setReady] = useState(false);
  const loadedKey = useRef(null);

  useEffect(() => {
    let active = true;
    setReady(false);
    AsyncStorage.getItem(storageKey)
      .then((raw) => {
        if (!active) return;
        dispatch({ type: 'hydrate', payload: raw ? JSON.parse(raw) : initialState });
        loadedKey.current = storageKey;
      })
      .catch((error) => {
        console.warn('Не удалось загрузить задачи', error);
        if (active) { dispatch({ type: 'hydrate', payload: initialState }); loadedKey.current = storageKey; }
      })
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, [storageKey]);

  useEffect(() => {
    if (!ready || loadedKey.current !== storageKey) return;
    AsyncStorage.setItem(storageKey, JSON.stringify(state)).catch((error) => console.warn('Не удалось сохранить задачи', error));
  }, [state, ready, storageKey]);

  const currentKeyReady = ready && loadedKey.current === storageKey;
  const value = useMemo(() => ({ ...state, ready: currentKeyReady, dispatch }), [state, currentKeyReady]);
  return (
    <PlannerContext.Provider value={value}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={{ flex: 1, opacity: currentKeyReady ? 1 : 0 }} pointerEvents={currentKeyReady ? 'auto' : 'none'} accessibilityElementsHidden={!currentKeyReady} importantForAccessibility={currentKeyReady ? 'auto' : 'no-hide-descendants'}>
          {children}
        </View>
        {!currentKeyReady ? <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}><ActivityIndicator size="large" color={colors.accent} /></View> : null}
      </View>
    </PlannerContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(PlannerContext);
  if (!context) throw new Error('useLibrary должен использоваться внутри LibraryProvider');
  return context;
}
