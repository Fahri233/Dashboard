import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type UserRole = 'viewer' | 'admin';

interface AuthContextType {
  role: UserRole;
  isAdmin: boolean;
  isCheckingAuth: boolean;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  loginAdmin: (password: string) => Promise<void>;
  logoutAdmin: () => Promise<void>;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('viewer');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const refreshAuth = useCallback(async () => {
    setIsCheckingAuth(true);
    try {
      const res = await fetch('/api/auth', { method: 'GET', cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        setRole(json.authenticated && json.role === 'admin' ? 'admin' : 'viewer');
      } else {
        setRole('viewer');
      }
    } catch {
      setRole('viewer');
    } finally {
      setIsCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const openLoginModal = useCallback(() => setIsLoginModalOpen(true), []);
  const closeLoginModal = useCallback(() => setIsLoginModalOpen(false), []);

  const loginAdmin = useCallback(async (password: string) => {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', password })
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.authenticated) {
      throw new Error(json.error || 'Sandi Admin tidak sesuai.');
    }
    setRole('admin');
    setIsLoginModalOpen(false);
  }, []);

  const logoutAdmin = useCallback(async () => {
    try {
      await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' })
      });
    } finally {
      setRole('viewer');
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        role,
        isAdmin: role === 'admin',
        isCheckingAuth,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        loginAdmin,
        logoutAdmin,
        refreshAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
