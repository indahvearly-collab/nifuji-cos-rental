import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { apiFetch } from '../../services/api';

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  async function load() {
    try {
      const res = await apiFetch('/categories');
      setCategories(res.categories || []);
    } catch {
      // handled
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      const res = await apiFetch(editingId ? `/categories/${editingId}` : '/categories', {
        method: editingId ? 'PUT' : 'POST',
        body: JSON.stringify(form)
      });
      setMsg(res.message);
      setForm({ name: '', description: '' });
      setEditingId(null);
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  async function handleDelete(cat) {
    if (!window.confirm(`Hapus kategori "${cat.name}"?`)) return;
    setMsg('');
    setErr('');
    try {
      const res = await apiFetch(`/categories/${cat.id}`, { method: 'DELETE' });
      setMsg(res.message);
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
        <h2 className="font-display text-lg font-bold text-slate-900">
          {editingId ? 'Ubah Kategori' : 'Tambah Kategori'}
        </h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Nama Kategori</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Anime, Game, VTuber"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Deskripsi</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          {msg && <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{msg}</div>}
          {err && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</div>}

          <div className="flex gap-2">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
            >
              <Plus className="h-4 w-4" />
              {editingId ? 'Simpan Perubahan' : 'Tambah'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ name: '', description: '' });
                }}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600"
              >
                Batal
              </button>
            )}
          </div>
        </div>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
        <h2 className="font-display text-lg font-bold text-slate-900">Daftar Kategori Kostum</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-wrap items-center justify-between gap-4 py-3.5">
              <div>
                <p className="font-bold text-slate-900">
                  {cat.name}{' '}
                  <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {cat.total_costume_count} kostum
                  </span>
                </p>
                <p className="text-xs text-slate-500">{cat.description || 'Tidak ada deskripsi.'}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(cat.id);
                    setForm({ name: cat.name, description: cat.description || '' });
                  }}
                  className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                  title="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(cat)}
                  className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                  title="Hapus"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
