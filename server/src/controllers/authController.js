import { validateLogin, validateRegistration } from '../validators/authValidator.js';

export function createAuthController(authService) {
  return {
    async register(request, response, next) {
      try {
        const result = await authService.register(validateRegistration(request.body));
        response.status(201).json(result);
      } catch (error) { next(error); }
    },

    async login(request, response, next) {
      try {
        const result = await authService.login(validateLogin(request.body));
        response.status(200).json(result);
      } catch (error) { next(error); }
    },

    async me(request, response, next) {
      try {
        response.status(200).json({ user: await authService.getUser(request.auth.userId) });
      } catch (error) { next(error); }
    },
  };
}
