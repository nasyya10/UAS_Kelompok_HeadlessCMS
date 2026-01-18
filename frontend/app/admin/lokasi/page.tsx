'use client';

import { useState, useEffect } from 'react';
import { lokasiAPI } from '@/lib/api';
import { Lokasi, StrapiResponse } from '@/lib/types';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';

export default function AdminLokasiPage() {
    const [lokasis, setLokasis] = useState<Lokasi[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingLokasi, setEditingLokasi] = useState<Lokasi | null>(null);
    const [formData, setFormData] = useState({
        id_lokasi: '',
        alamat: '',
        kota: '',
        povinsi: '',
    });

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingLokasi) {
                await lokasiAPI.update(editingLokasi.documentId, formData);
            } else {
                await lokasiAPI.create(formData);
            }
            fetchLokasis();
            closeModal();
        } catch (error) {
            console.error('Error saving lokasi:', error);
            alert('Gagal menyimpan data.');
        }
    };

    const handleDelete = async (documentId: string) => {
        if (!confirm('Yakin ingin menghapus lokasi ini?')) return;
        try {
            await lokasiAPI.delete(documentId);
            fetchLokasis();
        } catch (error) {
            console.error('Error deleting lokasi:', error);
            alert('Gagal menghapus data.');
        }
    };

    const openModal = (lokasi?: Lokasi) => {
        if (lokasi) {
            setEditingLokasi(lokasi);
            setFormData({
                id_lokasi: lokasi.id_lokasi || '',
                alamat: lokasi.alamat || '',
                kota: lokasi.kota || '',
                povinsi: lokasi.povinsi || '',
            });
        } else {
            setEditingLokasi(null);
            setFormData({ id_lokasi: '', alamat: '', kota: '', povinsi: '' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingLokasi(null);
    };

    if (loading) {
        return <LoadingSpinner message="Memuat data lokasi..." />;
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800">Manajemen Lokasi</h1>
                    <p className="text-stone-600">Kelola data lokasi coffee shop</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                >
                    <span>+</span>
                    <span>Tambah Lokasi</span>
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-stone-100">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">ID</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Alamat</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Kota</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Provinsi</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {lokasis.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-stone-500">Belum ada data lokasi</td>
                                </tr>
                            ) : (
                                lokasis.map((lokasi) => (
                                    <tr key={lokasi.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-6 py-4 text-sm font-semibold text-stone-800">{lokasi.id_lokasi}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{lokasi.alamat}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{lokasi.kota}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{lokasi.povinsi}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => openModal(lokasi)} className="rounded bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-200">Edit</button>
                                                <button onClick={() => handleDelete(lokasi.documentId)} className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-200">Hapus</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingLokasi ? 'Edit Lokasi' : 'Tambah Lokasi'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">ID Lokasi</label>
                        <input type="text" value={formData.id_lokasi} onChange={(e) => setFormData({ ...formData, id_lokasi: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Alamat</label>
                        <textarea value={formData.alamat} onChange={(e) => setFormData({ ...formData, alamat: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" rows={3} />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Kota</label>
                        <input type="text" value={formData.kota} onChange={(e) => setFormData({ ...formData, kota: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Provinsi</label>
                        <input type="text" value={formData.povinsi} onChange={(e) => setFormData({ ...formData, povinsi: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="submit" className="flex-1 rounded-lg bg-amber-700 py-2 font-semibold text-white hover:bg-amber-800">{editingLokasi ? 'Update' : 'Simpan'}</button>
                        <button type="button" onClick={closeModal} className="flex-1 rounded-lg bg-stone-200 py-2 font-semibold text-stone-700 hover:bg-stone-300">Batal</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
