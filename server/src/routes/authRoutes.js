import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { createAuthController } from '../controllers/authController.js';

export function createAuthRoutes(authService, jwtSecret) {
  const router = Router();
  const controller = createAuthController(authService);
  router.post('/register', controller.register);
  router.post('/login', controller.login);
  router.get('/me', authenticate(jwtSecret), controller.me);
  return router;
}
