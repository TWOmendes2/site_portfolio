import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const contentTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
]);

function setSecurityHeaders(response) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'no-referrer');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'",
  );
}

export function createLocalServer(root = projectRoot) {
  const safeRoot = path.resolve(root);
  return createServer(async (request, response) => {
    setSecurityHeaders(response);
    response.setHeader('Cache-Control', 'no-store');

    if (!['GET', 'HEAD'].includes(request.method ?? 'GET')) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end('Method not allowed');
      return;
    }

    if (request.url === '/__health') {
      response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ status: 'ok', service: 'fechamento-prototipo-local', externalServices: 0 }));
      return;
    }

    let decodedPath;
    try {
      decodedPath = decodeURIComponent((request.url ?? '/').split('?')[0]);
    } catch {
      response.writeHead(400).end('Invalid path');
      return;
    }
    if (decodedPath.includes('\0') || /(?:^|[\\/])\.\.(?:[\\/]|$)/.test(decodedPath)) {
      response.writeHead(403).end('Forbidden');
      return;
    }

    const relativePath = decodedPath.replaceAll('\\', '/').replace(/^\/+/, '') || 'index.html';
    const filePath = path.resolve(safeRoot, relativePath);
    if (filePath !== safeRoot && !filePath.startsWith(`${safeRoot}${path.sep}`)) {
      response.writeHead(403).end('Forbidden');
      return;
    }

    try {
      const details = await stat(filePath);
      if (!details.isFile()) {
        response.writeHead(404).end('Not found');
        return;
      }
      const body = await readFile(filePath);
      response.writeHead(200, {
        'Content-Type': contentTypes.get(path.extname(filePath).toLowerCase()) ?? 'application/octet-stream',
        'Content-Length': body.byteLength,
      });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch (error) {
      if (error?.code === 'ENOENT' || error?.code === 'EISDIR') {
        response.writeHead(404).end('Not found');
        return;
      }
      response.writeHead(500).end('Local server error');
    }
  });
}

function listen(server, port, host) {
  return new Promise((resolve, reject) => {
    const onError = (error) => {
      server.off('listening', onListening);
      reject(error);
    };
    const onListening = () => {
      server.off('error', onError);
      resolve();
    };
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, host);
  });
}

async function isExistingFechamento(port, host) {
  try {
    const response = await fetch(`http://${host}:${port}/__health`, { signal: AbortSignal.timeout(500) });
    const health = await response.json();
    return response.ok && health.service === 'fechamento-prototipo-local';
  } catch {
    return false;
  }
}

export async function startLocalServer({ port = 4173, host = '127.0.0.1', maxPortAttempts = 30 } = {}) {
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new RangeError('PORT precisa ser um número entre 1 e 65535.');
  if (!Number.isInteger(maxPortAttempts) || maxPortAttempts < 1) throw new RangeError('maxPortAttempts precisa ser um inteiro positivo.');

  let lastError;
  for (let offset = 0; offset < maxPortAttempts && port + offset <= 65535; offset++) {
    const candidatePort = port + offset;
    const server = createLocalServer();
    try {
      await listen(server, candidatePort, host);
      return { server, port: candidatePort, alreadyRunning: false };
    } catch (error) {
      if (error?.code !== 'EADDRINUSE') throw error;
      if (await isExistingFechamento(candidatePort, host)) {
        return { server: null, port: candidatePort, alreadyRunning: true };
      }
      lastError = error;
    }
  }

  throw new Error(`N\u00e3o h\u00e1 porta local livre entre ${port} e ${Math.min(65535, port + maxPortAttempts - 1)}.`, { cause: lastError });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number.parseInt(process.env.PORT ?? '4173', 10);
  startLocalServer({ port })
    .then(({ server, port: activePort, alreadyRunning }) => {
      const url = `http://127.0.0.1:${activePort}`;
      console.log(alreadyRunning ? `Fechamento j\u00e1 est\u00e1 aberto em ${url}` : `Fechamento local aberto em ${url}`);
      if (server) server.on('error', (error) => {
        console.error(`Erro no servidor local: ${error.message}`);
        process.exitCode = 1;
      });
      if (!alreadyRunning) console.log('Sem depend\u00eancias ou chamadas para servi\u00e7os externos.');
    })
    .catch((error) => {
      console.error(`N\u00e3o foi poss\u00edvel iniciar o servidor local: ${error.message}`);
      process.exitCode = 1;
    });
}
