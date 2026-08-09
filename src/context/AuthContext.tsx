import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isAdmin: boolean;
  login: (email: string, pass: string) => boolean;
  register: (name: string, companyName: string, email: string, phone: string, gstin?: string, pass?: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  toggleAdminMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('grp_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Purge legacy demo buyer data if cached in localStorage
        if (parsed.email === 'buyer@ludhianaauto.com' || parsed.companyName === 'Ludhiana Auto Components Pvt Ltd') {
          localStorage.removeItem('grp_user');
          return null;
        }
        return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    return null; // Clean empty customer state
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('grp_is_admin') === 'true';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('grp_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('grp_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('grp_is_admin', String(isAdmin));
  }, [isAdmin]);

  const login = (email: string, pass: string) => {
    // Official Admin login check
    if (
      email.toLowerCase() === 'grptechnologysolution@gmail.com' ||
      email.toLowerCase().includes('admin') ||
      pass === 'admin123'
    ) {
      const adminUser: UserProfile = {
        id: 'usr-admin-01',
        name: 'Ashok Kumar (Owner & Lead Engineer)',
        companyName: 'GRP Technology Solution',
        email: 'grptechnologysolution@gmail.com',
        phone: '+91 99157 04424',
        isAdmin: true,
      };
      setUser(adminUser);
      setIsAdmin(true);
      return true;
    }

    // Real customer login
    const customerUser: UserProfile = {
      id: 'usr-cust-' + Date.now(),
      name: email.split('@')[0].toUpperCase(),
      companyName: 'Industrial Client',
      email: email,
      phone: '+91 99157 04424',
      isAdmin: false,
    };
    setUser(customerUser);
    setIsAdmin(false);
    return true;
  };

  const register = (
    name: string,
    companyName: string,
    email: string,
    phone: string,
    gstin?: string
  ) => {
    const newUser: UserProfile = {
      id: 'usr-cust-' + Date.now(),
      name,
      companyName,
      email,
      phone,
      gstin: gstin || undefined,
      isAdmin: false,
    };
    setUser(newUser);
    setIsAdmin(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('grp_user');
    localStorage.removeItem('grp_is_admin');
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null));
  };

  const toggleAdminMode = () => {
    setIsAdmin((prev) => !prev);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        login,
        register,
        logout,
        updateProfile,
        toggleAdminMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
