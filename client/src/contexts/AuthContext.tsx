import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session, users } from '@shared/schema';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  loginAttempts: number;
  isLockedOut: boolean;
  lockoutTimeRemaining: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loginAttempts, setLoginAttempts] = useLocalStorage('yugma-login-attempts', 0);
  const [lockoutTime, setLockoutTime] = useLocalStorage('yugma-lockout-time', 0);
  const [lockoutTimeRemaining, setLockoutTimeRemaining] = useState(0);
  const [session, setSession] = useLocalStorage<Session | null>('yugma-session', null);

  const isLockedOut = lockoutTimeRemaining > 0;
  const isAuthenticated = !!user;

  // Check session on mount
  useEffect(() => {
    if (session && session.expires > Date.now()) {
      setUser(session.user as User);
    } else if (session) {
      setSession(null);
    }
  }, [session, setSession]);

  // Update lockout timer
  useEffect(() => {
    const interval = setInterval(() => {
      if (lockoutTime > Date.now()) {
        setLockoutTimeRemaining(Math.ceil((lockoutTime - Date.now()) / 1000));
      } else {
        setLockoutTimeRemaining(0);
        if (lockoutTime > 0) {
          setLockoutTime(0);
          setLoginAttempts(0);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lockoutTime, setLockoutTime, setLoginAttempts]);

  const login = async (username: string, password: string): Promise<boolean> => {
    if (isLockedOut) {
      return false;
    }

    const userRecord = users[username as keyof typeof users];
    
    if (userRecord && userRecord.password === password) {
      const newUser: User = { ...userRecord, username } as User;
      const newSession: Session = {
        user: newUser as User,
        expires: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
      };
      
      setUser(newUser);
      setSession(newSession);
      setLoginAttempts(0);
      return true;
    } else {
      const newAttempts = loginAttempts + 1;
      setLoginAttempts(newAttempts);
      
      if (newAttempts >= 3) {
        const lockoutEndTime = Date.now() + (5 * 60 * 1000); // 5 minutes
        setLockoutTime(lockoutEndTime);
        setLockoutTimeRemaining(5 * 60);
      }
      
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated,
      loginAttempts,
      isLockedOut,
      lockoutTimeRemaining
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
