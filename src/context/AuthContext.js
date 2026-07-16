import React, { createContext, useState, useCallback } from 'react';

export const AuthContext = createContext(null);

const AUTH_KEY = 'wedding_auth';
const VALID_USERNAME = 'rahul';
const VALID_PASSWORD = 'anjali123';

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [loginError, setLoginError] = useState('');

  const login = useCallback((username, password) => {
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      localStorage.setItem(AUTH_KEY, 'true');
      setIsAuthenticated(true);
      setLoginError('');
      return true;
    } else {
      setLoginError('Invalid credentials. Try username: rahul, password: anjali123');
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, loginError, setLoginError }}>
      {children}
    </AuthContext.Provider>
  );
};
