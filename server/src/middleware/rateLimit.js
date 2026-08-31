import AppError from '../errors/AppError.js';

export function createRateLimiter({ windowMs = 60_000, maximum = 20, now = Date.now } = {}) {
  const clients = new Map();
  return (request, _response, next) => {
    const key = request.ip || 'unknown';
    const currentTime = now();
    const entry = clients.get(key);
    if (!entry || currentTime >= entry.resetAt) {
      clients.set(key, { count: 1, resetAt: currentTime + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > maximum) return next(new AppError(429, 'Too many requests. Please try again later.'));
    return next();
  };
}
