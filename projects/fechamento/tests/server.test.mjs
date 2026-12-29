import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer as createHttpServer } from 'node:http';
import { createLocalServer, startLocalServer } from '../server.mjs';

test('local server serves the app with a same-origin-only network policy', async (context) => {
  const server = createLocalServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const response = await fetch(baseUrl);
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /Fechamento/);
  assert.match(response.headers.get('content-security-policy'), /connect-src 'self'/);
  assert.match(response.headers.get('content-security-policy'), /default-src 'self'/);
});

test('local server exposes health and returns a clear 404 for missing files', async (context) => {
  const server = createLocalServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const health = await fetch(`${baseUrl}/__health`).then((response) => response.json());
  const missing = await fetch(`${baseUrl}/not-a-real-page`).then((response) => response.status);
  assert.equal(health.service, 'fechamento-prototipo-local');
  assert.equal(health.externalServices, 0);
  assert.equal(missing, 404);
});

test('visual guide serves the supplied palette and local assets', async (context) => {
  const server = createLocalServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const page = await fetch(`${baseUrl}/direcao-visual.html`);
  const html = await page.text();
  assert.equal(page.status, 200);
  assert.match(html, /Midnight Purple/);
  assert.match(html, /Purple Heart/);
  assert.match(html, /Lavender Indigo/);
  assert.match(html, /Seashell/);
  for (const hex of ['#0F032D', '#4E2BCC', '#905BF4', '#EFEFEF']) assert.match(html, new RegExp(hex));
  assert.match(html, /Abrir protótipo redesenhado/);
  for (const asset of ['/src/direcao-visual.css', '/src/direcao-visual.js']) {
    const response = await fetch(`${baseUrl}${asset}`);
    assert.equal(response.status, 200, `${asset} should be served locally`);
    assert.doesNotMatch(await response.text(), /https?:\/\//, `${asset} must not point to an external resource`);
  }
});

test('main interface uses the approved purple palette and student learning layout', async (context) => {
  const server = createLocalServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const html = await fetch(baseUrl).then((response) => response.text());
  const css = await fetch(`${baseUrl}/src/styles.css`).then((response) => response.text());
  assert.match(html, /content="#0F032D"/);
  for (const hex of ['#0F032D', '#4E2BCC', '#905BF4', '#EFEFEF']) assert.ok(css.includes(hex), `${hex} should be present in the app theme`);
  assert.match(css, /\.student-home-layout/);
  assert.match(css, /\.learning-focus/);
  assert.match(css, /\.home-topic-list/);
});

test('startup recognizes when Fechamento is already running on the requested port', async (context) => {
  const existing = createLocalServer();
  await new Promise((resolve) => existing.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => existing.close((error) => error ? reject(error) : resolve())));

  const result = await startLocalServer({ port: existing.address().port });
  assert.equal(result.alreadyRunning, true);
  assert.equal(result.port, existing.address().port);
  assert.equal(result.server, null);
});

test('startup chooses another loopback port when a different app occupies the requested one', async (context) => {
  const occupied = createHttpServer((_request, response) => response.end('different local app'));
  await new Promise((resolve) => occupied.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => occupied.close((error) => error ? reject(error) : resolve())));

  const requestedPort = occupied.address().port;
  const result = await startLocalServer({ port: requestedPort });
  context.after(() => new Promise((resolve, reject) => result.server.close((error) => error ? reject(error) : resolve())));
  const health = await fetch(`http://127.0.0.1:${result.port}/__health`).then((response) => response.json());
  assert.equal(result.alreadyRunning, false);
  assert.ok(result.port > requestedPort);
  assert.equal(health.service, 'fechamento-prototipo-local');
});

test('all runtime assets are local and contain no remote resource URLs', async (context) => {
  const server = createLocalServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  for (const asset of ['/src/app.js', '/src/views.js', '/src/application.js', '/src/data.js', '/src/store.js', '/src/styles.css', '/src/direcao-visual.css', '/src/direcao-visual.js']) {
    const response = await fetch(`${baseUrl}${asset}`);
    const body = await response.text();
    assert.equal(response.status, 200, `${asset} should be served locally`);
    assert.doesNotMatch(body, /https?:\/\//, `${asset} must not point to an external resource`);
  }
});
