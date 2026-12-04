# Nifuji Cos Rental

Website full-stack katalog dan manajemen penyewaan kostum cosplay (React + Vite + Tailwind CSS, Node.js + Express.js, MySQL).

## Struktur Proyek
- `database/schema.sql` — Skema tabel MySQL (`users`, `categories`, `costumes`, `costume_images`, `bookings`, `booking_details`, `booking_status_logs`, `payments`, `reviews`).
- `backend/` — REST API Express.js, JWT Auth, RBAC (`admin` & `customer`), upload foto & bukti bayar, serta pengecekan stok berbasis rentang tanggal.
- `frontend/` — Aplikasi React + Vite + Tailwind CSS responsif untuk pengunjung, pelanggan, dan admin.
- `docker-compose.yml` — Konfigurasi container MySQL 8.0 opsional.

## Cara Menjalankan

### 1. Siapkan Database MySQL
Pilih salah satu:
- **XAMPP / MySQL Lokal**: Jalankan service MySQL di port `3306`, lalu pastikan `backend/.env` sesuai kredensial MySQL Anda (default XAMPP: `DB_USER=root`, `DB_PASSWORD=`).
- **Docker**: Jalankan `docker compose up -d` dari root folder proyek, lalu sesuaikan `backend/.env` (`DB_USER=nifuji_user`, `DB_PASSWORD=nifuji_password`).

Inisialisasi skema dan isi data contoh pengembangan:
```bash
npm --prefix backend run db:init
npm --prefix backend run db:seed
```

### 2. Jalankan Backend API (`http://localhost:5000`)
```bash
npm --prefix backend run dev
```

### 3. Jalankan Frontend (`http://localhost:5173`)
```bash
npm --prefix frontend run dev
```

## Akun Contoh Pengembangan (hasil `db:seed`)
- **Admin** (`/admin/login`): `admin@nifujicos.id` / `AdminNifuji!2026`
- **Pelanggan** (`/login`): `sakura@example.com` / `Customer!2026`
> Ganti kredensial dan `JWT_SECRET` pada `.env` sebelum deployment produksi.
