import { request } from './api.js';
export const listProjects = (token) => request('/api/projects', { token });
export const getProjectStats = (token) => request('/api/projects/stats', { token });
export const createProject = (token, body) => request('/api/projects', { method: 'POST', token, body });
export const getProject = (token, id) => request(`/api/projects/${id}`, { token });
export const updateProject = (token, id, body) => request(`/api/projects/${id}`, { method: 'PUT', token, body });
export const deleteProject = (token, id) => request(`/api/projects/${id}`, { method: 'DELETE', token });
export const validateProject = (token, id) => request(`/api/projects/${id}/validate`, { method: 'POST', token });
export const analyzeProject = (token, id) => request(`/api/projects/${id}/analyze`, { method: 'POST', token });
