'use client';

import { useState, useEffect } from 'react';
import { pemilikAPI } from '@/lib/api';
import { Pemilik, StrapiResponse } from '@/lib/types';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';

export default function AdminPemilikPage() {
    const [pemiliks, setPemiliks] = useState<Pemilik[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPemilik, setEditingPemilik] = useState<Pemilik | null>(null);
    const [formData, setFormData] = useState({
        id_pemilik: '',
        nama_pemilik: '',
        nik: '',
        no_hp: '',
        email: '',
    });

    useEffect(() => {
        fetchPemiliks();
    }, []);

    const fetchPemiliks = async () => {
        try {
            const response = await pemilikAPI.getAll() as StrapiResponse<Pemilik>;
            setPemiliks(response.data);
        } catch (error) {
            console.error('Error fetching pemiliks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingPemilik) {
                await pemilikAPI.update(editingPemilik.documentId, formData);
            } else {
                await pemilikAPI.create(formData);
            }
            fetchPemiliks();
            closeModal();
        } catch (error) {
            console.error('Error saving pemilik:', error);
            alert('Gagal menyimpan data.');
        }
    };

    const handleDelete = async (documentId: string) => {
        if (!confirm('Yakin ingin menghapus pemilik ini?')) return;
        try {
            await pemilikAPI.delete(documentId);
            fetchPemiliks();
        } catch (error) {
            console.error('Error deleting pemilik:', error);
            alert('Gagal menghapus data.');
        }
    };

    const openModal = (pemilik?: Pemilik) => {
        if (pemilik) {
            setEditingPemilik(pemilik);
            setFormData({
                id_pemilik: pemilik.id_pemilik || '',
                nama_pemilik: pemilik.nama_pemilik || '',
                nik: String(pemilik.nik || ''),
                no_hp: String(pemilik.no_hp || ''),
                email: pemilik.email || '',
            });
        } else {
            setEditingPemilik(null);
            setFormData({ id_pemilik: '', nama_pemilik: '', nik: '', no_hp: '', email: '' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingPemilik(null);
    };

    if (loading) {
        return <LoadingSpinner message="Memuat data pemilik..." />;
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800">Manajemen Pemilik</h1>
                    <p className="text-stone-600">Kelola data pemilik coffee shop</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                >
                    <span>+</span>
                    <span>Tambah Pemilik</span>
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-stone-100">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">ID</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Nama</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">NIK</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">No. HP</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Email</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pemiliks.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-stone-500">Belum ada data pemilik</td>
                                </tr>
                            ) : (
                                pemiliks.map((pemilik) => (
                                    <tr key={pemilik.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-6 py-4 text-sm font-semibold text-stone-800">{pemilik.id_pemilik}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{pemilik.nama_pemilik}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{pemilik.nik}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{pemilik.no_hp}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{pemilik.email}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => openModal(pemilik)} className="rounded bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-200">Edit</button>
                                                <button onClick={() => handleDelete(pemilik.documentId)} className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-200">Hapus</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingPemilik ? 'Edit Pemilik' : 'Tambah Pemilik'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">ID Pemilik</label>
                        <input type="text" value={formData.id_pemilik} onChange={(e) => setFormData({ ...formData, id_pemilik: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Nama Pemilik</label>
                        <input type="text" value={formData.nama_pemilik} onChange={(e) => setFormData({ ...formData, nama_pemilik: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">NIK</label>
                        <input type="text" value={formData.nik} onChange={(e) => setFormData({ ...formData, nik: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">No. HP</label>
                        <input type="text" value={formData.no_hp} onChange={(e) => setFormData({ ...formData, no_hp: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Email</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="submit" className="flex-1 rounded-lg bg-amber-700 py-2 font-semibold text-white hover:bg-amber-800">{editingPemilik ? 'Update' : 'Simpan'}</button>
                        <button type="button" onClick={closeModal} className="flex-1 rounded-lg bg-stone-200 py-2 font-semibold text-stone-700 hover:bg-stone-300">Batal</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
