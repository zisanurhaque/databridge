// TODO: replace with Auth.js session in Phase 6
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../lib/mock/users';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string) => Promise<boolean>;
  register: (name: string, email: string) => Promise<boolean>;
  logout: () => void;
  users: User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    if (typeof window !== 'undefined') {
      const savedUsers = localStorage.getItem('app_users');
      if (savedUsers) {
        try {
          return JSON.parse(savedUsers);
        } catch (e) {
          console.error('Error parsing saved users, using mock list', e);
        }
      }
    }
    return MOCK_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('current_user');
      if (savedUser) {
        try {
          return JSON.parse(savedUser);
        } catch (e) {
          console.error('Error parsing current user', e);
        }
      }
    }
    return null;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('app_users', JSON.stringify(users));
    }
  }, [users]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (currentUser) {
        localStorage.setItem('current_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('current_user');
      }
    }
  }, [currentUser]);

  const login = async (email: string): Promise<boolean> => {
    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );
    if (matchedUser) {
      setCurrentUser(matchedUser);
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string): Promise<boolean> => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );
    if (exists) {
      return false;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role: 'customer',
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, users }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
