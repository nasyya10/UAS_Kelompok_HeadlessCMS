// API helper functions untuk fetch data dari Strapi

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

// Generic fetch function
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_URL}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        ...options,
    });

    if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
    }

    return res.json();
}

// Menu API
export const menuAPI = {
    getAll: () => fetchAPI('/api/meenus?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/meenus/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/meenus', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/meenus/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/meenus/${documentId}`, {
        method: 'DELETE',
    }),
};

// Karyawan API
export const karyawanAPI = {
    getAll: () => fetchAPI('/api/karyawans?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/karyawans/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/karyawans', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/karyawans/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/karyawans/${documentId}`, {
        method: 'DELETE',
    }),
};

// Pemilik API
export const pemilikAPI = {
    getAll: () => fetchAPI('/api/pemiliks?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/pemiliks/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/pemiliks', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/pemiliks/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/pemiliks/${documentId}`, {
        method: 'DELETE',
    }),
};

// Coffee Shop API
export const coffeShopAPI = {
    getAll: () => fetchAPI('/api/coffe-shops?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/coffe-shops/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/coffe-shops', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/coffe-shops/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/coffe-shops/${documentId}`, {
        method: 'DELETE',
    }),
};

// Transaksi API
export const transaksiAPI = {
    getAll: () => fetchAPI('/api/transaksis?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/transaksis/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/transaksis', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/transaksis/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/transaksis/${documentId}`, {
        method: 'DELETE',
    }),
};

// Detail Transaksi API
export const detailTransaksiAPI = {
    getAll: () => fetchAPI('/api/detail-transaksis?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/detail-transaksis/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/detail-transaksis', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/detail-transaksis/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/detail-transaksis/${documentId}`, {
        method: 'DELETE',
    }),
};

// Lokasi API
export const lokasiAPI = {
    getAll: () => fetchAPI('/api/lokasis?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/lokasis/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/lokasis', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/lokasis/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/lokasis/${documentId}`, {
        method: 'DELETE',
    }),
};

// Operasional API
export const operasionalAPI = {
    getAll: () => fetchAPI('/api/operasionals?populate=*'),
    getOne: (documentId: string) => fetchAPI(`/api/operasionals/${documentId}?populate=*`),
    create: (data: object) => fetchAPI('/api/operasionals', {
        method: 'POST',
        body: JSON.stringify({ data }),
    }),
    update: (documentId: string, data: object) => fetchAPI(`/api/operasionals/${documentId}`, {
        method: 'PUT',
        body: JSON.stringify({ data }),
    }),
    delete: (documentId: string) => fetchAPI(`/api/operasionals/${documentId}`, {
        method: 'DELETE',
    }),
};

// Helper untuk format harga
export const formatRupiah = (harga: number): string => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(harga);
};

// Helper untuk format tanggal
export const formatTanggal = (tanggal: string): string => {
    return new Date(tanggal).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};

// Helper untuk format waktu
export const formatWaktu = (waktu: string): string => {
    return waktu ? waktu.substring(0, 5) : '-';
};

// Helper untuk mendapatkan URL gambar dari Strapi
export const getStrapiImageUrl = (url: string | undefined | null): string | null => {
    if (!url) return null;
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';
    // If the URL is already absolute, return it
    if (url.startsWith('http://') || url.startsWith('https://')) {
        return url;
    }
    // Otherwise prepend the API URL
    return `${API_URL}${url}`;
};
