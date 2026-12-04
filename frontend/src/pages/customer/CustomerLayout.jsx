import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Star, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function CustomerLayout() {
  const { user } = useAuth();

  const links = [
    { to: '/dashboard', label: 'Ringkasan', icon: LayoutDashboard, end: true },
    { to: '/dashboard/bookings', label: 'Riwayat Pesanan', icon: ShoppingBag },
    { to: '/dashboard/reviews', label: 'Ulasan Saya', icon: Star },
    { to: '/dashboard/profile', label: 'Profil & Sandi', icon: User }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Area Pelanggan</p>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Halo, {user?.name}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      <Outlet />
    </div>
  );
}
