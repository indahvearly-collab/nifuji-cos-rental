import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  RotateCcw,
  MapPin,
  Instagram,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { siteConfig } from '../config/siteConfig';
import { ProductCard } from '../components/products/ProductCard';

export function ProductsPage({ onRentNow, onViewDetails }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedAnime, setSelectedAnime] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  // Brief loading shimmer state when initializing catalog
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 220);
    return () => clearTimeout(timer);
  }, []);

  const animeOptions = useMemo(() => {
    const unique = Array.from(new Set(PRODUCTS.map((p) => p.anime)));
    return ['All', ...unique];
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedAnime('All');
    setAvailabilityFilter('All');
    setSortBy('default');
    handleCategoryChange('All');
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'All') {
      list = list.filter((item) => item.category === selectedCategory);
    }

    if (selectedAnime !== 'All') {
      list = list.filter((item) => item.anime === selectedAnime);
    }

    if (availabilityFilter !== 'All') {
      list = list.filter((item) => item.availability === availabilityFilter);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.character.toLowerCase().includes(q) ||
          item.anime.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [selectedCategory, selectedAnime, availabilityFilter, searchQuery, sortBy]);

  return (
    <div className="bg-cloud-white min-h-screen pb-20">
      {/* Page Header */}
      <section className="bg-sky-gradient pt-10 pb-12 border-b border-sky-primary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 text-sky-deep text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Nifuji Rental Catalog</span>
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-dark-navy">
                Katalog Kostum, Wig & Aksesori
              </h1>
              <p className="mt-2 text-sm sm:text-base text-dark-navy/80 max-w-2xl">
                Pilih perlengkapan cosplay favoritmu. Website ini adalah katalog sewa—pemesanan
                dilakukan melalui Instagram DM{' '}
                <strong className="text-dark-navy">{siteConfig.instagramUsername}</strong>.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/90 border border-sky-primary/60 text-xs font-semibold text-dark-navy shadow-sm shrink-0">
              <MapPin className="w-4 h-4 text-sky-deep shrink-0" />
              <span>Area Layanan: Pulau Bangka Only</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-6" role="tablist" aria-label="Filter Kategori">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              selectedCategory === 'All'
                ? 'bg-sky-accent text-white shadow-soft-blue'
                : 'bg-white text-dark-navy/80 border border-baby-blue hover:bg-baby-blue/50'
            }`}
          >
            Semua Produk ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-sky-accent text-white shadow-soft-blue'
                    : 'bg-white text-dark-navy/80 border border-baby-blue hover:bg-baby-blue/50'
                }`}
              >
                {cat.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="rounded-3xl bg-white border border-baby-blue shadow-soft-blue p-4 sm:p-5 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-center">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-sky-deep absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kostum, karakter, atau anime..."
                aria-label="Cari produk"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-cloud-white border border-baby-blue focus:border-sky-accent focus:outline-none text-sm text-dark-navy placeholder:text-dark-navy/45"
              />
            </div>

            {/* Filter Anime */}
            <div className="lg:col-span-3">
              <select
                value={selectedAnime}
                onChange={(e) => setSelectedAnime(e.target.value)}
                aria-label="Filter berdasarkan anime"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-cloud-white border border-baby-blue focus:border-sky-accent focus:outline-none text-sm text-dark-navy"
              >
                {animeOptions.map((anime) => (
                  <option key={anime} value={anime}>
                    {anime === 'All' ? 'Semua Anime / Series' : anime}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Availability */}
            <div className="lg:col-span-2">
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                aria-label="Filter ketersediaan"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-cloud-white border border-baby-blue focus:border-sky-accent focus:outline-none text-sm text-dark-navy"
              >
                <option value="All">Semua Status</option>
                <option value="Available">Available</option>
                <option value="Booked / Confirm Admin">Confirm Admin</option>
              </select>
            </div>

            {/* Sort by Price */}
            <div className="lg:col-span-3 flex items-center gap-2">
              <div className="relative flex-1">
                <SlidersHorizontal className="w-4 h-4 text-sky-deep absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Urutkan harga"
                  className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-cloud-white border border-baby-blue focus:border-sky-accent focus:outline-none text-sm text-dark-navy"
                >
                  <option value="default">Urutan: Rekomendasi</option>
                  <option value="price-asc">Harga: Termurah</option>
                  <option value="price-desc">Harga: Termahal</option>
                </select>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                title="Reset filter"
                aria-label="Reset semua filter"
                className="p-2.5 rounded-2xl bg-baby-blue/60 hover:bg-sky-primary text-dark-navy transition-colors shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between mb-5 text-xs sm:text-sm text-dark-navy/75">
          <p>
            Menampilkan <strong>{filteredProducts.length}</strong> produk
            {selectedCategory !== 'All' ? ` dalam kategori ${selectedCategory}` : ''}
          </p>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-sky-deep hover:underline"
          >
            <Instagram className="w-4 h-4" />
            <span>Request Karakter via DM {siteConfig.instagramUsername}</span>
          </a>
        </div>

        {/* Product Grid or Loading Skeleton or Empty State */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-3xl bg-white border border-baby-blue p-4 animate-pulse space-y-4"
              >
                <div className="aspect-[4/3] rounded-2xl bg-baby-blue/60" />
                <div className="h-4 bg-baby-blue/60 rounded-full w-1/2" />
                <div className="h-5 bg-baby-blue/80 rounded-full w-4/5" />
                <div className="h-9 bg-baby-blue/50 rounded-full w-full" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-baby-blue p-10 text-center shadow-soft-blue max-w-lg mx-auto my-8">
            <Sparkles className="w-10 h-10 text-sky-accent mx-auto mb-3" />
            <h3 className="font-display font-bold text-xl text-dark-navy">
              Produk Tidak Ditemukan
            </h3>
            <p className="mt-2 text-sm text-dark-navy/75">
              Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh koleksi Nifuji Costume Rental.
            </p>
            <button type="button" onClick={resetFilters} className="btn-primary-sky mt-5 text-sm">
              Reset Filter Katalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewDetails}
                onRent={onRentNow}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
