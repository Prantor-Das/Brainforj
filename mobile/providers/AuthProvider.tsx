import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { User } from '../types';
import { setLogoutHandler, apiPost, apiGet } from '../services/api';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    async function loadToken() {
      try {
        const token = await SecureStore.getItemAsync('auth_token');
        if (token) {
          const res = await apiGet<{ user: User }>('/auth/me');
          setUser(res.user);
        }
      } catch (e) {
        console.error('Initial token load failed', e);
      } finally {
        setIsLoading(false);
      }
    }
    loadToken();
  }, []);

  const handleLogout = async () => {
    await SecureStore.deleteItemAsync('auth_token');
    setUser(null);
    queryClient.clear();
    router.replace('/(auth)');
  };

  useEffect(() => {
    setLogoutHandler(handleLogout);
  }, []);

  const login = async (email: string, password: string) => {
    const res = await apiPost<{ token: string; user: User }>('/auth/login', { email, password });
    await SecureStore.setItemAsync('auth_token', res.token);
    setUser(res.user);
    router.replace('/(tabs)');
  };

  const register = async (email: string, password: string, name: string) => {
    const res = await apiPost<{ token: string; user: User }>('/auth/register', { email, password, name });
    await SecureStore.setItemAsync('auth_token', res.token);
    setUser(res.user);
    router.replace('/(tabs)');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
