/**
 * ============================================================================
 * KONFIGURASI UTAMA NIFUJI COSTUME RENTAL
 * ============================================================================
 * Admin dapat memperbarui informasi resmi bisnis (Instagram, WhatsApp,
 * lokasi, jam operasional, dll.) di satu tempat melalui file ini.
 * Catatan: Untuk nomor WhatsApp atau jam operasional yang belum resmi,
 * biarkan nilai placeholder atau sesuaikan saat data resmi tersedia.
 */
export const siteConfig = {
  brandName: 'Nifuji Costume Rental',
  shortName: 'Nifuji',
  tagline: 'Your Favorite Character, Your Cosplay Story!',

  // Konfigurasi Instagram (Jalur pemesanan utama)
  instagramUsername: '@nifujicos_rental',
  instagramUrl: 'https://www.instagram.com/nifujicos_rental/',

  // Konfigurasi WhatsApp Admin
  // Ganti `whatsappNumber` dengan format internasional tanpa '+' (contoh: '6281234567890')
  // ketika nomor resmi admin sudah tersedia. Biarkan null/kosong jika belum diaktifkan.
  whatsappNumber: '', // Contoh saat aktif: '6281234567890'
  whatsappDisplay: 'Akan dikonfirmasi setelah mengisi formulir DM Instagram',
  whatsappNote:
    'Nomor WhatsApp resmi & Share Location dikirim langsung oleh admin setelah formulir pemesanan via Instagram DM diisi.',

  // Lokasi & Area Layanan (Wajib: Pulau Bangka Only)
  businessLocation: 'Pangkalpinang, Bangka Belitung, Indonesia',
  rentalArea: 'Bangka Island Only (Khusus Pulau Bangka)',
  rentalAreaShort: 'Pulau Bangka Only',
  rentalAreaPolicy:
    'Nifuji Costume Rental berlokasi di Pangkalpinang, Bangka Belitung. Saat ini layanan penyewaan hanya tersedia untuk area Pulau Bangka dan belum melayani pengiriman atau penyewaan ke luar pulau.',

  // Jam Operasional (Placeholder yang aman tanpa mengarang data resmi)
  businessHoursPlaceholder: 'Jadwal respon admin & pengambilan kostum sesuai kesepakatan via Instagram DM & WhatsApp.',

  // Deskripsi Resmi Bisnis
  businessDescription:
    'Nifuji Costume Rental merupakan usaha penyewaan perlengkapan cosplay yang menyediakan berbagai pilihan kostum karakter anime, wig, dan aksesori cosplay. Kami hadir untuk membantu para anime lovers dan cosplayer mewujudkan karakter favorit mereka dengan pilihan perlengkapan cosplay yang lengkap dan proses pemesanan yang mudah.',

  // Link Formulir / Pesan Pengantar sebelum ke Instagram
  rentalFlowSteps: [
    {
      step: 1,
      title: 'Explore Products',
      shortDesc: 'Pilih kostum, wig, atau aksesori melalui website.',
      detail: 'Telusuri katalog Nifuji, cek detail ukuran, harga sewa, dan status ketersediaan produk.',
    },
    {
      step: 2,
      title: 'Instagram DM',
      shortDesc: 'Hubungi admin melalui Instagram @nifujicos_rental.',
      detail: 'Klik tombol Rent Now / Rent This Product untuk menuju Instagram @nifujicos_rental dan kirim DM.',
    },
    {
      step: 3,
      title: 'Fill Rental Form',
      shortDesc: 'Admin mengirimkan formulir pemesanan melalui DM.',
      detail: 'Isi formulir penyewaan yang diberikan admin dengan data diri, tanggal sewa, dan item pilihan.',
    },
    {
      step: 4,
      title: 'WhatsApp Confirmation',
      shortDesc: 'Admin menghubungi pelanggan melalui WhatsApp untuk konfirmasi dan mengirimkan Share Location.',
      detail: 'Admin memverifikasi ketersediaan serta detail sewa dan membagikan titik lokasi pengambilan.',
    },
    {
      step: 5,
      title: 'Pick Up Your Costume',
      shortDesc: 'Pelanggan mengambil kostum di lokasi yang sudah disepakati.',
      detail: 'Ambil kostum di area Pangkalpinang / Pulau Bangka sesuai waktu dan titik temu yang telah disepakati.',
    },
  ],
};

/**
 * Helper untuk membuat tautan WhatsApp yang aman jika nomor resmi sudah dikonfigurasi.
 */
export function getWhatsAppUrl(customText = '') {
  if (!siteConfig.whatsappNumber) return null;
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^0-9]/g, '');
  if (!cleanNumber) return null;
  const encodedText = encodeURIComponent(
    customText || 'Halo admin Nifuji Costume Rental, saya ingin konfirmasi penyewaan kostum.'
  );
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}
