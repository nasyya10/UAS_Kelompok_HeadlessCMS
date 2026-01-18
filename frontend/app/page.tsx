import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-100">
      {/* Navigation */}
      <nav className="bg-stone-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Icon name="coffee" size="xl" className="text-amber-500" />
              <span className="text-xl font-bold text-white">Coffee Shop</span>
            </div>
            <div className="flex gap-4">
              <Link
                href="/customer"
                className="text-stone-300 font-medium hover:text-white transition-colors"
              >
                Pelanggan
              </Link>
              <Link
                href="/admin"
                className="text-stone-300 font-medium hover:text-white transition-colors"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-stone-800 mb-6">
            Selamat Datang di <br />
            <span className="text-amber-700">Coffee Shop</span>
          </h1>
          <p className="text-xl text-stone-600 mb-10 max-w-2xl mx-auto">
            Nikmati berbagai pilihan kopi, minuman, dan snack terbaik kami.
            Dibuat dengan bahan berkualitas dan cinta.
          </p>

          {/* Dashboard Selection */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/customer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-700 text-white text-lg font-semibold rounded-2xl shadow-lg hover:bg-amber-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Icon name="user" size="xl" className="text-white" />
              <div className="text-left">
                <div className="font-bold">Dashboard Pelanggan</div>
                <div className="text-sm font-normal text-amber-200">Lihat menu, lokasi & pesan</div>
              </div>
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-stone-800 text-white text-lg font-semibold rounded-2xl shadow-lg hover:bg-stone-900 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Icon name="lock" size="xl" className="text-white" />
              <div className="text-left">
                <div className="font-bold">Dashboard Admin</div>
                <div className="text-sm font-normal text-stone-400">Kelola semua data</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow border border-stone-200">
            <div className="mb-4 flex justify-center">
              <Icon name="coffee" size="5xl" className="text-amber-700" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">Kopi Premium</h3>
            <p className="text-stone-600">Biji kopi pilihan dari berbagai daerah terbaik</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow border border-stone-200">
            <div className="mb-4 flex justify-center">
              <Icon name="cup" size="5xl" className="text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">Non Coffee</h3>
            <p className="text-stone-600">Pilihan minuman segar untuk yang tidak suka kopi</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow border border-stone-200">
            <div className="mb-4 flex justify-center">
              <Icon name="snack" size="5xl" className="text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">Snack Lezat</h3>
            <p className="text-stone-600">Pendamping sempurna untuk minuman Anda</p>
          </div>
        </div>

        {/* Info Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-amber-700 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Icon name="user" size="lg" className="text-white" />
              Untuk Pelanggan
            </h3>
            <ul className="space-y-2 text-amber-100">
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-amber-200" /> Lihat menu lengkap</li>
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-amber-200" /> Info coffee shop</li>
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-amber-200" /> Lokasi & jam buka</li>
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-amber-200" /> Pesan langsung</li>
            </ul>
          </div>
          <div className="bg-stone-800 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Icon name="lock" size="lg" className="text-white" />
              Untuk Admin
            </h3>
            <ul className="space-y-2 text-stone-300">
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-stone-400" /> Kelola menu (CRUD)</li>
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-stone-400" /> Kelola karyawan</li>
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-stone-400" /> Kelola transaksi</li>
              <li className="flex items-center gap-2"><Icon name="check" size="sm" className="text-stone-400" /> Kelola lokasi & operasional</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-stone-800 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-stone-300">© 2026 Coffee Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
