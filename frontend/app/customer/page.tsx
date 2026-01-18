'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { menuAPI, formatRupiah, getStrapiImageUrl } from '@/lib/api';
import { Menu, StrapiResponse } from '@/lib/types';
import Icon from '@/components/ui/Icon';

export default function CustomerHomePage() {
    const [featuredMenus, setFeaturedMenus] = useState<Menu[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeaturedMenus();
    }, []);

    const fetchFeaturedMenus = async () => {
        try {
            const response = await menuAPI.getAll() as StrapiResponse<Menu>;
            const available = response.data.filter(m => m.status_menu === 'tersedia').slice(0, 4);
            setFeaturedMenus(available);
        } catch (error) {
            console.error('Error fetching menus:', error);
        } finally {
            setLoading(false);
        }
    };

    const getMenuIcon = (kategori: string) => {
        switch (kategori) {
            case 'coffee':
                return <Icon name="coffee" size="5xl" className="text-amber-700" />;
            case 'non_coffee':
                return <Icon name="cup" size="5xl" className="text-blue-600" />;
            default:
                return <Icon name="snack" size="5xl" className="text-green-600" />;
        }
    };

    const getMenuImageUrl = (menu: Menu): string | null => {
        if (menu.coffe?.url) {
            return getStrapiImageUrl(menu.coffe.url);
        }
        return null;
    };

    return (
        <div>
            {/* Hero Section */}
            <div className="mb-12 overflow-hidden rounded-3xl bg-gradient-to-r from-stone-800 to-stone-900 p-8 text-white shadow-2xl md:p-12">
                <div className="flex flex-col items-center text-center md:flex-row md:text-left">
                    <div className="flex-1">
                        <h1 className="mb-4 text-4xl font-bold md:text-5xl flex items-center gap-3 justify-center md:justify-start">
                            Selamat Datang! <Icon name="coffee" size="4xl" className="text-amber-500" />
                        </h1>
                        <p className="mb-6 text-lg text-stone-300">
                            Nikmati pengalaman kopi terbaik di coffee shop kami.
                            Tersedia berbagai pilihan kopi, minuman segar, dan snack lezat.
                        </p>
                        <Link
                            href="/customer/menu"
                            className="inline-flex items-center gap-2 rounded-full bg-amber-700 px-6 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-amber-800 hover:shadow-xl"
                        >
                            <span>Pesan Sekarang</span>
                            <Icon name="arrowRight" size="md" className="text-white" />
                        </Link>
                    </div>
                    <div className="mt-8 md:ml-8 md:mt-0">
                        <Icon name="coffee" size="9xl" className="text-amber-500" />
                    </div>
                </div>
            </div>

            {/* Quick Links */}
            <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
                <Link href="/customer/menu" className="group overflow-hidden rounded-2xl bg-white p-6 text-center shadow-lg border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="mb-3 flex justify-center transition-transform group-hover:scale-110">
                        <Icon name="coffee" size="4xl" className="text-amber-700" />
                    </div>
                    <h3 className="font-bold text-stone-800">Menu & Pesan</h3>
                    <p className="text-sm text-stone-600">Pesan minuman favorit</p>
                </Link>
                <Link href="/customer/profile" className="group overflow-hidden rounded-2xl bg-white p-6 text-center shadow-lg border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="mb-3 flex justify-center transition-transform group-hover:scale-110">
                        <Icon name="store" size="4xl" className="text-purple-600" />
                    </div>
                    <h3 className="font-bold text-stone-800">Profile</h3>
                    <p className="text-sm text-stone-600">Info coffee shop</p>
                </Link>
                <Link href="/customer/lokasi" className="group overflow-hidden rounded-2xl bg-white p-6 text-center shadow-lg border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="mb-3 flex justify-center transition-transform group-hover:scale-110">
                        <Icon name="location" size="4xl" className="text-red-600" />
                    </div>
                    <h3 className="font-bold text-stone-800">Lokasi</h3>
                    <p className="text-sm text-stone-600">Temukan kami</p>
                </Link>
                <Link href="/customer/operasional" className="group overflow-hidden rounded-2xl bg-white p-6 text-center shadow-lg border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="mb-3 flex justify-center transition-transform group-hover:scale-110">
                        <Icon name="clock" size="4xl" className="text-emerald-600" />
                    </div>
                    <h3 className="font-bold text-stone-800">Jam Buka</h3>
                    <p className="text-sm text-stone-600">Jadwal operasional</p>
                </Link>
            </div>

            {/* Featured Menu */}
            <div className="mb-8">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-stone-800">Menu Unggulan</h2>
                    <Link href="/customer/menu" className="font-semibold text-amber-700 hover:text-amber-800 flex items-center gap-1">
                        Lihat Semua <Icon name="arrowRight" size="md" className="text-amber-700" />
                    </Link>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-amber-700 border-t-transparent"></div>
                    </div>
                ) : featuredMenus.length === 0 ? (
                    <div className="rounded-2xl bg-white py-12 text-center shadow border border-stone-200">
                        <p className="text-stone-600">Belum ada menu tersedia</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {featuredMenus.map((menu) => (
                            <div
                                key={menu.id}
                                className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200 transition-all hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="h-32 bg-gradient-to-br from-stone-200 to-stone-300 overflow-hidden">
                                    {getMenuImageUrl(menu) ? (
                                        <img
                                            src={getMenuImageUrl(menu)!}
                                            alt={menu.nama_menu}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center">
                                            {getMenuIcon(menu.kategori)}
                                        </div>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h3 className="mb-1 font-bold text-stone-800">{menu.nama_menu}</h3>
                                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${menu.kategori === 'coffee' ? 'bg-amber-100 text-amber-700' :
                                        menu.kategori === 'non_coffee' ? 'bg-blue-100 text-blue-700' :
                                            'bg-green-100 text-green-700'
                                        }`}>
                                        {menu.kategori === 'non_coffee' ? 'Non Coffee' : menu.kategori}
                                    </span>
                                    <p className="mt-2 text-lg font-bold text-amber-700">{formatRupiah(menu.harga)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
