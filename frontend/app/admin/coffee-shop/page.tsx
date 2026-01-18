'use client';

import { useState, useEffect } from 'react';
import { coffeShopAPI } from '@/lib/api';
import { CoffeShop, StrapiResponse } from '@/lib/types';
import { formatTanggal } from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';

export default function AdminCoffeeShopPage() {
    const [shops, setShops] = useState<CoffeShop[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingShop, setEditingShop] = useState<CoffeShop | null>(null);
    const [formData, setFormData] = useState({
        id_coffe_shop: '',
        nama_coffeshop: '',
        brand: '',
        tahun_berdiri: '',
        status_usaha: 'aktif' as 'aktif' | 'tidak aktif',
    });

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingShop) {
                await coffeShopAPI.update(editingShop.documentId, formData);
            } else {
                await coffeShopAPI.create(formData);
            }
            fetchShops();
            closeModal();
        } catch (error) {
            console.error('Error saving coffee shop:', error);
            alert('Gagal menyimpan data.');
        }
    };

    const handleDelete = async (documentId: string) => {
        if (!confirm('Yakin ingin menghapus coffee shop ini?')) return;
        try {
            await coffeShopAPI.delete(documentId);
            fetchShops();
        } catch (error) {
            console.error('Error deleting coffee shop:', error);
            alert('Gagal menghapus data.');
        }
    };

    const openModal = (shop?: CoffeShop) => {
        if (shop) {
            setEditingShop(shop);
            setFormData({
                id_coffe_shop: shop.id_coffe_shop || '',
                nama_coffeshop: shop.nama_coffeshop || '',
                brand: shop.brand || '',
                tahun_berdiri: shop.tahun_berdiri || '',
                status_usaha: (shop.status_usaha || 'aktif') as 'aktif' | 'tidak aktif',
            });
        } else {
            setEditingShop(null);
            setFormData({ id_coffe_shop: '', nama_coffeshop: '', brand: '', tahun_berdiri: '', status_usaha: 'aktif' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingShop(null);
    };

    if (loading) {
        return <LoadingSpinner message="Memuat data coffee shop..." />;
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800">Manajemen Coffee Shop</h1>
                    <p className="text-stone-600">Kelola data coffee shop</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                >
                    <span>+</span>
                    <span>Tambah Coffee Shop</span>
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-stone-100">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">ID</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Nama</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Brand</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Tahun Berdiri</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Status</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shops.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-stone-500">Belum ada data coffee shop</td>
                                </tr>
                            ) : (
                                shops.map((shop) => (
                                    <tr key={shop.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-6 py-4 text-sm font-semibold text-stone-800">{shop.id_coffe_shop}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{shop.nama_coffeshop}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{shop.brand}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{formatTanggal(shop.tahun_berdiri)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${shop.status_usaha === 'aktif' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {shop.status_usaha}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => openModal(shop)} className="rounded bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-200">Edit</button>
                                                <button onClick={() => handleDelete(shop.documentId)} className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-200">Hapus</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingShop ? 'Edit Coffee Shop' : 'Tambah Coffee Shop'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">ID Coffee Shop</label>
                        <input type="text" value={formData.id_coffe_shop} onChange={(e) => setFormData({ ...formData, id_coffe_shop: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Nama Coffee Shop</label>
                        <input type="text" value={formData.nama_coffeshop} onChange={(e) => setFormData({ ...formData, nama_coffeshop: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Brand</label>
                        <input type="text" value={formData.brand} onChange={(e) => setFormData({ ...formData, brand: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Tahun Berdiri</label>
                        <input type="date" value={formData.tahun_berdiri} onChange={(e) => setFormData({ ...formData, tahun_berdiri: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Status</label>
                        <select value={formData.status_usaha} onChange={(e) => setFormData({ ...formData, status_usaha: e.target.value as typeof formData.status_usaha })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none">
                            <option value="aktif">Aktif</option>
                            <option value="tidak aktif">Tidak Aktif</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="submit" className="flex-1 rounded-lg bg-amber-700 py-2 font-semibold text-white hover:bg-amber-800">{editingShop ? 'Update' : 'Simpan'}</button>
                        <button type="button" onClick={closeModal} className="flex-1 rounded-lg bg-stone-200 py-2 font-semibold text-stone-700 hover:bg-stone-300">Batal</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
