// GET /health handler: returns {"status":"ok"} with HTTP 200.
export function healthHandler(_request, response) {
  response.writeHead(200, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify({ status: 'ok' }));
}
