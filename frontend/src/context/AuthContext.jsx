import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser } from '../api/axios';

const AuthContext = createContext(null);

// ── Demo accounts (used when backend is offline) ──────────────────────────────
const DEMO_USERS = {
  'user@demo.com':  { password: 'demo1234',  user: { _id: 'demo1', name: 'Demo User',  email: 'user@demo.com',  role: 'user'  } },
  'admin@demo.com': { password: 'admin1234', user: { _id: 'demo2', name: 'Admin User', email: 'admin@demo.com', role: 'admin' } },
};

// Also allow any email/password for registered users (stored in localStorage)
const REGISTERED_KEY = 'driveease_registered_users';

const getRegistered = () => {
  try { return JSON.parse(localStorage.getItem(REGISTERED_KEY) || '{}'); } catch { return {}; }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser]   = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser  = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const _persist = (userData, tokenStr) => {
    const normalizedUser = {
      ...userData,
      role: userData?.role || (userData?.isAdmin ? 'admin' : 'user'),
    };
    setUser(normalizedUser);
    setToken(tokenStr);
    localStorage.setItem('user',  JSON.stringify(normalizedUser));
    localStorage.setItem('token', tokenStr);
  };

  const login = async (credentials) => {
    // 1️⃣ Try real API first
    try {
      const { data } = await loginUser(credentials);
      _persist(data.user, data.token);
      return data;
    } catch (apiErr) {
      // 2️⃣ Fall back to demo accounts
      const demo = DEMO_USERS[credentials.email?.toLowerCase()];
      if (demo && demo.password === credentials.password) {
        const fakeToken = 'demo-token-' + Date.now();
        _persist(demo.user, fakeToken);
        return { user: demo.user, token: fakeToken };
      }
      // 3️⃣ Fall back to locally registered users
      const registered = getRegistered();
      const reg = registered[credentials.email?.toLowerCase()];
      if (reg && reg.password === credentials.password) {
        const fakeToken = 'local-token-' + Date.now();
        _persist(reg.user, fakeToken);
        return { user: reg.user, token: fakeToken };
      }
      // Re-throw original API error message or a clear offline message
      const msg = apiErr.response?.data?.message || 'Invalid email or password';
      throw new Error(msg);
    }
  };

  const register = async (credentials) => {
    // 1️⃣ Try real API first
    try {
      const { data } = await registerUser(credentials);
      _persist(data.user, data.token);
      return data;
    } catch {
      // 2️⃣ Save locally and auto-login
      const newUser = {
        _id:   'local-' + Date.now(),
        name:  credentials.name,
        email: credentials.email,
        role:  'user',
      };
      const registered = getRegistered();
      registered[credentials.email.toLowerCase()] = { password: credentials.password, user: newUser };
      localStorage.setItem(REGISTERED_KEY, JSON.stringify(registered));
      const fakeToken = 'local-token-' + Date.now();
      _persist(newUser, fakeToken);
      return { user: newUser, token: fakeToken };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const isAdmin = user?.role === 'admin' || user?.isAdmin === true;

  return (
    <AuthContext.Provider value={{ user, token, loading, isAdmin, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
