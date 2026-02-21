import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { mongoAPI } from '../lib/mongodb';

interface User {
  id: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any | null }>;
  signUp: (email: string, password: string) => Promise<{ error: any | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (token) {
          try {
            const { data } = await mongoAPI.auth.getUser();
            if (data && data.user) {
              setUser(data.user);
            }
          } catch (error: any) {
            console.log('Token invalid, clearing');
            localStorage.removeItem('authToken');
            setUser(null);
          }
        }
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { data } = await mongoAPI.auth.signin(email, password);
      if (data && data.token) {
        localStorage.setItem('authToken', data.token);
        setUser(data.user);
      }
      return { error: null };
    } catch (error: any) {
      console.error('Sign in error:', error);
      return { error: error.response?.data?.error || error.message || 'Login failed' };
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      const { data } = await mongoAPI.auth.signup(email, password);
      if (data && data.token) {
        localStorage.setItem('authToken', data.token);
        setUser(data.user);
      }
      return { error: null };
    } catch (error: any) {
      console.error('Sign up error:', error);
      return { error: error.response?.data?.error || error.message || 'Signup failed' };
    }
  };

  const signOut = async () => {
    try {
      localStorage.removeItem('authToken');
      setUser(null);
      await mongoAPI.auth.logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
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
