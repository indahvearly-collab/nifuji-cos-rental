import { useEffect, useState } from 'react';
import { Save, KeyRound } from 'lucide-react';
import { apiFetch } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export function CustomerProfilePage() {
  const { refreshUser } = useAuth();
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', address: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [passMsg, setPassMsg] = useState('');
  const [passErr, setPassErr] = useState('');

  useEffect(() => {
    apiFetch('/profile')
      .then((res) => setProfile(res.profile))
      .catch(() => {});
  }, []);

  async function saveProfile(e) {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');
    try {
      const res = await apiFetch('/profile', {
        method: 'PUT',
        body: JSON.stringify({
          name: profile.name,
          phone: profile.phone,
          address: profile.address
        })
      });
      setProfile(res.profile);
      setProfileMsg(res.message);
      await refreshUser();
    } catch (err) {
      setProfileErr(err.message);
    }
  }

  async function savePassword(e) {
    e.preventDefault();
    setPassMsg('');
    setPassErr('');
    try {
      const res = await apiFetch('/profile/password', {
        method: 'PUT',
        body: JSON.stringify(passwords)
      });
      setPassMsg(res.message);
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPassErr(err.message);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={saveProfile} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-slate-900">Informasi Profil</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Email (Tidak dapat diubah)</label>
            <input
              type="email"
              disabled
              value={profile.email}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Nama Lengkap</label>
            <input
              type="text"
              required
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Nomor WhatsApp / Telepon</label>
            <input
              type="tel"
              required
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Alamat</label>
            <textarea
              rows={3}
              value={profile.address || ''}
              onChange={(e) => setProfile({ ...profile, address: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          {profileMsg && <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{profileMsg}</div>}
          {profileErr && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{profileErr}</div>}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
          >
            <Save className="h-4 w-4" />
            Simpan Profil
          </button>
        </div>
      </form>

      <form onSubmit={savePassword} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-slate-900">Ubah Kata Sandi</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Kata Sandi Saat Ini</label>
            <input
              type="password"
              required
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Kata Sandi Baru (min. 6 karakter)</label>
            <input
              type="password"
              required
              minLength={6}
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          {passMsg && <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{passMsg}</div>}
          {passErr && <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{passErr}</div>}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
          >
            <KeyRound className="h-4 w-4" />
            Perbarui Kata Sandi
          </button>
        </div>
      </form>
    </div>
  );
}
