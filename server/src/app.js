import cors from 'cors';
import express from 'express';
import healthRoutes from './routes/healthRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { createAuthService } from './services/authService.js';
import { createTeamService } from './services/teamService.js';
import { createAuthRoutes } from './routes/authRoutes.js';
import { createTeamRoutes } from './routes/teamRoutes.js';
import { createProjectRoutes } from './routes/projectRoutes.js';

export function createApp({ clientOrigin, pool, jwtSecret, projectDependencies }) {
  const app = express();
  const allowedOrigins = [clientOrigin, 'http://127.0.0.1:5173'];

  app.use(cors({ origin: allowedOrigins }));
  app.use(express.json());
  app.use('/api', healthRoutes);
  app.use('/api/auth', createAuthRoutes(createAuthService(pool, jwtSecret), jwtSecret));
  app.use('/api/teams', createTeamRoutes(createTeamService(pool), jwtSecret));
  app.use('/api/projects', createProjectRoutes(jwtSecret, projectDependencies));
  app.use(errorHandler);

  return app;
}
