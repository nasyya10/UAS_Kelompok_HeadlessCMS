// TypeScript interfaces untuk semua entities dari Strapi

// Strapi Media/Image type
export interface StrapiImage {
    id: number;
    documentId: string;
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: {
        thumbnail?: { url: string; width: number; height: number };
        small?: { url: string; width: number; height: number };
        medium?: { url: string; width: number; height: number };
        large?: { url: string; width: number; height: number };
    } | null;
    url: string;
    previewUrl: string | null;
    provider: string;
    mime: string;
    size: number;
}

export interface Menu {
    id: number;
    documentId: string;
    id_menu: string;
    nama_menu: string;
    menu: string;
    kategori: 'coffee' | 'non_coffee' | 'snack';
    harga: number;
    status_menu: 'tersedia' | 'habis';
    stock_menu?: string;  // Stock field from backend
    coffe?: StrapiImage | null;  // Image field from Strapi
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface Karyawan {
    id: number;
    documentId: string;
    id_karyawan: string;
    nama_karyawan: string;
    jabatan: 'barista' | 'kasir' | 'dapur' | 'media' | 'supervisor';
    status_karyawan: 'aktif' | 'nonaktif';
    sesi_kerja: 'pagi' | 'malam' | 'sore';
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface Pemilik {
    id: number;
    documentId: string;
    id_pemilik: string;
    nama_pemilik: string;
    nik: number;
    no_hp: number;
    email: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface Lokasi {
    id: number;
    documentId: string;
    id_lokasi: string;
    alamat: string;
    kota: string;
    povinsi: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface Operasional {
    id: number;
    documentId: string;
    id_operasional: string;
    jam_buka: string;
    jam_tutup: string;
    hari_buka: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface CoffeShop {
    id: number;
    documentId: string;
    id_coffe_shop: string;
    nama_coffeshop: string;
    brand: string;
    tahun_berdiri: string;
    status_usaha: 'aktif' | 'tidak aktif';
    pemilik?: Pemilik;
    lokasi?: Lokasi;
    operasional?: Operasional;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface DetailTransaksi {
    id: number;
    documentId: string;
    id_detail: string;
    jumlah: number;
    subtotal: number;
    menus?: Menu[];
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface Transaksi {
    id: number;
    documentId: string;
    id_transaksi: string;
    tanggal: string;
    total_harga: number;
    metode_pembayaran: 'tunai' | 'qris' | 'debit';
    status_transaksi: 'selesai' | 'batal';
    nama_pelanggan: string;
    detail_transaksis?: DetailTransaksi[];
    detail_transaksi?: DetailTransaksi;
    menus?: Menu[];  // Direct relation to menus
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

// Strapi Response Types
export interface StrapiResponse<T> {
    data: T[];
    meta: {
        pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
    };
}

export interface StrapiSingleResponse<T> {
    data: T;
    meta: object;
}
