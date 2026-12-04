import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME || 'nifuji_cos_rental'
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'dev_nifuji_cos_rental_secret_key_change_in_prod',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  seedAdmin: {
    email: process.env.SEED_ADMIN_EMAIL || 'admin@nifujicos.id',
    password: process.env.SEED_ADMIN_PASSWORD || 'AdminNifuji!2026'
  }
};
