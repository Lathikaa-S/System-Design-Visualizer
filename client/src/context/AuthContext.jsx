import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as authApi from '../services/auth.js';

const AuthContext = createContext(null);
const TOKEN_KEY = 'system-design-visualizer-token';

export function AuthProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', user: null, token: localStorage.getItem(TOKEN_KEY) });

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setState({ status: 'unauthenticated', user: null, token: null });
      return;
    }

    authApi.getMe(token)
      .then(({ user }) => setState({ status: 'authenticated', user, token }))
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setState({ status: 'unauthenticated', user: null, token: null });
      });
  }, []);

  const value = useMemo(() => ({
    ...state,
    async authenticate(action, payload) {
      const result = await action(payload);
      localStorage.setItem(TOKEN_KEY, result.token);
      setState({ status: 'authenticated', user: result.user, token: result.token });
    },
    logout() {
      localStorage.removeItem(TOKEN_KEY);
      setState({ status: 'unauthenticated', user: null, token: null });
    },
  }), [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
