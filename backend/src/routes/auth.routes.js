import express from 'express';
import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { authenticate, signToken } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

function sanitizeUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    address: row.address || '',
    role: row.role,
    createdAt: row.created_at
  };
}

router.post('/register', asyncHandler(async (req, res) => {
  const { name, email, phone, password, address } = req.body || {};

  if (!name?.trim() || !email?.trim() || !phone?.trim() || !password) {
    throw new AppError('Nama, email, nomor telepon, dan kata sandi wajib diisi.', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new AppError('Format email tidak valid.', 400);
  }
  if (String(password).length < 6) {
    throw new AppError('Kata sandi minimal terdiri dari 6 karakter.', 400);
  }

  const existing = await query('SELECT id FROM users WHERE email = ? LIMIT 1', [normalizedEmail]);
  if (existing.length > 0) {
    throw new AppError('Email sudah terdaftar. Silakan gunakan email lain atau login.', 409);
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const result = await query(
    `INSERT INTO users (name, email, password_hash, phone, address, role)
     VALUES (?, ?, ?, ?, ?, 'customer')`,
    [name.trim(), normalizedEmail, passwordHash, phone.trim(), address?.trim() || null]
  );

  const [created] = await query(
    'SELECT id, name, email, phone, address, role, created_at FROM users WHERE id = ?',
    [result.insertId]
  );
  const token = signToken(created);

  res.status(201).json({
    success: true,
    message: 'Registrasi berhasil.',
    token,
    user: sanitizeUser(created)
  });
}));

async function handleLogin(req, res, { adminOnly = false } = {}) {
  const { email, password } = req.body || {};
  if (!email?.trim() || !password) {
    throw new AppError('Email dan kata sandi wajib diisi.', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const rows = await query(
    'SELECT id, name, email, password_hash, phone, address, role, created_at FROM users WHERE email = ? LIMIT 1',
    [normalizedEmail]
  );
  const user = rows[0];
  if (!user) {
    throw new AppError('Email atau kata sandi salah.', 401);
  }

  const isMatch = await bcrypt.compare(String(password), user.password_hash);
  if (!isMatch) {
    throw new AppError('Email atau kata sandi salah.', 401);
  }

  if (adminOnly && user.role !== 'admin') {
    throw new AppError('Akun ini tidak memiliki hak akses admin.', 403);
  }

  const token = signToken(user);
  res.json({
    success: true,
    message: 'Login berhasil.',
    token,
    user: sanitizeUser(user)
  });
}

router.post('/login', asyncHandler((req, res) => handleLogin(req, res, { adminOnly: false })));
router.post('/admin/login', asyncHandler((req, res) => handleLogin(req, res, { adminOnly: true })));

router.get('/me', authenticate, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: sanitizeUser(req.user)
  });
}));

export default router;
