import express from 'express';
import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { authenticate } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

router.use(authenticate);

router.get('/', asyncHandler(async (req, res) => {
  res.json({
    success: true,
    profile: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      address: req.user.address || '',
      role: req.user.role,
      createdAt: req.user.created_at
    }
  });
}));

router.put('/', asyncHandler(async (req, res) => {
  const { name, phone, address } = req.body || {};
  if (!name?.trim() || !phone?.trim()) {
    throw new AppError('Nama dan nomor telepon wajib diisi.', 400);
  }

  await query(
    'UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?',
    [name.trim(), phone.trim(), address?.trim() || null, req.user.id]
  );

  const [updated] = await query(
    'SELECT id, name, email, phone, address, role, created_at FROM users WHERE id = ?',
    [req.user.id]
  );

  res.json({
    success: true,
    message: 'Profil berhasil diperbarui.',
    profile: {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      phone: updated.phone,
      address: updated.address || '',
      role: updated.role,
      createdAt: updated.created_at
    }
  });
}));

router.put('/password', asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword) {
    throw new AppError('Kata sandi saat ini dan kata sandi baru wajib diisi.', 400);
  }
  if (String(newPassword).length < 6) {
    throw new AppError('Kata sandi baru minimal 6 karakter.', 400);
  }

  const [user] = await query('SELECT password_hash FROM users WHERE id = ?', [req.user.id]);
  const valid = await bcrypt.compare(String(currentPassword), user.password_hash);
  if (!valid) {
    throw new AppError('Kata sandi saat ini tidak sesuai.', 400);
  }

  const newHash = await bcrypt.hash(String(newPassword), 10);
  await query('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, req.user.id]);

  res.json({
    success: true,
    message: 'Kata sandi berhasil diperbarui.'
  });
}));

export default router;
