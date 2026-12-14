import { createContext, useContext, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  // sessionStorage survives refresh and clears with the tab (still readable by XSS)
  const [token, setToken] = useState(() => sessionStorage.getItem('token'));
  const login = async (email, password) => {
    const { data } = await api.post('/login', { email, password });
    sessionStorage.setItem('token', data.token);
    setToken(data.token);
  };
  const logout = () => { sessionStorage.removeItem('token'); setToken(null); };
  return <AuthContext.Provider value={{ token, login, logout }}>{children}</AuthContext.Provider>;
}
