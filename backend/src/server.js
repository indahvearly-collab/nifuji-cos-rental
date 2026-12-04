import { createApp } from './app.js';
import { env } from './config/env.js';
import { pool } from './config/db.js';

const app = createApp();

async function start() {
  try {
    await pool.query('SELECT 1');
    console.log(`[db] Terkoneksi ke MySQL (${env.db.host}:${env.db.port}/${env.db.database})`);
  } catch (error) {
    console.warn(`[db] Peringatan: Koneksi MySQL belum aktif (${error.message}). Pastikan server MySQL berjalan dan jalankan db:init.`);
  }

  app.listen(env.port, () => {
    console.log(`[server] Nifuji Cos Rental API berjalan di http://localhost:${env.port}`);
  });
}

start();
