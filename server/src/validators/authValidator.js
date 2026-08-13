import AppError from '../errors/AppError.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requiredString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function validateRegistration(body) {
  const name = requiredString(body?.name);
  const email = requiredString(body?.email).toLowerCase();
  const password = typeof body?.password === 'string' ? body.password : '';

  if (name.length < 2 || name.length > 100 || !emailPattern.test(email) || password.length < 8 || password.length > 128) {
    throw new AppError(400, 'Provide a name, a valid email, and a password of at least 8 characters.');
  }

  return { name, email, password };
}

export function validateLogin(body) {
  const email = requiredString(body?.email).toLowerCase();
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!emailPattern.test(email) || password.length === 0) {
    throw new AppError(400, 'Provide a valid email and password.');
  }

  return { email, password };
}
