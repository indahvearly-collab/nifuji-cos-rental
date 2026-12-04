import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import { env } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDatabase() {
  const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');
  const schemaSql = await fs.readFile(schemaPath, 'utf8');

  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    multipleStatements: true
  });

  try {
    await connection.query(schemaSql);
    console.log(`[db:init] Database "${env.db.database}" dan tabel berhasil diinisialisasi.`);
  } finally {
    await connection.end();
  }
}

initDatabase().catch((error) => {
  console.error('[db:init] Gagal inisialisasi database:', error.message);
  process.exit(1);
});
