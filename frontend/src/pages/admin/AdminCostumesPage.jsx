import { useEffect, useState } from 'react';
import { Plus, Pencil, Archive, Trash2, X } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { formatRupiah, resolveAssetUrl } from '../../utils/format';

const EMPTY_FORM = {
  category_id: '',
  character_name: '',
  series_title: '',
  description: '',
  size_info: '',
  package_contents: '',
  rental_notes: '',
  daily_price: '',
  stock: 1,
  status: 'active',
  is_featured: false
};

export function AdminCostumesPage() {
  const [costumes, setCostumes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [files, setFiles] = useState([]);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const [cRes, catRes] = await Promise.all([
        apiFetch('/costumes/admin/list'),
        apiFetch('/categories')
      ]);
      setCostumes(cRes.costumes || []);
      setCategories(catRes.categories || []);
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category_id: categories[0]?.id || '' });
    setFiles([]);
    setErr('');
    setModalOpen(true);
  }

  function openEdit(costume) {
    setEditing(costume);
    setForm({
      category_id: costume.category_id,
      character_name: costume.character_name,
      series_title: costume.series_title,
      description: costume.description,
      size_info: costume.size_info,
      package_contents: costume.package_contents,
      rental_notes: costume.rental_notes || '',
      daily_price: costume.daily_price,
      stock: costume.stock,
      status: costume.status,
      is_featured: Boolean(costume.is_featured)
    });
    setFiles([]);
    setErr('');
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setErr('');
    setMsg('');

    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      for (const file of files) {
        fd.append('images', file);
      }

      const path = editing ? `/costumes/${editing.id}` : '/costumes';
      const method = editing ? 'PUT' : 'POST';
      const res = await apiFetch(path, { method, body: fd });
      setMsg(res.message);
      setModalOpen(false);
      await load();
    } catch (error) {
      setErr(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(costume) {
    if (!window.confirm(`Hapus atau arsipkan kostum "${costume.character_name}"?`)) return;
    setMsg('');
    setErr('');
    try {
      const res = await apiFetch(`/costumes/${costume.id}`, { method: 'DELETE' });
      setMsg(res.message);
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  async function handleArchive(costume) {
    setMsg('');
    setErr('');
    try {
      const res = await apiFetch(`/costumes/${costume.id}/archive`, { method: 'PATCH' });
      setMsg(res.message);
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  async function handleDeleteImage(costumeId, imageId) {
    try {
      await apiFetch(`/costumes/${costumeId}/images/${imageId}`, { method: 'DELETE' });
      const updated = await apiFetch(`/costumes/${costumeId}`);
      setEditing(updated.costume);
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">Manajemen Kostum & Stok</h2>
          <p className="text-sm text-slate-500">Tambah, ubah, atur jumlah unit, atau arsipkan kostum katalog.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
        >
          <Plus className="h-4 w-4" />
          Tambah Kostum
        </button>
      </div>

      {msg && <div className="rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-700">{msg}</div>}
      {err && !modalOpen && <div className="rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-700">{err}</div>}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="h-48 animate-pulse bg-slate-100" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Kostum</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Ukuran</th>
                  <th className="px-4 py-3">Harga/Hari</th>
                  <th className="px-4 py-3">Stok</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {costumes.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveAssetUrl(c.primary_image)}
                          alt=""
                          className="h-12 w-10 rounded-lg border border-slate-200 bg-slate-100 object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{c.character_name}</p>
                          <p className="text-xs text-slate-500">{c.series_title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{c.category_name}</td>
                    <td className="px-4 py-3 text-xs">{c.size_info}</td>
                    <td className="px-4 py-3 font-semibold">{formatRupiah(c.daily_price)}</td>
                    <td className="px-4 py-3 font-bold">{c.stock}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          c.status === 'active'
                            ? 'bg-emerald-100 text-emerald-700'
                            : c.status === 'inactive'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(c)}
                          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        {c.status !== 'archived' && (
                          <button
                            type="button"
                            onClick={() => handleArchive(c)}
                            className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                            title="Arsipkan"
                          >
                            <Archive className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(c)}
                          className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                          title="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                {editing ? 'Edit Kostum' : 'Tambah Kostum Baru'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl p-2 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Nama Karakter</label>
                  <input
                    type="text"
                    required
                    value={form.character_name}
                    onChange={(e) => setForm({ ...form, character_name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Judul Anime / Game</label>
                  <input
                    type="text"
                    required
                    value={form.series_title}
                    onChange={(e) => setForm({ ...form, series_title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Kategori</label>
                  <select
                    required
                    value={form.category_id}
                    onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Ukuran</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: M (LD 86-92cm)"
                    value={form.size_info}
                    onChange={(e) => setForm({ ...form, size_info: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Harga Sewa / Hari (Rp)</label>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={form.daily_price}
                    onChange={(e) => setForm({ ...form, daily_price: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Jumlah Stok Unit</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Deskripsi Kostum</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Isi Paket Sewa</label>
                <textarea
                  required
                  rows={2}
                  value={form.package_contents}
                  onChange={(e) => setForm({ ...form, package_contents: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Catatan / Ketentuan Khusus (Opsional)</label>
                <input
                  type="text"
                  value={form.rental_notes}
                  onChange={(e) => setForm({ ...form, rental_notes: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Status Produk</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="active">Aktif (Tampil di katalog)</option>
                    <option value="inactive">Nonaktif (Disembunyikan)</option>
                    <option value="archived">Diarsipkan</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 pt-6 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600"
                  />
                  Tampilkan sebagai Kostum Unggulan
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Unggah Foto Kostum (maks. 5 file)</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => setFiles(Array.from(e.target.files || []))}
                  className="mt-1 w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:font-semibold file:text-brand-700"
                />
              </div>

              {editing?.images?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-700">Foto Tersimpan:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {editing.images.map((img) => (
                      <div key={img.id} className="relative h-20 w-16 overflow-hidden rounded-lg border border-slate-200">
                        <img src={resolveAssetUrl(img.image_url)} alt="" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleDeleteImage(editing.id, img.id)}
                          className="absolute right-1 top-1 rounded-full bg-rose-600 p-0.5 text-white"
                          title="Hapus Foto"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {err && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</div>}

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-brand-600 px-5 py-2 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-50"
                >
                  {saving ? 'Menyimpan...' : 'Simpan Kostum'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
