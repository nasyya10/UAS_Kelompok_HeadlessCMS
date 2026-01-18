'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/Icon';

const customerMenuItems = [
    { name: 'Beranda', href: '/customer', icon: 'home' },
    { name: 'Menu & Pesan', href: '/customer/menu', icon: 'coffee' },
    { name: 'Profile Shop', href: '/customer/profile', icon: 'store' },
    { name: 'Lokasi', href: '/customer/lokasi', icon: 'location' },
    { name: 'Jam Buka', href: '/customer/operasional', icon: 'clock' },
];

export default function CustomerLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-stone-100">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-stone-800 shadow-lg">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2">
                            <Icon name="coffee" size="xl" className="text-amber-500" />
                            <span className="text-xl font-bold text-white">Coffee Shop</span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex md:items-center md:gap-1">
                            {customerMenuItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${isActive
                                            ? 'bg-amber-700 text-white'
                                            : 'text-stone-300 hover:bg-stone-700 hover:text-white'
                                            }`}
                                    >
                                        <Icon name={item.icon} size="md" className={isActive ? 'text-white' : 'text-stone-400'} />
                                        <span>{item.name}</span>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Home Link */}
                        <Link
                            href="/"
                            className="flex items-center gap-1 rounded-lg bg-amber-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-800"
                        >
                            <Icon name="arrowLeft" size="md" className="text-white" />
                            <span>Home</span>
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className="border-t border-stone-700 md:hidden">
                    <div className="flex overflow-x-auto px-2 py-2">
                        {customerMenuItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex flex-shrink-0 items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold ${isActive
                                        ? 'bg-amber-700 text-white'
                                        : 'text-stone-300'
                                        }`}
                                >
                                    <Icon name={item.icon} size="sm" className={isActive ? 'text-white' : 'text-stone-400'} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-stone-800 py-6 text-white">
                <div className="mx-auto max-w-7xl px-4 text-center">
                    <p className="text-sm text-stone-400">© 2026 Coffee Shop. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
