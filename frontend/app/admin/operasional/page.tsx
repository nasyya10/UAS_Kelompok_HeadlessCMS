'use client';

import { useState, useEffect } from 'react';
import { operasionalAPI } from '@/lib/api';
import { Operasional, StrapiResponse } from '@/lib/types';
import { formatWaktu } from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';

export default function AdminOperasionalPage() {
    const [operasionals, setOperasionals] = useState<Operasional[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingOperasional, setEditingOperasional] = useState<Operasional | null>(null);
    const [formData, setFormData] = useState({
        id_operasional: '',
        jam_buka: '',
        jam_tutup: '',
        hari_buka: '',
    });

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingOperasional) {
                await operasionalAPI.update(editingOperasional.documentId, formData);
            } else {
                await operasionalAPI.create(formData);
            }
            fetchOperasionals();
            closeModal();
        } catch (error) {
            console.error('Error saving operasional:', error);
            alert('Gagal menyimpan data.');
        }
    };

    const handleDelete = async (documentId: string) => {
        if (!confirm('Yakin ingin menghapus data operasional ini?')) return;
        try {
            await operasionalAPI.delete(documentId);
            fetchOperasionals();
        } catch (error) {
            console.error('Error deleting operasional:', error);
            alert('Gagal menghapus data.');
        }
    };

    const openModal = (operasional?: Operasional) => {
        if (operasional) {
            setEditingOperasional(operasional);
            setFormData({
                id_operasional: operasional.id_operasional || '',
                jam_buka: operasional.jam_buka || '',
                jam_tutup: operasional.jam_tutup || '',
                hari_buka: operasional.hari_buka || '',
            });
        } else {
            setEditingOperasional(null);
            setFormData({ id_operasional: '', jam_buka: '', jam_tutup: '', hari_buka: '' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingOperasional(null);
    };

    if (loading) {
        return <LoadingSpinner message="Memuat data operasional..." />;
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800">Manajemen Operasional</h1>
                    <p className="text-stone-600">Kelola jam operasional coffee shop</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                >
                    <span>+</span>
                    <span>Tambah Operasional</span>
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-stone-100">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">ID</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Jam Buka</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Jam Tutup</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Hari Buka</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {operasionals.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-stone-500">Belum ada data operasional</td>
                                </tr>
                            ) : (
                                operasionals.map((op) => (
                                    <tr key={op.id} className="border-b border-stone-100 hover:bg-stone-50">
                                        <td className="px-6 py-4 text-sm font-semibold text-stone-800">{op.id_operasional}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-amber-700">{formatWaktu(op.jam_buka)}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-amber-700">{formatWaktu(op.jam_tutup)}</td>
                                        <td className="px-6 py-4 text-sm text-stone-700">{op.hari_buka}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => openModal(op)} className="rounded bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-200">Edit</button>
                                                <button onClick={() => handleDelete(op.documentId)} className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-200">Hapus</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingOperasional ? 'Edit Operasional' : 'Tambah Operasional'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">ID Operasional</label>
                        <input type="text" value={formData.id_operasional} onChange={(e) => setFormData({ ...formData, id_operasional: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" required />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Jam Buka</label>
                        <input type="time" value={formData.jam_buka} onChange={(e) => setFormData({ ...formData, jam_buka: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Jam Tutup</label>
                        <input type="time" value={formData.jam_tutup} onChange={(e) => setFormData({ ...formData, jam_tutup: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Hari Buka</label>
                        <input type="text" value={formData.hari_buka} onChange={(e) => setFormData({ ...formData, hari_buka: e.target.value })} className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none" placeholder="Senin - Jumat" />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button type="submit" className="flex-1 rounded-lg bg-amber-700 py-2 font-semibold text-white hover:bg-amber-800">{editingOperasional ? 'Update' : 'Simpan'}</button>
                        <button type="button" onClick={closeModal} className="flex-1 rounded-lg bg-stone-200 py-2 font-semibold text-stone-700 hover:bg-stone-300">Batal</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
