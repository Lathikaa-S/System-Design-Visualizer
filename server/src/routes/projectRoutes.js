import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import * as defaultProjectService from '../services/projectService.js';
import { validateProject } from '../validators/projectValidator.js';
import { validateArchitecture } from '../services/architectureValidator.js';
import { analyzeArchitecture as defaultAnalyzeArchitecture } from '../services/aiService.js';

export function createProjectRoutes(jwtSecret, { projectService = defaultProjectService, analyzeArchitecture = defaultAnalyzeArchitecture } = {}) {
  const router = Router();
  router.use(authenticate(jwtSecret));
  router.post('/', async (request, response, next) => {
    try {
      const input = validateProject({ ...request.body, components: request.body.components || [], connections: request.body.connections || [] });
      response.status(201).json({ project: await projectService.createProject(request.auth.userId, input) });
    } catch (error) { next(error); }
  });
  router.get('/', async (request, response, next) => {
    try { response.json({ projects: await projectService.listProjects(request.auth.userId) }); } catch (error) { next(error); }
  });
  router.get('/stats', async (request, response, next) => {
    try { response.json({ stats: await projectService.architectureStats(request.auth.userId) }); } catch (error) { next(error); }
  });
  router.post('/:id/validate', async (request, response, next) => {
    try {
      const project = await projectService.getProject(request.auth.userId, request.params.id);
      const validationResults = validateArchitecture(project);
      await projectService.saveValidation(request.auth.userId, request.params.id, validationResults);
      response.json({ projectId: project._id, ...validationResults });
    } catch (error) { next(error); }
  });
  router.post('/:id/analyze', async (request, response, next) => {
    try {
      const project = await projectService.getProject(request.auth.userId, request.params.id);
      const validationResults = project.validationResults || validateArchitecture(project);
      const { analysis, usage } = await analyzeArchitecture(project, validationResults);
      await projectService.saveAnalysis(request.auth.userId, request.params.id, analysis);
      response.json({ projectId: project._id, aiAnalysis: analysis, usage });
    } catch (error) { next(error); }
  });
  router.get('/:id', async (request, response, next) => {
    try { response.json({ project: await projectService.getProject(request.auth.userId, request.params.id) }); } catch (error) { next(error); }
  });
  router.put('/:id', async (request, response, next) => {
    try { response.json({ project: await projectService.updateProject(request.auth.userId, request.params.id, validateProject(request.body)) }); } catch (error) { next(error); }
  });
  router.delete('/:id', async (request, response, next) => {
    try { await projectService.deleteProject(request.auth.userId, request.params.id); response.status(204).end(); } catch (error) { next(error); }
  });
  return router;
}
