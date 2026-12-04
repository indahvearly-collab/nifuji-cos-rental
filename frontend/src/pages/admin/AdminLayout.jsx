import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Shirt,
  Tags,
  ClipboardList,
  CreditCard,
  Users,
  MessageSquareText
} from 'lucide-react';

export function AdminLayout() {
  const navItems = [
    { to: '/admin', label: 'Ringkasan', icon: LayoutDashboard, end: true },
    { to: '/admin/costumes', label: 'Kostum', icon: Shirt },
    { to: '/admin/categories', label: 'Kategori', icon: Tags },
    { to: '/admin/bookings', label: 'Pesanan', icon: ClipboardList },
    { to: '/admin/payments', label: 'Pembayaran', icon: CreditCard },
    { to: '/admin/customers', label: 'Pelanggan', icon: Users },
    { to: '/admin/reviews', label: 'Ulasan', icon: MessageSquareText }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Panel Pengelola</p>
            <h1 className="font-display text-2xl font-extrabold">Admin Nifuji Cos Rental</h1>
          </div>
          <nav className="flex flex-wrap gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <Outlet />
    </div>
  );
}
