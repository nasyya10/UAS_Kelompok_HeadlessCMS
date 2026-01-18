'use client';

import { useState, useEffect } from 'react';
import { operasionalAPI } from '@/lib/api';
import { Operasional, StrapiResponse } from '@/lib/types';
import { formatWaktu } from '@/lib/api';
import Icon from '@/components/ui/Icon';

export default function CustomerOperasionalPage() {
    const [operasionals, setOperasionals] = useState<Operasional[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOperasionals();
    }, []);

    const fetchOperasionals = async () => {
        try {
            const response = await operasionalAPI.getAll() as StrapiResponse<Operasional>;
            setOperasionals(response.data);
        } catch (error) {
            console.error('Error fetching operasionals:', error);
        } finally {
            setLoading(false);
        }
    };

    const isCurrentlyOpen = (jamBuka: string, jamTutup: string) => {
        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();

        const [bukaHour, bukaMin] = (jamBuka || '00:00').split(':').map(Number);
        const [tutupHour, tutupMin] = (jamTutup || '00:00').split(':').map(Number);

        const openTime = bukaHour * 60 + bukaMin;
        const closeTime = tutupHour * 60 + tutupMin;

        return currentTime >= openTime && currentTime <= closeTime;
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
                <h1 className="text-3xl font-bold text-stone-800">Jam Operasional</h1>
                <p className="text-stone-600">Jadwal buka coffee shop kami</p>
            </div>

            {operasionals.length === 0 ? (
                <div className="rounded-2xl bg-white py-12 text-center shadow border border-stone-200">
                    <div className="mb-4 flex justify-center">
                        <Icon name="clock" size="6xl" className="text-stone-400" />
                    </div>
                    <p className="text-stone-600">Belum ada data jam operasional</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {operasionals.map((op) => {
                        const isOpen = isCurrentlyOpen(op.jam_buka, op.jam_tutup);

                        return (
                            <div key={op.id} className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                                {/* Status Header */}
                                <div className={`p-4 ${isOpen ? 'bg-emerald-600' : 'bg-stone-500'}`}>
                                    <div className="flex items-center justify-between text-white">
                                        <span className="flex items-center gap-2">
                                            <Icon name="clock" size="xl" className="text-white" />
                                            <span className="font-bold">{op.id_operasional}</span>
                                        </span>
                                        <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-bold">
                                            {isOpen ? 'BUKA' : 'TUTUP'}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="mb-6 flex items-center justify-center gap-4">
                                        <div className="text-center">
                                            <p className="text-sm font-semibold text-stone-600">Buka</p>
                                            <p className="text-3xl font-bold text-amber-700">{formatWaktu(op.jam_buka)}</p>
                                        </div>
                                        <div className="flex items-center">
                                            <Icon name="arrowRight" size="xl" className="text-stone-400" />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm font-semibold text-stone-600">Tutup</p>
                                            <p className="text-3xl font-bold text-amber-700">{formatWaktu(op.jam_tutup)}</p>
                                        </div>
                                    </div>

                                    {op.hari_buka && (
                                        <div className="rounded-lg bg-stone-100 p-3 text-center">
                                            <p className="text-sm font-semibold text-amber-700">Hari Buka</p>
                                            <p className="font-semibold text-stone-800">{op.hari_buka}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Info Card */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-stone-100 to-stone-200 p-6 border border-stone-300">
                <div className="flex items-start gap-4">
                    <Icon name="info" size="3xl" className="text-amber-700" />
                    <div>
                        <h3 className="font-bold text-stone-800">Informasi</h3>
                        <p className="text-stone-700">
                            Jadwal operasional dapat berubah sewaktu-waktu. Hubungi kami untuk informasi lebih lanjut.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
