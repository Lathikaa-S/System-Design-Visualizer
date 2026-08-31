import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import AppError from '../errors/AppError.js';

const SALT_ROUNDS = 12;
const publicUserFields = 'id, name, email, created_at';

export function createAuthService(pool, jwtSecret) {
  function createToken(userId) {
    return jwt.sign({ sub: userId }, jwtSecret, { expiresIn: '1h' });
  }

  return {
    async register({ name, email, password }) {
      const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
      if (existing.rowCount > 0) throw new AppError(409, 'An account with this email already exists.');

      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
      try {
        const result = await pool.query(
          `INSERT INTO users (id, name, email, password_hash)
           VALUES ($1, $2, $3, $4)
           RETURNING ${publicUserFields}`,
          [randomUUID(), name, email, passwordHash],
        );
        return { user: result.rows[0], token: createToken(result.rows[0].id) };
      } catch (error) {
        if (error.code === '23505') throw new AppError(409, 'An account with this email already exists.');
        throw error;
      }
    },

    async login({ email, password }) {
      const result = await pool.query(
        `SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1`,
        [email],
      );
      const user = result.rows[0];
      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        throw new AppError(401, 'Invalid email or password.');
      }

      const publicUser = { ...user };
      delete publicUser.password_hash;
      return { user: publicUser, token: createToken(user.id) };
    },

    async getUser(userId) {
      const result = await pool.query(`SELECT ${publicUserFields} FROM users WHERE id = $1`, [userId]);
      if (result.rowCount === 0) throw new AppError(401, 'Authentication is no longer valid.');
      return result.rows[0];
    },
  };
}
