/**
 * proxy.js — simple Node.js proxy for the Coalition Technologies Patient Data API
 * Bypasses browser CORS restrictions by making the API call server-side.
 *
 * Usage:
 *   node proxy.js
 *
 * Then open http://localhost:3000 in your browser.
 *
 * Requirements: Node.js v18+ (uses built-in http/https modules, no npm install needed)
 */

const http  = require('http');
const https = require('https');
const fs    = require('fs');
const path  = require('path');

const PORT     = 3000;
const API_HOST = 'fedskillstest.coalitiontechnologies.workers.dev';
const API_AUTH = 'Basic ' + Buffer.from('coalition:skills-test').toString('base64');

const MIME = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.svg':  'image/svg+xml',
};

const server = http.createServer((req, res) => {
  // CORS headers for all responses
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  // ── Proxy API route ──
  if (req.url === '/api/patients') {
    const options = {
      hostname: API_HOST,
      path: '/',
      method: 'GET',
      headers: { 'Authorization': API_AUTH },
    };
    const apiReq = https.request(options, (apiRes) => {
      let data = '';
      apiRes.on('data', chunk => data += chunk);
      apiRes.on('end', () => {
        res.writeHead(apiRes.statusCode, { 'Content-Type': 'application/json' });
        res.end(data);
      });
    });
    apiReq.on('error', (e) => {
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: e.message }));
    });
    apiReq.end();
    return;
  }

  // ── Serve static files ──
  let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
  const ext  = path.extname(filePath);
  const mime = MIME[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': mime });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n  Healthcare Dashboard running at http://localhost:${PORT}\n`);
});
