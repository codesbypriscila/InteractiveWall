import { useState, useEffect } from 'react';
import { loginUser, registerUser, getCurrentUser, logoutUser } from '../utils/auth';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const result = await loginUser(username, password);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const register = async (username, password, name = '', lastname = '') => {
    return await registerUser(username, password, name, lastname);
  };

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  return { user, login, register, logout, loading };
};
