'use client';

import { useState, useEffect } from 'react';
import { lokasiAPI } from '@/lib/api';
import { Lokasi, StrapiResponse } from '@/lib/types';
import Icon from '@/components/ui/Icon';

export default function CustomerLokasiPage() {
    const [lokasis, setLokasis] = useState<Lokasi[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLokasis();
    }, []);

    const fetchLokasis = async () => {
        try {
            const response = await lokasiAPI.getAll() as StrapiResponse<Lokasi>;
            setLokasis(response.data);
        } catch (error) {
            console.error('Error fetching lokasis:', error);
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
                <h1 className="text-3xl font-bold text-stone-800">Lokasi Kami</h1>
                <p className="text-stone-600">Temukan coffee shop terdekat dengan Anda</p>
            </div>

            {lokasis.length === 0 ? (
                <div className="rounded-2xl bg-white py-12 text-center shadow border border-stone-200">
                    <div className="mb-4 flex justify-center">
                        <Icon name="location" size="6xl" className="text-stone-400" />
                    </div>
                    <p className="text-stone-600">Belum ada data lokasi</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {lokasis.map((lokasi) => (
                        <div key={lokasi.id} className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200 transition-all hover:shadow-xl">
                            {/* Map Placeholder */}
                            <div className="relative h-48 bg-gradient-to-br from-stone-700 to-stone-800">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <div className="flex justify-center">
                                            <Icon name="location" size="6xl" className="text-red-400" />
                                        </div>
                                        <p className="mt-2 font-semibold">{lokasi.kota}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="mb-4 flex items-center gap-2">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                                        <Icon name="store" size="lg" className="text-amber-700" />
                                    </span>
                                    <span className="text-sm font-semibold text-stone-600">ID: {lokasi.id_lokasi}</span>
                                </div>

                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm font-semibold text-amber-700">Alamat</p>
                                        <p className="text-stone-800">{lokasi.alamat || '-'}</p>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-amber-700">Kota</p>
                                            <p className="text-stone-800">{lokasi.kota || '-'}</p>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-amber-700">Provinsi</p>
                                            <p className="text-stone-800">{lokasi.povinsi || '-'}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action */}
                                <div className="mt-4 pt-4 border-t border-stone-200">
                                    <a
                                        href={`https://maps.google.com/?q=${encodeURIComponent(`${lokasi.alamat}, ${lokasi.kota}, ${lokasi.povinsi}`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-700 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                                    >
                                        <Icon name="map" size="md" className="text-white" />
                                        <span>Buka di Google Maps</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
