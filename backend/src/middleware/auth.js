import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { query } from '../config/db.js';
import { AppError } from './errorHandler.js';

export function signToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role, email: user.email },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );
}

async function resolveUserFromHeader(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return null;
  }
  const payload = jwt.verify(token, env.jwt.secret);
  const rows = await query(
    'SELECT id, name, email, phone, address, role, created_at FROM users WHERE id = ? LIMIT 1',
    [payload.sub]
  );
  return rows[0] || null;
}

export async function authenticate(req, _res, next) {
  try {
    const user = await resolveUserFromHeader(req.headers.authorization);
    if (!user) {
      throw new AppError('Sesi tidak valid atau Anda belum login.', 401);
    }
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Token autentikasi tidak valid atau telah kedaluwarsa.', 401));
    }
    next(error);
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    req.user = await resolveUserFromHeader(req.headers.authorization);
  } catch {
    req.user = null;
  }
  next();
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Autentikasi diperlukan.', 401));
    }
    if (!roles.includes(req.user.role)) {
      return next(new AppError('Anda tidak memiliki izin untuk mengakses fitur ini.', 403));
    }
    next();
  };
}
