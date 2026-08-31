import assert from 'node:assert/strict';
import test from 'node:test';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { createApp } from '../src/app.js';

const jwtSecret = 'integration-test-secret';
const token = jwt.sign({ sub: 'user-1' }, jwtSecret);
const project = { _id: 'project-1', ownerId: 'user-1', name: 'Demo', description: '', components: [], connections: [] };
const projectService = {
  createProject: async (ownerId, input) => ({ ...project, ...input, ownerId }),
  listProjects: async () => [project],
  architectureStats: async () => ({ projects: 1, components: 0, connections: 0, averageComponents: 0 }),
  getProject: async () => project,
  updateProject: async (_ownerId, _id, input) => ({ ...project, ...input }),
  deleteProject: async () => undefined,
  saveValidation: async () => project,
  saveAnalysis: async () => project,
};
const pool = { query: async () => ({ rows: [], rowCount: 0 }) };
const app = createApp({ clientOrigin: 'http://localhost:5173', pool, jwtSecret, projectDependencies: { projectService, analyzeArchitecture: async () => ({ analysis: { summary: 'Reviewed', strengths: [], criticalIssues: [], recommendations: [], scalability: [], reliability: [], security: [], tradeOffs: [] }, usage: { totalTokens: 12 } }) } });

test('project API requires a valid bearer token', async () => {
  const response = await request(app).get('/api/projects');
  assert.equal(response.status, 401);
});

test('project API creates, lists, validates, analyzes, and deletes', async () => {
  const auth = { Authorization: `Bearer ${token}` };
  assert.equal((await request(app).post('/api/projects').set(auth).send({ name: 'Demo' })).status, 201);
  assert.equal((await request(app).get('/api/projects').set(auth)).body.projects.length, 1);
  assert.equal((await request(app).post('/api/projects/project-1/validate').set(auth)).status, 200);
  assert.equal((await request(app).post('/api/projects/project-1/analyze').set(auth)).body.usage.totalTokens, 12);
  assert.equal((await request(app).delete('/api/projects/project-1').set(auth)).status, 204);
});

test('project API rejects malformed graph bodies', async () => {
  const response = await request(app).post('/api/projects').set('Authorization', `Bearer ${token}`).send({ name: 'Demo', components: [{ id: 'x' }] });
  assert.equal(response.status, 400);
});
