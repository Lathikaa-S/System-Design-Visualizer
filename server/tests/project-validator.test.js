import assert from 'node:assert/strict';
import test from 'node:test';
import { validateProject } from '../src/validators/projectValidator.js';

const valid = { name: 'Checkout', description: 'A graph', components: [{ id: 'web', type: 'Web App', name: 'Web', position: { x: 1, y: 2 } }, { id: 'api', type: 'API Server', name: 'API', position: { x: 3, y: 4 } }], connections: [{ id: 'web-api', source: 'web', target: 'api', protocol: 'HTTPS' }] };

test('project validator returns a normalized graph', () => {
  const result = validateProject(valid);
  assert.equal(result.name, 'Checkout');
  assert.deepEqual(result.components[0].configuration, {});
});

test('project validator rejects duplicate nodes and dangling edges', () => {
  assert.throws(() => validateProject({ ...valid, components: [valid.components[0], valid.components[0]] }), /duplicate component/i);
  assert.throws(() => validateProject({ ...valid, connections: [{ id: 'bad', source: 'web', target: 'missing' }] }), /missing endpoint/i);
});

test('project validator bounds architecture size', () => {
  assert.throws(() => validateProject({ ...valid, components: Array(201).fill(valid.components[0]) }), (error) => error.statusCode === 413);
});
