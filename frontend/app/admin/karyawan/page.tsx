'use client';

import { useState, useEffect } from 'react';
import { karyawanAPI } from '@/lib/api';
import { Karyawan, StrapiResponse } from '@/lib/types';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';

export default function AdminKaryawanPage() {
    const [karyawans, setKaryawans] = useState<Karyawan[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingKaryawan, setEditingKaryawan] = useState<Karyawan | null>(null);
    const [formData, setFormData] = useState({
        id_karyawan: '',
        nama_karyawan: '',
        jabatan: 'barista' as 'barista' | 'kasir' | 'dapur' | 'media' | 'supervisor',
        status_karyawan: 'aktif' as 'aktif' | 'nonaktif',
        sesi_kerja: 'pagi' as 'pagi' | 'malam' | 'sore',
    });

    useEffect(() => {
        fetchKaryawans();
    }, []);

    const fetchKaryawans = async () => {
        try {
            const response = await karyawanAPI.getAll() as StrapiResponse<Karyawan>;
            setKaryawans(response.data);
        } catch (error) {
            console.error('Error fetching karyawans:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingKaryawan) {
                await karyawanAPI.update(editingKaryawan.documentId, formData);
            } else {
                await karyawanAPI.create(formData);
            }
            fetchKaryawans();
            closeModal();
        } catch (error) {
            console.error('Error saving karyawan:', error);
            alert('Gagal menyimpan data.');
        }
    };

    const handleDelete = async (documentId: string) => {
        if (!confirm('Yakin ingin menghapus karyawan ini?')) return;
        try {
            await karyawanAPI.delete(documentId);
            fetchKaryawans();
        } catch (error) {
            console.error('Error deleting karyawan:', error);
            alert('Gagal menghapus data.');
        }
    };

    const openModal = (karyawan?: Karyawan) => {
        if (karyawan) {
            setEditingKaryawan(karyawan);
            setFormData({
                id_karyawan: karyawan.id_karyawan || '',
                nama_karyawan: karyawan.nama_karyawan || '',
                jabatan: karyawan.jabatan || 'barista',
                status_karyawan: karyawan.status_karyawan || 'aktif',
                sesi_kerja: karyawan.sesi_kerja || 'pagi',
            });
        } else {
            setEditingKaryawan(null);
            setFormData({
                id_karyawan: '',
                nama_karyawan: '',
                jabatan: 'barista',
                status_karyawan: 'aktif',
                sesi_kerja: 'pagi',
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingKaryawan(null);
    };

    const getJabatanBadge = (jabatan: string) => {
        const colors: Record<string, string> = {
            barista: 'bg-amber-100 text-amber-700',
            kasir: 'bg-blue-100 text-blue-700',
            dapur: 'bg-green-100 text-green-700',
            media: 'bg-purple-100 text-purple-700',
            supervisor: 'bg-red-100 text-red-700',
        };
        return colors[jabatan] || 'bg-stone-100 text-stone-700';
    };

    if (loading) {
        return <LoadingSpinner message="Memuat data karyawan..." />;
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800">Manajemen Karyawan</h1>
                    <p className="text-stone-600">Kelola data karyawan coffee shop</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                >
                    <span>+</span>
                    <span>Tambah Karyawan</span>
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-stone-100">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">ID</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Nama</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Jabatan</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Sesi Kerja</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Status</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {karyawans.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-stone-500">
                                        Belum ada data karyawan
                                    </td>
                                </tr>
                            ) : (
                                karyawans.map((karyawan) => (
                                    <tr key={karyawan.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-6 py-4 text-sm font-semibold text-stone-800">{karyawan.id_karyawan}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{karyawan.nama_karyawan}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold capitalize ${getJabatanBadge(karyawan.jabatan)}`}>
                                                {karyawan.jabatan}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-stone-700 capitalize">{karyawan.sesi_kerja}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${karyawan.status_karyawan === 'aktif' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {karyawan.status_karyawan}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => openModal(karyawan)}
                                                    className="rounded bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-200"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(karyawan.documentId)}
                                                    className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-200"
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

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingKaryawan ? 'Edit Karyawan' : 'Tambah Karyawan'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">ID Karyawan</label>
                        <input
                            type="text"
                            value={formData.id_karyawan}
                            onChange={(e) => setFormData({ ...formData, id_karyawan: e.target.value })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none"
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Nama Karyawan</label>
                        <input
                            type="text"
                            value={formData.nama_karyawan}
                            onChange={(e) => setFormData({ ...formData, nama_karyawan: e.target.value })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none"
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Jabatan</label>
                        <select
                            value={formData.jabatan}
                            onChange={(e) => setFormData({ ...formData, jabatan: e.target.value as typeof formData.jabatan })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none"
                        >
                            <option value="barista">Barista</option>
                            <option value="kasir">Kasir</option>
                            <option value="dapur">Dapur</option>
                            <option value="media">Media</option>
                            <option value="supervisor">Supervisor</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Sesi Kerja</label>
                        <select
                            value={formData.sesi_kerja}
                            onChange={(e) => setFormData({ ...formData, sesi_kerja: e.target.value as typeof formData.sesi_kerja })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none"
                        >
                            <option value="pagi">Pagi</option>
                            <option value="sore">Sore</option>
                            <option value="malam">Malam</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Status</label>
                        <select
                            value={formData.status_karyawan}
                            onChange={(e) => setFormData({ ...formData, status_karyawan: e.target.value as typeof formData.status_karyawan })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none"
                        >
                            <option value="aktif">Aktif</option>
                            <option value="nonaktif">Non Aktif</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="submit" className="flex-1 rounded-lg bg-amber-700 py-2 font-semibold text-white hover:bg-amber-800">
                            {editingKaryawan ? 'Update' : 'Simpan'}
                        </button>
                        <button type="button" onClick={closeModal} className="flex-1 rounded-lg bg-stone-200 py-2 font-semibold text-stone-700 hover:bg-stone-300">
                            Batal
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
