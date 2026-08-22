import { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    checkAuth();
    return () => { mountedRef.current = false; };
  }, []);

  const checkAuth = async () => {
    try {
      const { data } = await authAPI.getProfile();
      if (mountedRef.current) setUser(data);
    } catch {
      if (mountedRef.current) setUser(null);
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  const login = async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    setUser(data);
    toast.success('Login successful!');
    return data;
  };

  const register = async (userData) => {
    const { data } = await authAPI.register(userData);
    setUser(data);
    toast.success('Registration successful!');
    return data;
  };

  const logout = async () => {
    await authAPI.logout();
    setUser(null);
    toast.success('Logged out successfully');
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
