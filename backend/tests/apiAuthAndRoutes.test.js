import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createApp } from '../src/app.js';
import { requireRole, signToken } from '../src/middleware/auth.js';

const app = createApp();

function invokeApp(method, url, { headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = url;
    req.originalUrl = url;
    req.headers = { host: 'localhost', ...headers };
    req.socket = { remoteAddress: '127.0.0.1' };
    req.connection = req.socket;

    const rawHeaders = {};
    let statusCode = 200;
    const chunks = [];

    const res = new EventEmitter();
    res.statusCode = 200;
    res.locals = {};
    res.setHeader = (k, v) => { rawHeaders[k.toLowerCase()] = v; };
    res.getHeader = (k) => rawHeaders[k.toLowerCase()];
    res.removeHeader = (k) => { delete rawHeaders[k.toLowerCase()]; };
    res.writeHead = (code, hdrs = {}) => {
      statusCode = code;
      res.statusCode = code;
      Object.entries(hdrs).forEach(([k, v]) => { rawHeaders[k.toLowerCase()] = v; });
      return res;
    };
    res.write = (chunk) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      return true;
    };
    res.end = (chunk) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      const text = Buffer.concat(chunks).toString('utf8');
      let json = null;
      try {
        json = JSON.parse(text);
      } catch {
        // non-json body
      }
      resolve({ status: res.statusCode || statusCode, headers: rawHeaders, text, json });
    };

    app.handle(req, res, (err) => {
      if (err) reject(err);
    });

    process.nextTick(() => {
      if (body !== undefined) {
        req.push(Buffer.from(JSON.stringify(body)));
      }
      req.emit('end');
    });
  });
}

test('GET /api/health returns service status 200', async () => {
  const res = await invokeApp('GET', '/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.json.success, true);
  assert.equal(res.json.service, 'Nifuji Cos Rental API');
});

test('GET /api/payments/instructions returns manual transfer methods', async () => {
  const res = await invokeApp('GET', '/api/payments/instructions');
  assert.equal(res.status, 200);
  assert.equal(res.json.success, true);
  assert.ok(Array.isArray(res.json.methods) && res.json.methods.length >= 3);
});

test('Protected endpoints reject unauthenticated requests with 401', async () => {
  const endpoints = [
    ['GET', '/api/auth/me'],
    ['GET', '/api/profile'],
    ['GET', '/api/bookings/my'],
    ['POST', '/api/bookings'],
    ['GET', '/api/admin/dashboard'],
    ['POST', '/api/categories']
  ];
  for (const [method, path] of endpoints) {
    const res = await invokeApp(method, path);
    assert.equal(res.status, 401, `${method} ${path} should return 401`);
  }
});

test('Unknown API endpoint returns consistent 404 JSON', async () => {
  const res = await invokeApp('GET', '/api/does-not-exist');
  assert.equal(res.status, 404);
  assert.equal(res.json.success, false);
});

test('requireRole middleware blocks customer from admin routes with 403 and signs JWT cleanly', () => {
  const token = signToken({ id: 99, role: 'customer', email: 'c@example.com' });
  assert.ok(typeof token === 'string' && token.split('.').length === 3);

  const middleware = requireRole('admin');
  let capturedErr = null;
  middleware({ user: { id: 99, role: 'customer' } }, {}, (err) => {
    capturedErr = err;
  });
  assert.equal(capturedErr.statusCode, 403);

  let allowedErr = 'not-called';
  middleware({ user: { id: 1, role: 'admin' } }, {}, (err) => {
    allowedErr = err;
  });
  assert.equal(allowedErr, undefined);
});
