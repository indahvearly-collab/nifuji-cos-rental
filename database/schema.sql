CREATE DATABASE IF NOT EXISTS nifuji_cos_rental
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nifuji_cos_rental;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  address TEXT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(120) NOT NULL UNIQUE,
  description TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS costumes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  character_name VARCHAR(160) NOT NULL,
  series_title VARCHAR(160) NOT NULL,
  slug VARCHAR(200) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  size_info VARCHAR(80) NOT NULL,
  package_contents TEXT NOT NULL,
  rental_notes TEXT NULL,
  daily_price DECIMAL(12, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 1,
  status ENUM('active', 'inactive', 'archived') NOT NULL DEFAULT 'active',
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_costumes_category
    FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX idx_costumes_status_cat (status, category_id),
  INDEX idx_costumes_featured (is_featured, status)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS costume_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  costume_id INT NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  is_primary TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_costume_images_costume
    FOREIGN KEY (costume_id) REFERENCES costumes(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  booking_code VARCHAR(40) NOT NULL UNIQUE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_days INT NOT NULL,
  total_amount DECIMAL(12, 2) NOT NULL,
  notes TEXT NULL,
  status ENUM(
    'Menunggu Konfirmasi',
    'Menunggu Pembayaran',
    'Menunggu Verifikasi',
    'Dikonfirmasi',
    'Sedang Disewa',
    'Selesai',
    'Dibatalkan'
  ) NOT NULL DEFAULT 'Menunggu Pembayaran',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE RESTRICT,
  INDEX idx_bookings_dates_status (start_date, end_date, status),
  INDEX idx_bookings_user (user_id, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS booking_details (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  costume_id INT NOT NULL,
  quantity INT NOT NULL,
  price_per_day DECIMAL(12, 2) NOT NULL,
  subtotal DECIMAL(12, 2) NOT NULL,
  CONSTRAINT fk_booking_details_booking
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_booking_details_costume
    FOREIGN KEY (costume_id) REFERENCES costumes(id)
    ON DELETE RESTRICT,
  INDEX idx_booking_details_costume (costume_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS booking_status_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  from_status VARCHAR(60) NULL,
  to_status VARCHAR(60) NOT NULL,
  changed_by INT NULL,
  note VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_status_logs_booking
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_status_logs_user
    FOREIGN KEY (changed_by) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  method VARCHAR(60) NOT NULL DEFAULT 'Transfer Bank',
  amount DECIMAL(12, 2) NOT NULL,
  proof_url VARCHAR(500) NULL,
  status ENUM('Belum Dibayar', 'Menunggu Verifikasi', 'Lunas', 'Ditolak') NOT NULL DEFAULT 'Belum Dibayar',
  rejection_reason VARCHAR(255) NULL,
  verified_by INT NULL,
  verified_at DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_booking
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_payments_verifier
    FOREIGN KEY (verified_by) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  booking_id INT NOT NULL,
  costume_id INT NOT NULL,
  rating TINYINT NOT NULL,
  comment TEXT NOT NULL,
  moderation_status ENUM('approved', 'hidden') NOT NULL DEFAULT 'approved',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reviews_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_reviews_booking
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_reviews_costume
    FOREIGN KEY (costume_id) REFERENCES costumes(id)
    ON DELETE CASCADE,
  UNIQUE KEY uq_review_booking_costume (booking_id, costume_id)
) ENGINE=InnoDB;
