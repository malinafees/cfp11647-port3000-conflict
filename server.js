'use strict';
/**
 * Intentionally ignores process.env.PORT.
 * Always binds 0.0.0.0:3000 to provoke EADDRINUSE when another app
 * on the same Velocity server already owns port 3000.
 *
 * Under CSR, Velocity runs `npm run build` — this file is the build
 * script too, so the conflict is exercised during deploy build.
 */
const http = require('http');
const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`cfp11647-port3000-conflict listening on ${PORT}\n`);
});

server.on('error', (err) => {
  console.error('LISTEN_ERROR', err.code, err.message);
  process.exit(1);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`cfp11647-port3000-conflict bound ${PORT} (ignored env PORT=${process.env.PORT || ''})`);
});
