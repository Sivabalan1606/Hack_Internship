import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: 'student' | 'instructor') => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Placeholder API call - replace with actual backend
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock login - in real app, verify credentials with backend
    const mockUsers = [
      { id: '1', name: 'John Student', email: 'student@example.com', role: 'student' as const },
      { id: '2', name: 'Jane Instructor', email: 'instructor@example.com', role: 'instructor' as const },
      { id: '3', name: 'Admin User', email: 'admin@example.com', role: 'admin' as const },
    ];
    
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser && password === 'password') {
      const token = 'mock-jwt-token-' + foundUser.id;
      localStorage.setItem('user', JSON.stringify(foundUser));
      localStorage.setItem('token', token);
      setUser(foundUser);
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const register = async (name: string, email: string, _password: string, role: 'student' | 'instructor') => {
    // Placeholder API call - replace with actual backend
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock registration
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
    };
    
    const token = 'mock-jwt-token-' + newUser.id;
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('token', token);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

