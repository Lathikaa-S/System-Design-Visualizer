import jwt from 'jsonwebtoken';
import AppError from '../errors/AppError.js';

export function authenticate(jwtSecret) {
  return (request, _response, next) => {
    const [scheme, token] = (request.get('Authorization') || '').split(' ');
    if (scheme !== 'Bearer' || !token) return next(new AppError(401, 'Authentication is required.'));

    try {
      const payload = jwt.verify(token, jwtSecret);
      if (typeof payload.sub !== 'string') throw new Error('Missing subject');
      request.auth = { userId: payload.sub };
      return next();
    } catch {
      return next(new AppError(401, 'Authentication is invalid or expired.'));
    }
  };
}
