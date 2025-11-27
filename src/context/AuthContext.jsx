import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

const STORAGE_KEY = 'admin-dashboard-user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = async ({ email, password }) => {
    // Mock authentication. Replace with real API in production.
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Simple mock: accept any credentials, but you can add checks here.
    const fakeUser = {
      id: 1,
      name: 'Jane Doe',
      email,
      role: 'Administrator',
      avatarUrl: 'https://ui-avatars.com/api/?name=Jane+Doe',
    };

    setUser(fakeUser);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fakeUser));
    return fakeUser;
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
