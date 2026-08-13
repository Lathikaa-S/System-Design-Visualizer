import { readFile } from 'node:fs';

export function readArchitectureFixtureCallback(path, callback) {
  readFile(path, 'utf8', (error, text) => {
    if (error) return callback(error);
    try { return callback(null, JSON.parse(text)); }
    catch (parseError) { return callback(parseError); }
  });
}

export function readArchitectureFixture(path) {
  return new Promise((resolve, reject) => {
    readArchitectureFixtureCallback(path, (error, fixture) => error ? reject(error) : resolve(fixture));
  });
}
