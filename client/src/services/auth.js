import { request } from './api.js';

export const register = (payload) => request('/api/auth/register', { method: 'POST', body: payload });
export const login = (payload) => request('/api/auth/login', { method: 'POST', body: payload });
export const getMe = (token) => request('/api/auth/me', { token });
export const getTeams = (token) => request('/api/teams', { token });
