import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { createAuthController } from '../controllers/authController.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

export function createAuthRoutes(authService, jwtSecret) {
  const router = Router();
  const controller = createAuthController(authService);
  const authRateLimit = createRateLimiter({ windowMs: 15 * 60_000, maximum: 20 });
  router.post('/register', authRateLimit, controller.register);
  router.post('/login', authRateLimit, controller.login);
  router.get('/me', authenticate(jwtSecret), controller.me);
  return router;
}
