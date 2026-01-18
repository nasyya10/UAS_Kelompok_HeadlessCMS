'use client';

import { useState, useEffect } from 'react';
import { transaksiAPI, formatRupiah, formatTanggal, getStrapiImageUrl } from '@/lib/api';
import { Transaksi, Menu, StrapiResponse } from '@/lib/types';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';
import Icon from '@/components/ui/Icon';

export default function AdminTransaksiPage() {
    const [transaksis, setTransaksis] = useState<Transaksi[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [selectedTransaksi, setSelectedTransaksi] = useState<Transaksi | null>(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    useEffect(() => {
        fetchTransaksis();
    }, []);

    const fetchTransaksis = async () => {
        try {
            const response = await transaksiAPI.getAll() as StrapiResponse<Transaksi>;
            console.log('Transaksi data:', response.data);
            setTransaksis(response.data);
        } catch (error) {
            console.error('Error fetching transaksis:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredTransaksis = filterStatus === 'all'
        ? transaksis
        : transaksis.filter(t => t.status_transaksi === filterStatus);

    const getMetodeBadge = (metode: string) => {
        const colors: Record<string, string> = {
            tunai: 'bg-green-100 text-green-700',
            qris: 'bg-blue-100 text-blue-700',
            debit: 'bg-purple-100 text-purple-700',
        };
        return colors[metode] || 'bg-stone-100 text-stone-700';
    };

    const openDetail = (transaksi: Transaksi) => {
        console.log('Selected transaksi menus:', transaksi.menus);
        setSelectedTransaksi(transaksi);
        setIsDetailOpen(true);
    };

    const closeDetail = () => {
        setIsDetailOpen(false);
        setSelectedTransaksi(null);
    };

    const getMenuImageUrl = (menu: Menu): string | null => {
        if (menu.coffe?.url) {
            return getStrapiImageUrl(menu.coffe.url);
        }
        return null;
    };

    if (loading) {
        return <LoadingSpinner message="Memuat data transaksi..." />;
    }

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-stone-800">Manajemen Transaksi</h1>
                <p className="text-stone-600">Lihat dan kelola semua transaksi</p>
            </div>

            {/* Filter */}
            <div className="mb-6 flex gap-3">
                {['all', 'selesai', 'batal'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${filterStatus === status
                            ? 'bg-amber-700 text-white shadow'
                            : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100'
                            }`}
                    >
                        {status === 'all' ? 'Semua' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                ))}
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-stone-100">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">ID Transaksi</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Pelanggan</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Tanggal</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Total</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Metode</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Status</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransaksis.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-stone-500">Belum ada data transaksi</td>
                                </tr>
                            ) : (
                                filteredTransaksis.map((transaksi) => (
                                    <tr key={transaksi.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-6 py-4 text-sm font-semibold text-stone-800">{transaksi.id_transaksi}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{transaksi.nama_pelanggan || '-'}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{formatTanggal(transaksi.tanggal)}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-amber-700">{formatRupiah(transaksi.total_harga)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold uppercase ${getMetodeBadge(transaksi.metode_pembayaran)}`}>
                                                {transaksi.metode_pembayaran}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${transaksi.status_transaksi === 'selesai' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {transaksi.status_transaksi}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => openDetail(transaksi)}
                                                className="flex items-center gap-1 rounded bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-200 transition-colors"
                                            >
                                                <Icon name="info" size="sm" className="text-blue-700" />
                                                Detail
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-white p-4 shadow border border-stone-200">
                    <p className="text-sm font-semibold text-stone-600">Total Transaksi</p>
                    <p className="text-2xl font-bold text-stone-800">{transaksis.length}</p>
                </div>
                <div className="rounded-xl bg-white p-4 shadow border border-stone-200">
                    <p className="text-sm font-semibold text-stone-600">Transaksi Selesai</p>
                    <p className="text-2xl font-bold text-emerald-600">{transaksis.filter(t => t.status_transaksi === 'selesai').length}</p>
                </div>
                <div className="rounded-xl bg-white p-4 shadow border border-stone-200">
                    <p className="text-sm font-semibold text-stone-600">Total Pendapatan</p>
                    <p className="text-2xl font-bold text-amber-700">
                        {formatRupiah(transaksis.filter(t => t.status_transaksi === 'selesai').reduce((acc, t) => acc + (t.total_harga || 0), 0))}
                    </p>
                </div>
            </div>

            {/* Detail Modal */}
            <Modal isOpen={isDetailOpen} onClose={closeDetail} title="Detail Transaksi">
                {selectedTransaksi && (
                    <div className="space-y-4">
                        {/* Transaction Info */}
                        <div className="rounded-lg bg-stone-100 p-4 space-y-2">
                            <div className="flex justify-between">
                                <span className="text-stone-600">ID Transaksi</span>
                                <span className="font-semibold text-stone-800">{selectedTransaksi.id_transaksi}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-stone-600">Pelanggan</span>
                                <span className="font-semibold text-stone-800">{selectedTransaksi.nama_pelanggan || '-'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-stone-600">Tanggal</span>
                                <span className="text-stone-800">{formatTanggal(selectedTransaksi.tanggal)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-stone-600">Metode Pembayaran</span>
                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold uppercase ${getMetodeBadge(selectedTransaksi.metode_pembayaran)}`}>
                                    {selectedTransaksi.metode_pembayaran}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-stone-600">Status</span>
                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${selectedTransaksi.status_transaksi === 'selesai' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                    }`}>
                                    {selectedTransaksi.status_transaksi}
                                </span>
                            </div>
                        </div>

                        {/* Menu Items */}
                        <div>
                            <h4 className="mb-3 font-bold text-stone-800 flex items-center gap-2">
                                <Icon name="coffee" size="md" className="text-amber-700" />
                                Menu yang Dipesan
                            </h4>

                            {selectedTransaksi.menus && selectedTransaksi.menus.length > 0 ? (
                                <div className="space-y-2">
                                    {selectedTransaksi.menus.map((menu: Menu) => (
                                        <div key={menu.id} className="flex items-center gap-3 rounded-lg border border-stone-200 p-3">
                                            {/* Menu Image */}
                                            <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-stone-200">
                                                {getMenuImageUrl(menu) ? (
                                                    <img
                                                        src={getMenuImageUrl(menu)!}
                                                        alt={menu.nama_menu}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center">
                                                        <Icon name="coffee" size="lg" className="text-stone-400" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Menu Info */}
                                            <div className="flex-1">
                                                <p className="font-semibold text-stone-800">{menu.nama_menu}</p>
                                                <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${menu.kategori === 'coffee' ? 'bg-amber-100 text-amber-700' :
                                                        menu.kategori === 'non_coffee' ? 'bg-blue-100 text-blue-700' :
                                                            'bg-green-100 text-green-700'
                                                    }`}>
                                                    {menu.kategori === 'non_coffee' ? 'Non Coffee' : menu.kategori}
                                                </span>
                                            </div>

                                            {/* Price */}
                                            <span className="font-bold text-amber-700">
                                                {formatRupiah(menu.harga)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-lg bg-stone-50 p-4 text-center text-stone-500">
                                    <Icon name="coffee" size="2xl" className="text-stone-400 mx-auto mb-2" />
                                    <p>Tidak ada menu yang terhubung</p>
                                    <p className="text-xs mt-1">Pastikan relasi menu sudah diisi di Strapi</p>
                                </div>
                            )}
                        </div>

                        {/* Total */}
                        <div className="border-t border-stone-200 pt-4">
                            <div className="flex justify-between text-lg font-bold">
                                <span className="text-stone-800">Total Harga</span>
                                <span className="text-amber-700">{formatRupiah(selectedTransaksi.total_harga)}</span>
                            </div>
                        </div>

                        <button
                            onClick={closeDetail}
                            className="w-full rounded-lg bg-amber-700 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                        >
                            Tutup
                        </button>
                    </div>
                )}
            </Modal>
        </div>
    );
}
