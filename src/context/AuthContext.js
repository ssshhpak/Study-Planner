import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authRequest } from '../api/authApi';

const STORAGE_KEY = 'study-planner/auth-session-v1';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const restore = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const cached = JSON.parse(raw);
        if (!cached?.token || !cached?.user) return;
        if (active) { setToken(cached.token); setUser(cached.user); }
        try {
          const result = await authRequest('/me', { token: cached.token });
          if (!active) return;
          setUser(result.user);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ token: cached.token, user: result.user }));
        } catch (error) {
          if (!active) return;
          if (error.status === 401) {
            setToken(null); setUser(null);
            await AsyncStorage.removeItem(STORAGE_KEY);
          }
          // Preserve the cached session during a temporary server/network outage.
        }
      } catch (error) {
        console.warn('Could not restore account session', error);
      } finally {
        if (active) setReady(true);
      }
    };
    restore();
    return () => { active = false; };
  }, []);

  const saveSession = useCallback(async (result) => {
    const session = { token: result.token, user: result.user };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setToken(session.token);
    setUser(session.user);
    return session.user;
  }, []);

  const register = useCallback(async (body) => saveSession(await authRequest('/auth/register', { method: 'POST', body })), [saveSession]);
  const login = useCallback(async (body) => saveSession(await authRequest('/auth/login', { method: 'POST', body })), [saveSession]);
  const logout = useCallback(async () => {
    const sessionToken = token;
    setToken(null);
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
    // Local logout should be immediate; revoke the server session in the background.
    if (sessionToken) authRequest('/auth/logout', { method: 'POST', token: sessionToken }).catch(() => {});
  }, [token]);

  const update = useCallback(async (path, body) => {
    const result = await authRequest(path, { method: 'PATCH', token, body });
    if (result.user) {
      setUser(result.user);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user: result.user }));
    }
    return result;
  }, [token]);

  const value = useMemo(() => ({
    token, user, ready, register, login, logout,
    updateEmail: (body) => update('/account/email', body),
    updatePhone: (body) => update('/account/phone', body),
    changePassword: (body) => update('/account/password', body),
  }), [token, user, ready, register, login, logout, update]);

  return <AuthContext.Provider value={value}>{ready ? children : null}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
