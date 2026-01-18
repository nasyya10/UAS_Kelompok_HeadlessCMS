'use client';

import { useState, useEffect } from 'react';
import { coffeShopAPI } from '@/lib/api';
import { CoffeShop, StrapiResponse } from '@/lib/types';
import { formatTanggal } from '@/lib/api';
import Icon from '@/components/ui/Icon';

export default function CustomerProfilePage() {
    const [shops, setShops] = useState<CoffeShop[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchShops();
    }, []);

    const fetchShops = async () => {
        try {
            const response = await coffeShopAPI.getAll() as StrapiResponse<CoffeShop>;
            setShops(response.data);
        } catch (error) {
            console.error('Error fetching coffee shops:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-700 border-t-transparent"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-stone-800">Profile Coffee Shop</h1>
                <p className="text-stone-600">Kenali lebih dekat coffee shop kami</p>
            </div>

            {shops.length === 0 ? (
                <div className="rounded-2xl bg-white py-12 text-center shadow border border-stone-200">
                    <div className="mb-4 flex justify-center">
                        <Icon name="store" size="6xl" className="text-stone-400" />
                    </div>
                    <p className="text-stone-600">Belum ada data coffee shop</p>
                </div>
            ) : (
                <div className="grid gap-8">
                    {shops.map((shop) => (
                        <div key={shop.id} className="overflow-hidden rounded-3xl bg-white shadow-xl border border-stone-200">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-stone-800 to-stone-900 p-8 text-white">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20">
                                        <Icon name="store" size="4xl" className="text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-bold">{shop.nama_coffeshop}</h2>
                                        <p className="text-stone-300">{shop.brand}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="rounded-xl bg-stone-100 p-6">
                                        <div className="mb-2 text-sm font-semibold text-amber-700">ID Coffee Shop</div>
                                        <div className="text-lg font-bold text-stone-800">{shop.id_coffe_shop || '-'}</div>
                                    </div>
                                    <div className="rounded-xl bg-stone-100 p-6">
                                        <div className="mb-2 text-sm font-semibold text-amber-700">Brand</div>
                                        <div className="text-lg font-bold text-stone-800">{shop.brand || '-'}</div>
                                    </div>
                                    <div className="rounded-xl bg-stone-100 p-6">
                                        <div className="mb-2 text-sm font-semibold text-amber-700">Tahun Berdiri</div>
                                        <div className="text-lg font-bold text-stone-800">
                                            {shop.tahun_berdiri ? formatTanggal(shop.tahun_berdiri) : '-'}
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-stone-100 p-6">
                                        <div className="mb-2 text-sm font-semibold text-amber-700">Status Usaha</div>
                                        <div className="flex items-center gap-2">
                                            <span className={`inline-flex h-3 w-3 rounded-full ${shop.status_usaha === 'aktif' ? 'bg-emerald-500' : 'bg-red-500'
                                                }`}></span>
                                            <span className="text-lg font-bold text-stone-800 capitalize">{shop.status_usaha}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
