import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { createTeamController } from '../controllers/teamController.js';

export function createTeamRoutes(teamService, jwtSecret) {
  const router = Router();
  router.get('/', authenticate(jwtSecret), createTeamController(teamService).list);
  return router;
}
