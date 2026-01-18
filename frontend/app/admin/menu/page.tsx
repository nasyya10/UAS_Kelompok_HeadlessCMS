'use client';

import { useState, useEffect } from 'react';
import { menuAPI } from '@/lib/api';
import { Menu, StrapiResponse } from '@/lib/types';
import { formatRupiah } from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';

export default function AdminMenuPage() {
    const [menus, setMenus] = useState<Menu[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [editingMenu, setEditingMenu] = useState<Menu | null>(null);
    const [viewingMenu, setViewingMenu] = useState<Menu | null>(null);
    const [formData, setFormData] = useState({
        id_menu: '',
        nama_menu: '',
        kategori: 'coffee' as 'coffee' | 'non_coffee' | 'snack',
        harga: 0,
        status_menu: 'tersedia' as 'tersedia' | 'habis',
        stock_menu: '',
    });

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        try {
            const response = await menuAPI.getAll() as StrapiResponse<Menu>;
            setMenus(response.data);
        } catch (error) {
            console.error('Error fetching menus:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingMenu) {
                await menuAPI.update(editingMenu.documentId, formData);
            } else {
                await menuAPI.create(formData);
            }
            fetchMenus();
            closeModal();
        } catch (error) {
            console.error('Error saving menu:', error);
            alert('Gagal menyimpan data. Pastikan backend Strapi berjalan dan permission sudah diset.');
        }
    };

    const handleDelete = async (documentId: string) => {
        if (!confirm('Yakin ingin menghapus menu ini?')) return;
        try {
            await menuAPI.delete(documentId);
            fetchMenus();
        } catch (error) {
            console.error('Error deleting menu:', error);
            alert('Gagal menghapus data.');
        }
    };

    const openModal = (menu?: Menu) => {
        if (menu) {
            setEditingMenu(menu);
            setFormData({
                id_menu: menu.id_menu || '',
                nama_menu: menu.nama_menu || '',
                kategori: menu.kategori || 'coffee',
                harga: menu.harga || 0,
                status_menu: menu.status_menu || 'tersedia',
                stock_menu: menu.stock_menu || '',
            });
        } else {
            setEditingMenu(null);
            setFormData({
                id_menu: '',
                nama_menu: '',
                kategori: 'coffee',
                harga: 0,
                status_menu: 'tersedia',
                stock_menu: '',
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingMenu(null);
    };

    const viewDetail = (menu: Menu) => {
        setViewingMenu(menu);
        setIsDetailModalOpen(true);
    };

    const closeDetailModal = () => {
        setIsDetailModalOpen(false);
        setViewingMenu(null);
    };

    if (loading) {
        return <LoadingSpinner message="Memuat data menu..." />;
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800">Manajemen Menu</h1>
                    <p className="text-stone-600">Kelola daftar menu coffee shop</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                >
                    <span>+</span>
                    <span>Tambah Menu</span>
                </button>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-stone-100">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">ID Menu</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Nama Menu</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Kategori</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Harga</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Status</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {menus.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-stone-500">
                                        Belum ada data menu
                                    </td>
                                </tr>
                            ) : (
                                menus.map((menu) => (
                                    <tr key={menu.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-6 py-4 text-sm font-semibold text-stone-800">{menu.id_menu}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{menu.nama_menu}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${menu.kategori === 'coffee' ? 'bg-amber-100 text-amber-700' :
                                                menu.kategori === 'non_coffee' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-green-100 text-green-700'
                                                }`}>
                                                {menu.kategori === 'non_coffee' ? 'Non Coffee' :
                                                    menu.kategori?.charAt(0).toUpperCase() + menu.kategori?.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-semibold text-amber-700">{formatRupiah(menu.harga)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${menu.status_menu === 'tersedia' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {menu.status_menu}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => viewDetail(menu)}
                                                    className="rounded bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-200"
                                                >
                                                    Detail
                                                </button>
                                                <button
                                                    onClick={() => openModal(menu)}
                                                    className="rounded bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-200"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(menu.documentId)}
                                                    className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 transition-colors hover:bg-red-200"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Form */}
            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingMenu ? 'Edit Menu' : 'Tambah Menu'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">ID Menu</label>
                        <input
                            type="text"
                            value={formData.id_menu}
                            onChange={(e) => setFormData({ ...formData, id_menu: e.target.value })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Nama Menu</label>
                        <input
                            type="text"
                            value={formData.nama_menu}
                            onChange={(e) => setFormData({ ...formData, nama_menu: e.target.value })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Kategori</label>
                        <select
                            value={formData.kategori}
                            onChange={(e) => setFormData({ ...formData, kategori: e.target.value as 'coffee' | 'non_coffee' | 'snack' })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                        >
                            <option value="coffee">Coffee</option>
                            <option value="non_coffee">Non Coffee</option>
                            <option value="snack">Snack</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Harga</label>
                        <input
                            type="number"
                            value={formData.harga}
                            onChange={(e) => setFormData({ ...formData, harga: Number(e.target.value) })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Status</label>
                        <select
                            value={formData.status_menu}
                            onChange={(e) => setFormData({ ...formData, status_menu: e.target.value as 'tersedia' | 'habis' })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                        >
                            <option value="tersedia">Tersedia</option>
                            <option value="habis">Habis</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Stock Menu</label>
                        <input
                            type="text"
                            value={formData.stock_menu}
                            onChange={(e) => setFormData({ ...formData, stock_menu: e.target.value })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                            placeholder="Masukkan jumlah stock"
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            className="flex-1 rounded-lg bg-amber-700 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                        >
                            {editingMenu ? 'Update' : 'Simpan'}
                        </button>
                        <button
                            type="button"
                            onClick={closeModal}
                            className="flex-1 rounded-lg bg-stone-200 py-2 font-semibold text-stone-700 transition-colors hover:bg-stone-300"
                        >
                            Batal
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Detail Modal */}
            <Modal
                isOpen={isDetailModalOpen}
                onClose={closeDetailModal}
                title="Detail Menu"
            >
                {viewingMenu && (
                    <div className="space-y-4">
                        {/* ID Menu */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">ID Menu</p>
                            <p className="text-lg font-bold text-stone-800">{viewingMenu.id_menu}</p>
                        </div>

                        {/* Nama Menu */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Nama Menu</p>
                            <p className="text-lg font-bold text-stone-800">{viewingMenu.nama_menu}</p>
                        </div>

                        {/* Kategori */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Kategori</p>
                            <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold mt-1 ${viewingMenu.kategori === 'coffee' ? 'bg-amber-100 text-amber-700' :
                                viewingMenu.kategori === 'non_coffee' ? 'bg-blue-100 text-blue-700' :
                                    'bg-green-100 text-green-700'
                                }`}>
                                {viewingMenu.kategori === 'non_coffee' ? 'Non Coffee' :
                                    viewingMenu.kategori?.charAt(0).toUpperCase() + viewingMenu.kategori?.slice(1)}
                            </span>
                        </div>

                        {/* Harga */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Harga</p>
                            <p className="text-lg font-bold text-amber-700">{formatRupiah(viewingMenu.harga)}</p>
                        </div>

                        {/* Status Menu */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Status Menu</p>
                            <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold mt-1 ${viewingMenu.status_menu === 'tersedia' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                }`}>
                                {viewingMenu.status_menu}
                            </span>
                        </div>

                        {/* Stock Menu */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Stock Menu</p>
                            <p className={`text-lg font-bold ${viewingMenu.stock_menu ? (
                                parseInt(viewingMenu.stock_menu) > 10 ? 'text-emerald-700' :
                                    parseInt(viewingMenu.stock_menu) > 0 ? 'text-amber-700' : 'text-red-700'
                            ) : 'text-stone-500'
                                }`}>
                                {viewingMenu.stock_menu ? `${viewingMenu.stock_menu} item` : 'Tidak tersedia'}
                            </p>
                        </div>

                        {/* Document ID */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Document ID</p>
                            <p className="text-sm font-mono text-stone-700 break-all">{viewingMenu.documentId}</p>
                        </div>

                        {/* Strapi ID */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Strapi ID</p>
                            <p className="text-sm font-bold text-stone-700">{viewingMenu.id}</p>
                        </div>

                        {/* Created At */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Dibuat Pada</p>
                            <p className="text-sm text-stone-700">{new Date(viewingMenu.createdAt).toLocaleString('id-ID', {
                                dateStyle: 'full',
                                timeStyle: 'medium'
                            })}</p>
                        </div>

                        {/* Updated At */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Diperbarui Pada</p>
                            <p className="text-sm text-stone-700">{new Date(viewingMenu.updatedAt).toLocaleString('id-ID', {
                                dateStyle: 'full',
                                timeStyle: 'medium'
                            })}</p>
                        </div>

                        {/* Published At */}
                        <div className="rounded-lg bg-stone-50 p-4">
                            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Dipublikasikan Pada</p>
                            <p className="text-sm text-stone-700">{new Date(viewingMenu.publishedAt).toLocaleString('id-ID', {
                                dateStyle: 'full',
                                timeStyle: 'medium'
                            })}</p>
                        </div>

                        {/* Close Button */}
                        <div className="pt-4">
                            <button
                                onClick={closeDetailModal}
                                className="w-full rounded-lg bg-stone-200 py-2 font-semibold text-stone-700 transition-colors hover:bg-stone-300"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
