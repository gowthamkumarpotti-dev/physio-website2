import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Mock users for demo
const MOCK_USERS: Record<string, User> = {
  'customer@demo.com': {
    id: 'u1', name: 'Arjun Sharma', email: 'customer@demo.com',
    role: 'customer', isVerified: true, createdAt: '2024-01-01',
    kycStatus: 'approved', walletBalance: 2500,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
  },
  'lender@demo.com': {
    id: 'u2', name: 'Priya Patel', email: 'lender@demo.com',
    role: 'lender', isVerified: true, createdAt: '2024-01-01',
    kycStatus: 'approved', walletBalance: 15800,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  },
  'admin@demo.com': {
    id: 'u3', name: 'Rahul Admin', email: 'admin@demo.com',
    role: 'admin', isVerified: true, createdAt: '2024-01-01',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('re_token');
    const storedUser = localStorage.getItem('re_user');
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {}
    }
    setIsLoading(false);
  }, []);

  const login = useCallback((newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('re_token', newToken);
    localStorage.setItem('re_user', JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('re_token');
    localStorage.removeItem('re_user');
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      localStorage.setItem('re_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{
      user, token, isAuthenticated: !!user, isLoading, login, logout, updateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export { MOCK_USERS };
