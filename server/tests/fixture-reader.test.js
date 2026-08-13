import assert from 'node:assert/strict';
import test from 'node:test';
import { readArchitectureFixture, readArchitectureFixtureCallback } from '../src/services/readArchitectureFixture.js';

const fixture = new URL('./fixtures/sample-architecture.json', import.meta.url);
test('callback reader returns an architecture fixture', async () => {
  await new Promise((resolve, reject) => readArchitectureFixtureCallback(fixture, (error, value) => error ? reject(error) : (assert.equal(value.components[0].id, 'web'), resolve())));
});
test('callback reader reports missing files', async () => {
  await new Promise((resolve) => readArchitectureFixtureCallback(new URL('./fixtures/missing.json', import.meta.url), (error) => { assert.ok(error); resolve(); }));
});
test('Promise fixture reader composes with async/await', async () => {
  const value = await readArchitectureFixture(fixture); assert.equal(value.components[0].name, 'Web');
  await assert.rejects(readArchitectureFixture(new URL('./fixtures/missing.json', import.meta.url)));
});
