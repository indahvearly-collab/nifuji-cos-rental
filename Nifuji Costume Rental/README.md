# Nifuji Costume Rental Website

Website katalog penyewaan perlengkapan cosplay anime **Nifuji Costume Rental** (Pangkalpinang, Bangka Belitung — khusus area Pulau Bangka).

## Tech Stack
- React.js + Vite
- Tailwind CSS
- React Router DOM
- Lucide React

## Struktur Folder
- `src/config/siteConfig.js`: Konfigurasi Instagram (`@nifujicos_rental`), placeholder WhatsApp, lokasi, area layanan, dan langkah pemesanan.
- `src/data/products.js`: Katalog produk dan kategori (mudah diperbarui oleh admin).
- `src/components/`: Komponen UI modular (`Navbar`, `Footer`, `ProductCard`, `ProductDetailModal`, `BookingModal`, `ImageWithFallback`, `CloudDecorations`).
- `src/pages/`: Halaman `HomePage`, `ProductsPage`, `AboutPage`, `ContactPage`.
- `src/assets/images/`: Aset gambar produk.
- `src/styles/index.css`: Tema warna Soft Sky Blue & Tailwind utilities.

## Menjalankan Project di Terminal VS Code
1. Buka folder project `Nifuji Costume Rental` di VS Code.
2. Buka Terminal (`Ctrl + ~`), lalu install dependencies (cukup sekali):
   ```bash
   npm install
   ```
   *(Jika muncul error ExecutionPolicy di PowerShell Windows, gunakan `npm.cmd install`)*
3. Jalankan development server:
   ```bash
   npm run dev
   ```
4. Buka URL localhost yang muncul di terminal (biasanya `http://localhost:5173`).
5. Untuk build produksi / deploy ke Vercel:
   ```bash
   npm run build
   ```
