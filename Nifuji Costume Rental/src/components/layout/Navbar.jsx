import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Instagram, Menu, X, Sparkles } from 'lucide-react';
import { Logo } from '../common/Logo';
import { siteConfig } from '../../config/siteConfig';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar({ onRentNow }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-baby-blue shadow-soft-blue'
          : 'bg-cloud-white/95 border-b border-baby-blue/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 py-3 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-baby-blue text-dark-navy shadow-sm'
                      : 'text-dark-navy/75 hover:text-dark-navy hover:bg-baby-blue/45'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${siteConfig.instagramUsername}`}
              title={`Kunjungi ${siteConfig.instagramUsername}`}
              className="w-10 h-10 rounded-full bg-baby-blue/70 hover:bg-sky-primary text-dark-navy flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => onRentNow(null)}
              className="btn-primary-sky text-sm px-5 py-2.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Rent Now</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${siteConfig.instagramUsername}`}
              className="w-9 h-9 rounded-full bg-baby-blue/70 text-dark-navy flex items-center justify-center"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileOpen}
              className="w-10 h-10 rounded-2xl bg-baby-blue/70 hover:bg-sky-primary text-dark-navy flex items-center justify-center transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-baby-blue bg-cloud-white px-4 pt-3 pb-5 shadow-soft-blue">
          <nav className="flex flex-col gap-1.5" aria-label="Navigasi mobile">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-baby-blue text-dark-navy'
                      : 'text-dark-navy/80 hover:bg-baby-blue/40'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-baby-blue/70 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRentNow(null);
              }}
              className="btn-primary-sky w-full text-sm py-2.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Rent Now</span>
            </button>
            <Link
              to="/products"
              onClick={() => setMobileOpen(false)}
              className="text-center text-xs font-semibold text-sky-deep hover:underline py-1"
            >
              Lihat Semua Katalog Kostum →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
