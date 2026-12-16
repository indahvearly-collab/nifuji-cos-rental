import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { BookingModal } from './components/booking/BookingModal';
import { ProductDetailModal } from './components/products/ProductDetailModal';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { Cloud } from 'lucide-react';

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 bg-cloud-white">
      <div className="w-16 h-16 rounded-3xl bg-baby-blue flex items-center justify-center text-sky-deep mb-4 shadow-soft-blue">
        <Cloud className="w-8 h-8" />
      </div>
      <h1 className="font-display font-bold text-3xl text-dark-navy">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-dark-navy/75 max-w-md">
        Sepertinya halaman yang kamu cari sedang melayang di atas awan. Yuk kembali ke beranda Nifuji!
      </p>
      <Link to="/" className="btn-primary-sky mt-6 text-sm">
        Kembali ke Home
      </Link>
    </div>
  );
}

export function App() {
  const [bookingState, setBookingState] = useState({ isOpen: false, product: null });
  const [detailProduct, setDetailProduct] = useState(null);

  const handleOpenBooking = (product = null) => {
    setBookingState({ isOpen: true, product });
  };

  const handleCloseBooking = () => {
    setBookingState({ isOpen: false, product: null });
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-cloud-white text-dark-navy">
        <Navbar onRentNow={handleOpenBooking} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onRentNow={handleOpenBooking}
                  onViewDetails={setDetailProduct}
                />
              }
            />
            <Route
              path="/products"
              element={
                <ProductsPage
                  onRentNow={handleOpenBooking}
                  onViewDetails={setDetailProduct}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onRentNow={handleOpenBooking} />}
            />
            <Route
              path="/contact"
              element={<ContactPage onRentNow={handleOpenBooking} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />

        <ProductDetailModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
          onRent={handleOpenBooking}
        />

        <BookingModal
          isOpen={bookingState.isOpen}
          onClose={handleCloseBooking}
          product={bookingState.product}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
