'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const savedUser = window.localStorage.getItem('metro-user');
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch (error) {
      console.error('Auth init failed', error);
    }
  }, []);

  const login = (email, password) => {
    if (!email || !password) return false;

    const nextUser = {
      name: email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' '),
      email,
      role: 'member',
    };

    window.localStorage.setItem('metro-user', JSON.stringify(nextUser));
    setUser(nextUser);
    return true;
  };

  const logout = () => {
    window.localStorage.removeItem('metro-user');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
