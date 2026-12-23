import { createContext, useContext, useState } from 'react';
import { api, clearSession, getStoredUser, saveSession } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser());

  const login = async (email, password) => {
    const data = await api('/auth/login', { method: 'POST', body: { email, password } });
    saveSession(data.token, data.user);
    setUser(data.user);
  };

  const register = async (name, email, password, profileImage) => {
    const data = await api('/auth/register', { method: 'POST', body: { name, email, password, profileImage } });
    saveSession(data.token, data.user);
    setUser(data.user);
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
