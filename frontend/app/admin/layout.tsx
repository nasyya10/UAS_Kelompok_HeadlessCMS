'use client';

import { ReactNode } from 'react';
import Sidebar from '@/components/ui/Sidebar';

const adminMenuItems = [
    { name: 'Dashboard', href: '/admin', icon: 'dashboard' },
    { name: 'Menu', href: '/admin/menu', icon: 'coffee' },
    { name: 'Karyawan', href: '/admin/karyawan', icon: 'users' },
    { name: 'Pemilik', href: '/admin/pemilik', icon: 'user' },
    { name: 'Coffee Shop', href: '/admin/coffee-shop', icon: 'store' },
    { name: 'Transaksi', href: '/admin/transaksi', icon: 'creditCard' },
    { name: 'Lokasi', href: '/admin/lokasi', icon: 'location' },
    { name: 'Operasional', href: '/admin/operasional', icon: 'clock' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-stone-100">
            <Sidebar items={adminMenuItems} title="Admin Panel" />
            <main className="ml-64 min-h-screen p-8">
                {children}
            </main>
        </div>
    );
}
