'use client';

import { useState, useEffect } from 'react';
import StatCard from '@/components/ui/StatCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Icon from '@/components/ui/Icon';
import { menuAPI, karyawanAPI, transaksiAPI, coffeShopAPI } from '@/lib/api';
import { StrapiResponse, Menu, Karyawan, Transaksi, CoffeShop } from '@/lib/types';
import { formatRupiah, formatTanggal } from '@/lib/api';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalMenu: 0,
        totalKaryawan: 0,
        totalTransaksi: 0,
        totalCoffeShop: 0,
        totalPendapatan: 0,
    });
    const [recentTransaksi, setRecentTransaksi] = useState<Transaksi[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [menuRes, karyawanRes, transaksiRes, coffeShopRes] = await Promise.all([
                menuAPI.getAll() as Promise<StrapiResponse<Menu>>,
                karyawanAPI.getAll() as Promise<StrapiResponse<Karyawan>>,
                transaksiAPI.getAll() as Promise<StrapiResponse<Transaksi>>,
                coffeShopAPI.getAll() as Promise<StrapiResponse<CoffeShop>>,
            ]);

            const totalPendapatan = transaksiRes.data
                .filter(t => t.status_transaksi === 'selesai')
                .reduce((acc, t) => acc + (t.total_harga || 0), 0);

            setStats({
                totalMenu: menuRes.data.length,
                totalKaryawan: karyawanRes.data.length,
                totalTransaksi: transaksiRes.data.length,
                totalCoffeShop: coffeShopRes.data.length,
                totalPendapatan,
            });

            setRecentTransaksi(transaksiRes.data.slice(0, 5));
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <LoadingSpinner message="Memuat dashboard..." />;
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-stone-800">Dashboard Admin</h1>
                <p className="text-stone-600">Selamat datang di panel admin Coffee Shop</p>
            </div>

            {/* Stats Cards */}
            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Total Menu" value={stats.totalMenu} icon="coffee" color="brown" />
                <StatCard title="Total Karyawan" value={stats.totalKaryawan} icon="users" color="blue" />
                <StatCard title="Total Transaksi" value={stats.totalTransaksi} icon="creditCard" color="green" />
                <StatCard title="Coffee Shop" value={stats.totalCoffeShop} icon="store" color="purple" />
            </div>

            {/* Total Pendapatan */}
            <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-6 text-white shadow-xl">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-emerald-100">Total Pendapatan</p>
                        <p className="text-3xl font-bold">{formatRupiah(stats.totalPendapatan)}</p>
                    </div>
                    <Icon name="money" size="5xl" className="text-white" />
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="rounded-2xl bg-white p-6 shadow-lg border border-stone-200">
                <h2 className="mb-4 text-xl font-bold text-stone-800">Transaksi Terbaru</h2>
                {recentTransaksi.length === 0 ? (
                    <p className="text-stone-500">Belum ada transaksi</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-stone-200">
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-stone-600">ID</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-stone-600">Pelanggan</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-stone-600">Tanggal</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-stone-600">Total</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-stone-600">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentTransaksi.map((transaksi) => (
                                    <tr key={transaksi.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-4 py-3 text-sm font-semibold text-stone-800">{transaksi.id_transaksi}</td>
                                        <td className="px-4 py-3 text-sm text-stone-700">{transaksi.nama_pelanggan || '-'}</td>
                                        <td className="px-4 py-3 text-sm text-stone-700">{formatTanggal(transaksi.tanggal)}</td>
                                        <td className="px-4 py-3 text-sm font-semibold text-amber-700">{formatRupiah(transaksi.total_harga)}</td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${transaksi.status_transaksi === 'selesai'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : 'bg-red-100 text-red-700'
                                                }`}>
                                                {transaksi.status_transaksi}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
