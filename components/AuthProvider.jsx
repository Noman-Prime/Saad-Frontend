'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';
const Auth = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    api('/auth/me').then(data => { if (active) setUser(data.user); }).catch(() => {}).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  async function authenticate(mode, body) {
    const data = await api('/auth/' + mode, { method: 'POST', body });
    setUser(data.user);
    return data.user;
  }
  async function logout() {
    await api('/auth/logout', { method: 'POST', body: {} });
    setUser(null);
  }
  return <Auth.Provider value={{ user, loading, authenticate, logout }}>{children}</Auth.Provider>;
}
export const useAuth = () => useContext(Auth);
