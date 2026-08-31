import assert from 'node:assert/strict';
import test from 'node:test';
import { createArchitectureValidator, directDatabaseAccessRule, selfConnectionRule } from '../src/services/architectureValidator.js';

test('validator factory closure retains its configured rules', () => {
  const validate = createArchitectureValidator([directDatabaseAccessRule, selfConnectionRule]);
  const result = validate({ components: [{ id: 'web', type: 'Web App', name: 'Web' }, { id: 'db', type: 'Database', name: 'DB' }], connections: [{ id: 'bad', source: 'web', target: 'db' }, { id: 'self', source: 'db', target: 'db' }] });
  assert.equal(result.summary.errors, 2);
  assert.deepEqual(result.issues.map((issue) => issue.title), ['Direct database access', 'Self connection']);
});
