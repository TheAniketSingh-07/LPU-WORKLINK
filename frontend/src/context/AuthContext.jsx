import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { authApi } from '../services/endpoints';
import { tokenStore } from '../services/api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const qc = useQueryClient();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!tokenStore.get()); // no token = nothing to restore

  // Restore the session from the saved JWT on page load
  useEffect(() => {
    if (!tokenStore.get()) return;
    authApi.me().then(setUser).catch(tokenStore.clear).finally(() => setReady(true));
  }, []);
  // The axios interceptor fires this when the server rejects the token (expired / suspended)
  useEffect(() => {
    const out = () => { qc.clear(); setUser(null); };
    window.addEventListener('wl-unauthorized', out);
    return () => window.removeEventListener('wl-unauthorized', out);
  }, [qc]);

  const login = useCallback(async (body, remember) => {
    const { token } = await authApi.login(body);
    tokenStore.set(token, remember);
    setUser(await authApi.me());
  }, []);
  const register = useCallback(async (body) => {
    const { token } = await authApi.register(body);
    tokenStore.set(token, true);
    setUser(await authApi.me());
  }, []);
  const logout = useCallback(() => { tokenStore.clear(); qc.clear(); setUser(null); }, [qc]);

  const value = useMemo(() => ({ user, setUser, ready, login, register, logout }), [user, ready, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
