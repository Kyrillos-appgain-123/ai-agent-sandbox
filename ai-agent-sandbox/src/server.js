import { createServer } from 'node:http';
import { add } from './math.js';

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(data));
}

const server = createServer((request, response) => {
  const { pathname, searchParams } = new URL(request.url, 'http://localhost');

  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return sendJson(response, 405, { error: 'Use GET for this API.' });
  }

  if (pathname === '/health') {
    return sendJson(response, 200, { status: 'ok' });
  }

  if (pathname !== '/calculate') {
    return sendJson(response, 404, { error: 'Route not found.' });
  }

  const firstInput = searchParams.get('a')?.trim();
  const secondInput = searchParams.get('b')?.trim();
  const a = Number(firstInput);
  const b = Number(secondInput);

  if (!firstInput || !secondInput || !Number.isFinite(a) || !Number.isFinite(b)) {
    return sendJson(response, 400, { error: 'Provide finite numbers for a and b.' });
  }

  const result = add(a, b);
  if (!Number.isFinite(result)) {
    return sendJson(response, 400, { error: 'The result is outside the supported range.' });
  }

  return sendJson(response, 200, { result });
});

server.listen(process.env.PORT ?? 3000, '127.0.0.1', () => {
  console.log(`Sandbox API listening at http://127.0.0.1:${server.address().port}`);
});
