import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

/**
 * AuthProvider manages user authentication state.
 * Ready for JWT integration with Spring Boot backend.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // On mount, check localStorage for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('shopora_user');
    const savedToken = localStorage.getItem('shopora_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password, rememberMe) => {
    // ──────────────────────────────────────────────
    // Backend integration:
    //   const res = await axios.post('/api/auth/login', { email, password });
    //   const { token, user } = res.data;
    // ──────────────────────────────────────────────

    // Simulated login
    await new Promise((r) => setTimeout(r, 1000));

    const mockUser = {
      id: 1,
      name: 'Priya Sharma',
      email: email || 'priya@shopora.com',
      phone: '+91 98765 43210',
      avatar: null,
      address: {
        line1: '42, MG Road',
        line2: 'Koramangala, 5th Block',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560095',
      },
    };
    const mockToken = 'mock-jwt-token-' + Date.now();

    setUser(mockUser);
    setToken(mockToken);

    if (rememberMe) {
      localStorage.setItem('shopora_user', JSON.stringify(mockUser));
      localStorage.setItem('shopora_token', mockToken);
    } else {
      sessionStorage.setItem('shopora_user', JSON.stringify(mockUser));
      sessionStorage.setItem('shopora_token', mockToken);
    }

    return mockUser;
  };

  const register = async (userData) => {
    // Simulated registration
    await new Promise((r) => setTimeout(r, 1000));
    const mockUser = { id: 1, ...userData, avatar: null };
    const mockToken = 'mock-jwt-token-' + Date.now();
    setUser(mockUser);
    setToken(mockToken);
    localStorage.setItem('shopora_user', JSON.stringify(mockUser));
    localStorage.setItem('shopora_token', mockToken);
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('shopora_user');
    localStorage.removeItem('shopora_token');
    sessionStorage.removeItem('shopora_user');
    sessionStorage.removeItem('shopora_token');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('shopora_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, isAuthenticated: !!user, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
