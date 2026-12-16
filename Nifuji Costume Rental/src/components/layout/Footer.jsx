import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, ShieldAlert, Heart } from 'lucide-react';
import { Logo } from '../common/Logo';
import { siteConfig } from '../../config/siteConfig';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products Catalog', to: '/products' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact & FAQ', to: '/contact' },
];

const categoryLinks = [
  { label: 'Anime Costume', to: '/products?category=Anime+Costume' },
  { label: 'Wig Collection', to: '/products?category=Wig+Collection' },
  { label: 'Cosplay Accessories', to: '/products?category=Cosplay+Accessories' },
  { label: 'Complete Cosplay Set', to: '/products?category=Complete+Cosplay+Set' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-baby-blue/55 to-sky-primary/40 border-t border-sky-primary/60 text-dark-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: Brand & Description */}
          <div className="space-y-4">
            <Logo size="lg" />
            <p className="text-sm text-dark-navy/80 leading-relaxed">
              {siteConfig.businessDescription}
            </p>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-sky-primary/70 text-xs font-bold text-dark-navy hover:bg-sky-accent hover:text-white hover:border-sky-accent transition-all shadow-sm"
            >
              <Instagram className="w-4 h-4" />
              <span>{siteConfig.instagramUsername}</span>
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-bold text-base text-dark-navy mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-dark-navy/80 hover:text-sky-deep font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div>
            <h4 className="font-display font-bold text-base text-dark-navy mb-4">
              Product Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              {categoryLinks.map((cat) => (
                <li key={cat.label}>
                  <Link
                    to={cat.to}
                    className="text-dark-navy/80 hover:text-sky-deep font-medium transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location & Rental Area */}
          <div className="space-y-3.5">
            <h4 className="font-display font-bold text-base text-dark-navy mb-4">
              Location & Service Area
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-dark-navy/85">
              <MapPin className="w-4 h-4 text-sky-deep shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-dark-navy">Location</p>
                <p className="text-xs text-dark-navy/75">{siteConfig.businessLocation}</p>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/85 border border-sky-primary/60 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-deep mb-1">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Rental Area: {siteConfig.rentalAreaShort}</span>
              </div>
              <p className="text-xs text-dark-navy/75 leading-relaxed">
                Penyewaan hanya melayani area Pulau Bangka dan belum menerima pengiriman ke luar pulau.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-sky-primary/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-dark-navy/75">
          <p>
            © {year} <strong>{siteConfig.brandName}</strong>. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-sky-deep fill-sky-primary" />
            <span>for Bangka Cosplay Community</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
