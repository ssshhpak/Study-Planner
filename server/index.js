import { createServer } from 'node:http';
import { db, publicUser } from './database.js';
import { createId, createPasswordRecord, createSessionToken, hashSessionToken, verifyPassword } from './security.js';

const PORT = Number(process.env.PORT || 5000);
const SESSION_DAYS = 14;
const MAX_BODY_BYTES = 16 * 1024;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9 ()-]{7,20}$/;
const problem = (code, status) => Object.assign(new Error(code), { code, status });

function send(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Cache-Control': 'no-store',
  });
  response.end(JSON.stringify(payload));
}

async function readBody(request) {
  let raw = '';
  for await (const chunk of request) {
    raw += chunk.toString('utf8');
    if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) throw problem('request_too_large', 413);
  }
  try { return raw ? JSON.parse(raw) : {}; }
  catch { throw problem('bad_json', 400); }
}

function getUserFromRequest(request) {
  const authorization = request.headers.authorization || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  if (!token) return null;
  const row = db.prepare(`SELECT users.* FROM users JOIN sessions ON sessions.user_id = users.id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?`).get(hashSessionToken(token), new Date().toISOString());
  return row || null;
}

function createSession(userId) {
  const token = createSessionToken();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .run(hashSessionToken(token), userId, expiresAt, now.toISOString());
  return { token, expiresAt };
}

function validateEmail(email) {
  const value = String(email || '').trim().toLowerCase();
  if (!emailPattern.test(value) || value.length > 254) throw problem('invalid_email', 400);
  return value;
}

function validatePhone(phone) {
  const value = String(phone || '').trim();
  if (!value) return null;
  if (!phonePattern.test(value) || value.replace(/\D/g, '').length < 7) throw problem('invalid_phone', 400);
  return value;
}

function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    throw problem('weak_password', 400);
  }
}

function credentialsMatch(user, password) {
  return typeof password === 'string' && verifyPassword(password, user.password_salt, user.password_hash);
}

const server = createServer(async (request, response) => {
  if (request.method === 'OPTIONS') return send(response, 204, {});
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  try {
    if (request.method === 'GET' && url.pathname === '/api/health') return send(response, 200, { ok: true, database: 'sqlite-test' });

    if (request.method === 'POST' && url.pathname === '/api/auth/register') {
      const body = await readBody(request);
      const email = validateEmail(body.email);
      const phone = validatePhone(body.phone);
      validatePassword(body.password);
      const { salt, hash } = createPasswordRecord(body.password);
      const now = new Date().toISOString();
      const id = createId();
      db.prepare('INSERT INTO users (id,email,phone,password_salt,password_hash,created_at) VALUES (?,?,?,?,?,?)')
        .run(id, email, phone, salt, hash, now);
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
      const session = createSession(id);
      return send(response, 201, { user: publicUser(user), ...session });
    }

    if (request.method === 'POST' && url.pathname === '/api/auth/login') {
      const body = await readBody(request);
      const email = String(body.email || '').trim().toLowerCase();
      const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
      if (!user || !credentialsMatch(user, body.password)) return send(response, 401, { error: 'invalid_credentials' });
      return send(response, 200, { user: publicUser(user), ...createSession(user.id) });
    }

    if (request.method === 'POST' && url.pathname === '/api/auth/logout') {
      const token = (request.headers.authorization || '').replace(/^Bearer\s+/, '');
      if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
      return send(response, 200, { ok: true });
    }

    const user = getUserFromRequest(request);
    if (request.method === 'GET' && url.pathname === '/api/me') {
      if (!user) return send(response, 401, { error: 'session_expired' });
      return send(response, 200, { user: publicUser(user) });
    }

    if (request.method === 'PATCH' && url.pathname === '/api/account/email') {
      if (!user) return send(response, 401, { error: 'session_expired' });
      const body = await readBody(request);
      if (!credentialsMatch(user, body.currentPassword)) return send(response, 403, { error: 'current_password_invalid' });
      const email = validateEmail(body.email);
      db.prepare('UPDATE users SET email = ? WHERE id = ?').run(email, user.id);
      return send(response, 200, { user: publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(user.id)) });
    }

    if (request.method === 'PATCH' && url.pathname === '/api/account/phone') {
      if (!user) return send(response, 401, { error: 'session_expired' });
      const body = await readBody(request);
      if (!credentialsMatch(user, body.currentPassword)) return send(response, 403, { error: 'current_password_invalid' });
      const phone = validatePhone(body.phone);
      db.prepare('UPDATE users SET phone = ? WHERE id = ?').run(phone, user.id);
      return send(response, 200, { user: publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(user.id)) });
    }

    if (request.method === 'PATCH' && url.pathname === '/api/account/password') {
      if (!user) return send(response, 401, { error: 'session_expired' });
      const body = await readBody(request);
      if (!credentialsMatch(user, body.currentPassword)) return send(response, 403, { error: 'current_password_invalid' });
      validatePassword(body.newPassword);
      const { salt, hash } = createPasswordRecord(body.newPassword);
      db.prepare('UPDATE users SET password_salt = ?, password_hash = ? WHERE id = ?').run(salt, hash, user.id);
      return send(response, 200, { ok: true });
    }

    return send(response, 404, { error: 'not_found' });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE' || error.message?.includes('UNIQUE constraint failed')) return send(response, 409, { error: 'account_conflict' });
    console.error(error);
    return send(response, error.status || 500, { error: error.status ? error.code : 'server_error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Study Planner auth API listening on http://0.0.0.0:${PORT}`);
  console.log(`Test database: ${process.env.STUDY_PLANNER_DB_PATH || 'server/data/test-accounts.sqlite'}`);
});
