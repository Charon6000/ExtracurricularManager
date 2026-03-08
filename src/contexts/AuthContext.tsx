import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, AuthState } from '../types';

const AuthContext = createContext<AuthState | null>(null);

const MOCK_USERS: Record<string, User & { password: string }> = {
  'admin@domskraju.pl': { id: '1', name: 'Jan Kowalski', email: 'admin@domskraju.pl', role: 'admin', password: 'admin123' },
  'rodzic@domskraju.pl': { id: '2', name: 'Anna Kowalska', email: 'rodzic@domskraju.pl', role: 'parent', password: 'rodzic123' },
  'wolontariusz@domskraju.pl': { id: '3', name: 'Marek Nowak', email: 'wolontariusz@domskraju.pl', role: 'volunteer', password: 'wolontariusz123' },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('dns_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string) => {
    const found = MOCK_USERS[email.toLowerCase()];
    if (!found) throw new Error('Nieprawidłowy email lub hasło');
    const { password: pw, ...userData } = found;
    if (pw !== password) throw new Error('Nieprawidłowy email lub hasło');
    setUser(userData);
    localStorage.setItem('dns_user', JSON.stringify(userData));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('dns_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

