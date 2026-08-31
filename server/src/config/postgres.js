import pg from 'pg';

const { Pool } = pg;

export function createPostgresPool(connectionString) {
  return new Pool({ connectionString });
}

export async function verifyPostgresConnection(pool) {
  try {
    await pool.query('SELECT 1');
    console.info('PostgreSQL connected.');
  } catch (error) {
    throw new Error(`PostgreSQL connection failed: ${error.message}`, { cause: error });
  }
}
