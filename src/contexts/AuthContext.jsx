import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      setUser({ ...JSON.parse(storedUser), token: storedToken });
    }
    setIsLoading(false);
  }, []);

  const login = async (userData, credentials) => {
    try {
      const response = await axios.post('https://api.escuelajs.co/api/v1/auth/login', {
        email: credentials.email,
        password: credentials.password,
      });
      const { access_token } = response.data;
      const updatedUser = { ...userData, token: access_token };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', access_token);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};