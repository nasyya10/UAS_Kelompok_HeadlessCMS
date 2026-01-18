'use client';

import { useState, useEffect } from 'react';
import { menuAPI, transaksiAPI, detailTransaksiAPI, formatRupiah, getStrapiImageUrl } from '@/lib/api';
import { Menu, StrapiResponse } from '@/lib/types';
import Modal from '@/components/ui/Modal';
import Icon from '@/components/ui/Icon';

interface CartItem {
    menu: Menu;
    quantity: number;
}

interface OrderResult {
    id_transaksi: string;
    nama_pelanggan: string;
    tanggal: string;
    items: CartItem[];
    total: number;
    metode_pembayaran: string;
}

export default function CustomerMenuPage() {
    const [menus, setMenus] = useState<Menu[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterKategori, setFilterKategori] = useState<string>('all');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isReceiptOpen, setIsReceiptOpen] = useState(false);
    const [orderResult, setOrderResult] = useState<OrderResult | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [checkoutForm, setCheckoutForm] = useState({
        nama_pelanggan: '',
        metode_pembayaran: 'tunai' as 'tunai' | 'qris' | 'debit',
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

    const filteredMenus = filterKategori === 'all'
        ? menus
        : menus.filter(menu => menu.kategori === filterKategori);

    const addToCart = (menu: Menu) => {
        setCart(prev => {
            const existing = prev.find(item => item.menu.id === menu.id);
            if (existing) {
                return prev.map(item =>
                    item.menu.id === menu.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { menu, quantity: 1 }];
        });
    };

    const removeFromCart = (menuId: number) => {
        setCart(prev => prev.filter(item => item.menu.id !== menuId));
    };

    const updateQuantity = (menuId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(menuId);
            return;
        }
        setCart(prev =>
            prev.map(item =>
                item.menu.id === menuId ? { ...item, quantity } : item
            )
        );
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + (item.menu.harga * item.quantity), 0);
    };

    const getCartCount = () => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    };

    const handleCheckout = async () => {
        if (!checkoutForm.nama_pelanggan.trim()) {
            alert('Masukkan nama pelanggan');
            return;
        }

        setIsProcessing(true);

        try {
            const id_transaksi = `TRX-${Date.now()}`;
            const tanggal = new Date().toISOString().split('T')[0];
            const total = getCartTotal();

            // Create transaksi first and get the response with documentId
            const transaksiResponse = await transaksiAPI.create({
                id_transaksi,
                nama_pelanggan: checkoutForm.nama_pelanggan,
                tanggal,
                total_harga: total,
                metode_pembayaran: checkoutForm.metode_pembayaran,
                status_transaksi: 'selesai',
            }) as { data: { documentId: string } };

            console.log('Created transaksi:', transaksiResponse);
            const transaksiDocumentId = transaksiResponse.data.documentId;

            // Update each menu in cart to link to this transaction
            for (const item of cart) {
                // Update menu to add transaksi relation
                await menuAPI.update(item.menu.documentId, {
                    transaksi: transaksiDocumentId,
                });
                console.log(`Linked menu ${item.menu.nama_menu} to transaksi ${transaksiDocumentId}`);

                // Also create detail transaksi for record keeping
                await detailTransaksiAPI.create({
                    id_detail: `DTL-${Date.now()}-${item.menu.id}`,
                    jumlah: item.quantity,
                    subtotal: item.menu.harga * item.quantity,
                });
            }

            setOrderResult({
                id_transaksi,
                nama_pelanggan: checkoutForm.nama_pelanggan,
                tanggal,
                items: [...cart],
                total,
                metode_pembayaran: checkoutForm.metode_pembayaran,
            });

            setCart([]);
            setIsCheckoutOpen(false);
            setIsReceiptOpen(true);
            setCheckoutForm({ nama_pelanggan: '', metode_pembayaran: 'tunai' });

        } catch (error) {
            console.error('Error processing order:', error);
            alert('Gagal memproses pesanan. Pastikan backend berjalan dan permission sudah diset.');
        } finally {
            setIsProcessing(false);
        }
    };

    const getMenuIcon = (kategori: string, size: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' = '6xl') => {
        switch (kategori) {
            case 'coffee':
                return <Icon name="coffee" size={size} className="text-amber-700" />;
            case 'non_coffee':
                return <Icon name="cup" size={size} className="text-blue-600" />;
            default:
                return <Icon name="snack" size={size} className="text-green-600" />;
        }
    };

    // Get menu image URL or return null if not available
    const getMenuImageUrl = (menu: Menu): string | null => {
        if (menu.coffe?.url) {
            return getStrapiImageUrl(menu.coffe.url);
        }
        return null;
    };

    if (loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <div className="text-center">
                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-700 border-t-transparent"></div>
                    <p className="mt-4 font-semibold text-stone-700">Memuat menu...</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-stone-800">Menu Kami</h1>
                    <p className="text-stone-600">Pilih minuman dan makanan favorit Anda</p>
                </div>

                {/* Cart Button */}
                <button
                    onClick={() => setIsCartOpen(true)}
                    className="relative flex items-center gap-2 rounded-full bg-amber-700 px-5 py-3 font-bold text-white shadow-lg transition-all hover:bg-amber-800 hover:shadow-xl"
                >
                    <Icon name="cart" size="xl" className="text-white" />
                    <span>Keranjang</span>
                    {getCartCount() > 0 && (
                        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-sm font-bold">
                            {getCartCount()}
                        </span>
                    )}
                </button>
            </div>

            {/* Filter */}
            <div className="mb-8 flex flex-wrap justify-center gap-3">
                {['all', 'coffee', 'non_coffee', 'snack'].map((kategori) => (
                    <button
                        key={kategori}
                        onClick={() => setFilterKategori(kategori)}
                        className={`flex items-center gap-2 rounded-full px-5 py-2 font-semibold transition-all ${filterKategori === kategori
                            ? 'bg-amber-700 text-white shadow-lg'
                            : 'bg-white text-stone-700 border border-stone-300 shadow hover:bg-stone-100'
                            }`}
                    >
                        {kategori === 'all' ? (
                            <><Icon name="utensils" size="md" className={filterKategori === kategori ? 'text-white' : 'text-stone-600'} /> Semua</>
                        ) : kategori === 'coffee' ? (
                            <><Icon name="coffee" size="md" className={filterKategori === kategori ? 'text-white' : 'text-amber-700'} /> Coffee</>
                        ) : kategori === 'non_coffee' ? (
                            <><Icon name="cup" size="md" className={filterKategori === kategori ? 'text-white' : 'text-blue-600'} /> Non Coffee</>
                        ) : (
                            <><Icon name="snack" size="md" className={filterKategori === kategori ? 'text-white' : 'text-green-600'} /> Snack</>
                        )}
                    </button>
                ))}
            </div>

            {/* Menu Grid */}
            {filteredMenus.length === 0 ? (
                <div className="rounded-2xl bg-white py-20 text-center shadow border border-stone-200">
                    <div className="mb-4 flex justify-center">
                        <Icon name="utensils" size="6xl" className="text-stone-400" />
                    </div>
                    <p className="text-xl text-stone-600">Tidak ada menu untuk kategori ini</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredMenus.map((menu) => {
                        const cartItem = cart.find(item => item.menu.id === menu.id);

                        return (
                            <div
                                key={menu.id}
                                className={`overflow-hidden rounded-2xl bg-white shadow-lg border border-stone-200 transition-all hover:-translate-y-2 hover:shadow-xl ${menu.status_menu === 'habis' ? 'opacity-75' : ''
                                    }`}
                            >
                                {/* Image */}
                                <div className="relative h-40 bg-gradient-to-br from-stone-200 to-stone-300 overflow-hidden">
                                    {getMenuImageUrl(menu) ? (
                                        <img
                                            src={getMenuImageUrl(menu)!}
                                            alt={menu.nama_menu}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center">
                                            {getMenuIcon(menu.kategori)}
                                        </div>
                                    )}
                                    {menu.status_menu === 'habis' && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                            <span className="rounded-full bg-red-600 px-4 py-2 font-bold text-white">HABIS</span>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-4">
                                    <h3 className="mb-1 font-bold text-stone-800">{menu.nama_menu}</h3>
                                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${menu.kategori === 'coffee' ? 'bg-amber-100 text-amber-700' :
                                        menu.kategori === 'non_coffee' ? 'bg-blue-100 text-blue-700' :
                                            'bg-green-100 text-green-700'
                                        }`}>
                                        {menu.kategori === 'non_coffee' ? 'Non Coffee' :
                                            menu.kategori?.charAt(0).toUpperCase() + menu.kategori?.slice(1)}
                                    </span>

                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="text-lg font-bold text-amber-700">{formatRupiah(menu.harga)}</span>

                                        {menu.status_menu === 'tersedia' ? (
                                            cartItem ? (
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => updateQuantity(menu.id, cartItem.quantity - 1)}
                                                        className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-200 font-bold text-stone-700 hover:bg-stone-300"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="w-6 text-center font-bold text-stone-800">{cartItem.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(menu.id, cartItem.quantity + 1)}
                                                        className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-700 font-bold text-white hover:bg-amber-800"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => addToCart(menu)}
                                                    className="rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-800"
                                                >
                                                    + Tambah
                                                </button>
                                            )
                                        ) : (
                                            <span className="rounded-lg bg-stone-200 px-4 py-2 text-sm font-semibold text-stone-500">Habis</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Cart Modal */}
            <Modal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} title="Keranjang Belanja">
                {cart.length === 0 ? (
                    <div className="py-8 text-center">
                        <div className="mb-4 flex justify-center">
                            <Icon name="cart" size="5xl" className="text-stone-400" />
                        </div>
                        <p className="text-stone-600">Keranjang masih kosong</p>
                    </div>
                ) : (
                    <div>
                        <div className="max-h-[300px] space-y-3 overflow-y-auto">
                            {cart.map((item) => (
                                <div key={item.menu.id} className="flex items-center justify-between rounded-lg bg-stone-100 p-3">
                                    <div className="flex items-center gap-3">
                                        {getMenuImageUrl(item.menu) ? (
                                            <img
                                                src={getMenuImageUrl(item.menu)!}
                                                alt={item.menu.nama_menu}
                                                className="h-10 w-10 rounded-lg object-cover"
                                            />
                                        ) : (
                                            getMenuIcon(item.menu.kategori, '2xl')
                                        )}
                                        <div>
                                            <p className="font-semibold text-stone-800">{item.menu.nama_menu}</p>
                                            <p className="text-sm font-semibold text-amber-700">{formatRupiah(item.menu.harga)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.menu.id, item.quantity - 1)}
                                            className="flex h-7 w-7 items-center justify-center rounded-full bg-stone-300 text-sm font-bold text-stone-700 hover:bg-stone-400"
                                        >
                                            -
                                        </button>
                                        <span className="w-6 text-center font-semibold text-stone-800">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.menu.id, item.quantity + 1)}
                                            className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-700 text-sm font-bold text-white hover:bg-amber-800"
                                        >
                                            +
                                        </button>
                                        <button
                                            onClick={() => removeFromCart(item.menu.id)}
                                            className="ml-2 text-red-600 hover:text-red-700"
                                        >
                                            <Icon name="trash" size="lg" className="text-red-600" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 border-t border-stone-200 pt-4">
                            <div className="flex items-center justify-between text-lg font-bold">
                                <span className="text-stone-800">Total</span>
                                <span className="text-amber-700">{formatRupiah(getCartTotal())}</span>
                            </div>
                            <button
                                onClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }}
                                className="mt-4 w-full rounded-lg bg-amber-700 py-3 font-bold text-white transition-colors hover:bg-amber-800"
                            >
                                Lanjut ke Pembayaran
                            </button>
                        </div>
                    </div>
                )}
            </Modal>

            {/* Checkout Modal */}
            <Modal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} title="Pembayaran">
                <div className="space-y-4">
                    {/* Order Summary */}
                    <div className="rounded-lg bg-stone-100 p-4">
                        <h4 className="mb-2 font-bold text-stone-800">Ringkasan Pesanan</h4>
                        {cart.map((item) => (
                            <div key={item.menu.id} className="flex justify-between text-sm text-stone-700">
                                <span>{item.menu.nama_menu} x{item.quantity}</span>
                                <span className="font-semibold">{formatRupiah(item.menu.harga * item.quantity)}</span>
                            </div>
                        ))}
                        <div className="mt-2 border-t border-stone-300 pt-2 font-bold">
                            <div className="flex justify-between text-stone-800">
                                <span>Total</span>
                                <span className="text-amber-700">{formatRupiah(getCartTotal())}</span>
                            </div>
                        </div>
                    </div>

                    {/* Customer Info */}
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-stone-700">Nama Pelanggan</label>
                        <input
                            type="text"
                            value={checkoutForm.nama_pelanggan}
                            onChange={(e) => setCheckoutForm({ ...checkoutForm, nama_pelanggan: e.target.value })}
                            className="w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                            placeholder="Masukkan nama Anda"
                        />
                    </div>

                    {/* Payment Method */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-stone-700">Metode Pembayaran</label>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { value: 'tunai', label: 'Tunai', icon: 'cash' },
                                { value: 'qris', label: 'QRIS', icon: 'qris' },
                                { value: 'debit', label: 'Debit', icon: 'creditCard' },
                            ].map((method) => (
                                <button
                                    key={method.value}
                                    onClick={() => setCheckoutForm({ ...checkoutForm, metode_pembayaran: method.value as 'tunai' | 'qris' | 'debit' })}
                                    className={`flex flex-col items-center rounded-lg border-2 p-3 text-center text-sm font-semibold transition-all ${checkoutForm.metode_pembayaran === method.value
                                        ? 'border-amber-700 bg-amber-50 text-amber-700'
                                        : 'border-stone-300 text-stone-700 hover:border-amber-500'
                                        }`}
                                >
                                    <Icon name={method.icon} size="xl" className={checkoutForm.metode_pembayaran === method.value ? 'text-amber-700' : 'text-stone-600'} />
                                    <span className="mt-1">{method.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleCheckout}
                        disabled={isProcessing}
                        className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 font-bold text-white transition-colors ${isProcessing
                            ? 'cursor-not-allowed bg-stone-400'
                            : 'bg-emerald-600 hover:bg-emerald-700'
                            }`}
                    >
                        {isProcessing ? 'Memproses...' : (
                            <>
                                <Icon name="check" size="md" className="text-white" />
                                Konfirmasi Pesanan
                            </>
                        )}
                    </button>
                </div>
            </Modal>

            {/* Receipt Modal */}
            <Modal isOpen={isReceiptOpen} onClose={() => setIsReceiptOpen(false)} title="Struk Pembelian">
                {orderResult && (
                    <div className="space-y-4">
                        {/* Success Icon */}
                        <div className="text-center">
                            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                                <Icon name="check" size="3xl" className="text-emerald-600" />
                            </div>
                            <p className="font-bold text-emerald-600">Pesanan Berhasil!</p>
                        </div>

                        {/* Receipt Details */}
                        <div className="rounded-lg border-2 border-dashed border-stone-400 p-4">
                            <div className="mb-4 text-center">
                                <h4 className="text-lg font-bold text-stone-800 flex items-center justify-center gap-2">
                                    <Icon name="coffee" size="lg" className="text-amber-700" />
                                    Coffee Shop
                                </h4>
                                <p className="text-sm text-stone-600">Struk Pembelian</p>
                            </div>

                            <div className="mb-3 space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-stone-600">No. Transaksi</span>
                                    <span className="font-mono font-semibold text-stone-800">{orderResult.id_transaksi}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-stone-600">Tanggal</span>
                                    <span className="text-stone-800">{new Date(orderResult.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-stone-600">Pelanggan</span>
                                    <span className="font-semibold text-stone-800">{orderResult.nama_pelanggan}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-stone-600">Pembayaran</span>
                                    <span className="uppercase text-stone-800">{orderResult.metode_pembayaran}</span>
                                </div>
                            </div>

                            <div className="border-t border-dashed border-stone-400 py-3">
                                {orderResult.items.map((item, index) => (
                                    <div key={index} className="flex justify-between text-sm text-stone-700">
                                        <span>{item.menu.nama_menu} x{item.quantity}</span>
                                        <span className="font-semibold">{formatRupiah(item.menu.harga * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-dashed border-stone-400 pt-3">
                                <div className="flex justify-between text-lg font-bold">
                                    <span className="text-stone-800">TOTAL</span>
                                    <span className="text-amber-700">{formatRupiah(orderResult.total)}</span>
                                </div>
                            </div>

                            <div className="mt-4 text-center text-sm text-stone-600">
                                <p>Terima kasih atas kunjungan Anda!</p>
                                <div className="mt-2 flex justify-center gap-2">
                                    <Icon name="coffee" size="lg" className="text-amber-700" />
                                    <Icon name="coffee" size="lg" className="text-amber-700" />
                                    <Icon name="coffee" size="lg" className="text-amber-700" />
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsReceiptOpen(false)}
                            className="w-full rounded-lg bg-amber-700 py-3 font-bold text-white transition-colors hover:bg-amber-800"
                        >
                            Selesai
                        </button>
                    </div>
                )}
            </Modal>
        </div>
    );
}
