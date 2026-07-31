import { createContext, useState, useEffect, useContext } from 'react';
import API from '../api/axiosInstance';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('wanderlust_token') || '');
  const [loading, setLoading] = useState(true);

  // Check user authentication status on initial app load
  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await API.get('/users/me');
          if (res.data.success) {
            setUser(res.data.user);
          }
        } catch (err) {
          console.error("Token verification failed:", err);
          logout();
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, [token]);

  // Login handler
  const login = (newToken, userData) => {
    localStorage.setItem('wanderlust_token', newToken);
    setToken(newToken);
    setUser(userData);
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('wanderlust_token');
    setToken('');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoggedIn: !!token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
