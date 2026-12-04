import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, XCircle, Calendar } from 'lucide-react';
import { apiFetch } from '../services/api';
import { CostumeCard } from '../components/CostumeCard';

export function CatalogPage() {
  const [costumes, setCostumes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    categoryId: '',
    size: '',
    maxPrice: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    apiFetch('/categories')
      .then((res) => setCategories(res.categories || []))
      .catch(() => {});
  }, []);

  async function loadCostumes(activeFilters = filters) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeFilters.search.trim()) params.set('search', activeFilters.search.trim());
      if (activeFilters.categoryId) params.set('categoryId', activeFilters.categoryId);
      if (activeFilters.size) params.set('size', activeFilters.size);
      if (activeFilters.maxPrice) params.set('maxPrice', activeFilters.maxPrice);
      if (activeFilters.startDate && activeFilters.endDate) {
        params.set('startDate', activeFilters.startDate);
        params.set('endDate', activeFilters.endDate);
      }

      const res = await apiFetch(`/costumes?${params.toString()}`);
      setCostumes(res.costumes || []);
    } catch {
      setCostumes([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCostumes(filters);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    loadCostumes(filters);
  }

  function handleReset() {
    const empty = { search: '', categoryId: '', size: '', maxPrice: '', startDate: '', endDate: '' };
    setFilters(empty);
    loadCostumes(empty);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">Katalog Kostum Cosplay</h1>
        <p className="mt-1 text-sm text-slate-600">
          Temukan kostum berdasarkan karakter, judul anime/game, kategori, ukuran, atau ketersediaan tanggal.
        </p>
      </div>

      {/* Search & Filter Panel */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari karakter atau anime/game..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={filters.categoryId}
              onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
            >
              <option value="">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={filters.size}
              onChange={(e) => setFilters({ ...filters, size: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
            >
              <option value="">Semua Ukuran</option>
              <option value="S">Ukuran S</option>
              <option value="M">Ukuran M</option>
              <option value="L">Ukuran L</option>
              <option value="XL">Ukuran XL</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <input
              type="number"
              min="0"
              step="10000"
              placeholder="Maks. Harga / Hari"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 md:col-span-2">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filter
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2.5 text-slate-600 hover:bg-slate-100"
              title="Reset Filter"
            >
              <XCircle className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Optional date-range stock preview */}
        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
            <Calendar className="h-3.5 w-3.5 text-brand-600" />
            Cek stok tanggal sewa (opsional):
          </span>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
          />
          <span>s/d</span>
          <input
            type="date"
            value={filters.endDate}
            min={filters.startDate || undefined}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
          />
        </div>
      </form>

      {/* Catalog Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-96 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : costumes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <Search className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
            Tidak ada kostum yang cocok
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Coba ubah kata kunci pencarian atau reset filter kategori dan harga.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Tampilkan Semua Kostum
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {costumes.map((c) => (
            <CostumeCard key={c.id} costume={c} />
          ))}
        </div>
      )}
    </div>
  );
}
