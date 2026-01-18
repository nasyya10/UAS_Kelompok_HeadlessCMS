'use client';

import { useState, useEffect } from 'react';

// Interface untuk data menu dari Strapi
interface Menu {
    id: number;
    documentId: string;
    id_menu: string;
    nama_menu: string;
    menu: string;
    kategori: 'coffee' | 'non_coffee' | 'snack';
    harga: number;
    status_menu: 'tersedia' | 'habis';
}

interface StrapiResponse {
    data: Menu[];
    meta: {
        pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
    };
}

export default function MenuPage() {
    const [menus, setMenus] = useState<Menu[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filterKategori, setFilterKategori] = useState<string>('all');

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:1337/api/meenus');

            if (!response.ok) {
                throw new Error('Gagal mengambil data menu');
            }

            const data: StrapiResponse = await response.json();
            setMenus(data.data);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
        } finally {
            setLoading(false);
        }
    };

    // Filter menu berdasarkan kategori
    const filteredMenus = filterKategori === 'all'
        ? menus
        : menus.filter(menu => menu.kategori === filterKategori);

    // Format harga ke Rupiah
    const formatRupiah = (harga: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(harga);
    };

    // Warna badge untuk kategori
    const getKategoriBadgeColor = (kategori: string) => {
        switch (kategori) {
            case 'coffee':
                return 'bg-amber-100 text-amber-800';
            case 'non_coffee':
                return 'bg-blue-100 text-blue-800';
            case 'snack':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    // Warna badge untuk status
    const getStatusBadgeColor = (status: string) => {
        return status === 'tersedia'
            ? 'bg-emerald-100 text-emerald-800'
            : 'bg-red-100 text-red-800';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
                    <p className="mt-4 text-lg text-amber-800 font-medium">Memuat menu...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
                <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md">
                    <div className="text-red-500 text-5xl mb-4">⚠️</div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Terjadi Kesalahan</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={fetchMenus}
                        className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
                    >
                        Coba Lagi
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
                        ☕ Menu Coffee Shop
                    </h1>
                    <p className="text-lg text-amber-700">
                        Temukan minuman dan makanan favorit Anda
                    </p>
                </div>

                {/* Filter Kategori */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {['all', 'coffee', 'non_coffee', 'snack'].map((kategori) => (
                        <button
                            key={kategori}
                            onClick={() => setFilterKategori(kategori)}
                            className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${filterKategori === kategori
                                    ? 'bg-amber-600 text-white shadow-lg scale-105'
                                    : 'bg-white text-amber-800 hover:bg-amber-100 shadow'
                                }`}
                        >
                            {kategori === 'all' ? 'Semua' :
                                kategori === 'non_coffee' ? 'Non Coffee' :
                                    kategori.charAt(0).toUpperCase() + kategori.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                {filteredMenus.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🍽️</div>
                        <p className="text-xl text-gray-600">Tidak ada menu untuk kategori ini</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredMenus.map((menu) => (
                            <div
                                key={menu.id}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                            >
                                {/* Gambar Placeholder */}
                                <div className="h-48 bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center">
                                    <span className="text-6xl">
                                        {menu.kategori === 'coffee' ? '☕' :
                                            menu.kategori === 'non_coffee' ? '🥤' : '🍪'}
                                    </span>
                                </div>

                                {/* Konten */}
                                <div className="p-5">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-lg font-bold text-gray-800 leading-tight">
                                            {menu.nama_menu || menu.menu}
                                        </h3>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(menu.status_menu)}`}>
                                            {menu.status_menu === 'tersedia' ? 'Tersedia' : 'Habis'}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 mb-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getKategoriBadgeColor(menu.kategori)}`}>
                                            {menu.kategori === 'non_coffee' ? 'Non Coffee' :
                                                menu.kategori?.charAt(0).toUpperCase() + menu.kategori?.slice(1)}
                                        </span>
                                        <span className="text-xs text-gray-500">ID: {menu.id_menu}</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                        <span className="text-xl font-bold text-amber-600">
                                            {formatRupiah(menu.harga)}
                                        </span>
                                        <button
                                            disabled={menu.status_menu === 'habis'}
                                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${menu.status_menu === 'tersedia'
                                                    ? 'bg-amber-500 text-white hover:bg-amber-600'
                                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                }`}
                                        >
                                            {menu.status_menu === 'tersedia' ? 'Pesan' : 'Habis'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Summary */}
                <div className="mt-12 text-center text-amber-800">
                    <p>Menampilkan {filteredMenus.length} dari {menus.length} menu</p>
                </div>
            </div>
        </div>
    );
}
