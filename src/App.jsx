import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Wallet, 
  Coins, 
  HeartHandshake, 
  Info,
  Settings,
  ChevronRight,
  Download
} from 'lucide-react';

// Utility untuk format Rupiah
const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number || 0);
};

// Komponen Input Mata Uang
const CurrencyInput = ({ label, value, onChange, placeholder, icon: Icon }) => {
  const handleChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    onChange(val === '' ? 0 : parseInt(val, 10));
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="relative rounded-md shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-gray-500 sm:text-sm">Rp</span>
        </div>
        <input
          type="text"
          value={value === 0 ? '' : value.toLocaleString('id-ID')}
          onChange={handleChange}
          className="focus:ring-emerald-500 focus:border-emerald-500 block w-full pl-10 pr-12 sm:text-sm border-gray-300 rounded-md py-3 border outline-none transition-colors"
          placeholder={placeholder || "0"}
        />
        {Icon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('penghasilan');
  
  // State PWA (Progressive Web App)
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);

  // Pengaturan Umum
  const [hargaEmas, setHargaEmas] = useState(1200000); // Default harga emas per gram
  const [showSettings, setShowSettings] = useState(false);

  // State Zakat Penghasilan
  const [gajiBulanan, setGajiBulanan] = useState(0);
  const [pendapatanLain, setPendapatanLain] = useState(0);
  const [hutangCicilan, setHutangCicilan] = useState(0); // Optional: beberapa ulama membolehkan memotong hutang jatuh tempo
  
  // State Zakat Maal (Harta)
  const [tabungan, setTabungan] = useState(0);
  const [deposito, setDeposito] = useState(0);
  const [logamMulia, setLogamMulia] = useState(0);
  const [asetLain, setAsetLain] = useState(0); // Aset yang disewakan/diperdagangkan
  const [hutangJatuhTempo, setHutangJatuhTempo] = useState(0);

  // State Zakat Fitrah
  const [jumlahOrang, setJumlahOrang] = useState(1);
  const [hargaBeras, setHargaBeras] = useState(15000); // per kg

  // Kalkulasi Penghasilan
  const totalPenghasilan = gajiBulanan + pendapatanLain - hutangCicilan;
  const nisabPenghasilanBulan = (85 * hargaEmas) / 12; // Standar BAZNAS: 85 gram emas per tahun
  const wajibZakatPenghasilan = totalPenghasilan >= nisabPenghasilanBulan;
  const nominalZakatPenghasilan = wajibZakatPenghasilan ? totalPenghasilan * 0.025 : 0;

  // Kalkulasi Maal
  const totalHarta = tabungan + deposito + logamMulia + asetLain - hutangJatuhTempo;
  const nisabMaal = 85 * hargaEmas; // 85 gram emas
  const wajibZakatMaal = totalHarta >= nisabMaal;
  const nominalZakatMaal = wajibZakatMaal ? totalHarta * 0.025 : 0;

  // Kalkulasi Fitrah
  // Standar BAZNAS: 2.5 kg beras per orang
  const totalZakatFitrah = jumlahOrang * 2.5 * hargaBeras;

  // --- Efek Setup PWA ---
  useEffect(() => {
    // 1. Menyuntikkan Manifest PWA secara dinamis
    const manifest = {
      name: "Kalkulator Zakat",
      short_name: "ZakatApp",
      description: "Aplikasi Kalkulator Zakat Fitrah, Penghasilan, dan Maal",
      start_url: ".",
      display: "standalone",
      background_color: "#f8fafc",
      theme_color: "#059669",
      icons: [
        {
          src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDU5NjY5IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTIxIDE2VjhBMiAyIDAgMCAwIDE5IDZIMUEyIDIgMCAwIDAgMyA4djgiLz48cGF0aCBkPSJNMjEgMTZ2NGExIDEgMCAwIDEtMSAxSDNhMSAxIDAgMCAxLTEtMXYtNCIvPjxwb2x5Z29uIHBvaW50cz0iNyAxMiAxMiAxNyAxNyAxMiIvPjxsaW5lIHgxPSIxMiIgeTE9IjIyIiB4Mj0iMTIiIHkyPSIxNyIvPjwvc3ZnPg==",
          sizes: "192x192",
          type: "image/svg+xml",
          purpose: "any maskable"
        },
        {
          src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDU5NjY5IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTIxIDE2VjhBMiAyIDAgMCAwIDE5IDZIMUEyIDIgMCAwIDAgMyA4djgiLz48cGF0aCBkPSJNMjEgMTZ2NGExIDEgMCAwIDEtMSAxSDNhMSAxIDAgMCAxLTEtMXYtNCIvPjxwb2x5Z29uIHBvaW50cz0iNyAxMiAxMiAxNyAxNyAxMiIvPjxsaW5lIHgxPSIxMiIgeTE9IjIyIiB4Mj0iMTIiIHkyPSIxNyIvPjwvc3ZnPg==",
          sizes: "512x512",
          type: "image/svg+xml"
        }
      ]
    };

    const stringManifest = JSON.stringify(manifest);
    const blob = new Blob([stringManifest], { type: 'application/json' });
    const manifestURL = URL.createObjectURL(blob);
    let manifestLink = document.querySelector('link[rel="manifest"]');
    if (!manifestLink) {
      manifestLink = document.createElement('link');
      manifestLink.rel = 'manifest';
      document.head.appendChild(manifestLink);
    }
    manifestLink.href = manifestURL;

    // 2. Mendaftarkan Service Worker Sederhana (syarat wajib PWA)
    const swCode = `
      self.addEventListener('install', (e) => self.skipWaiting());
      self.addEventListener('activate', (e) => self.clients.claim());
      self.addEventListener('fetch', (e) => {});
    `;
    const swBlob = new Blob([swCode], { type: 'application/javascript' });
    const swUrl = URL.createObjectURL(swBlob);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(swUrl).catch(err => console.log('SW registration fallback:', err));
    }

    // 3. Menangkap event permintaan instalasi dari browser
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true); // Memunculkan tombol Install
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  // Handler untuk tombol Install
  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstallable(false); // Sembunyikan tombol jika sudah diinstal
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-12">
      {/* Header */}
      <header className="bg-emerald-600 text-white pt-10 pb-16 px-4 rounded-b-3xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          {/* Islamic geometric pattern placeholder */}
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 20 L20 0 L40 20 L20 40 Z" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern)"/>
          </svg>
        </div>
        
        <div className="max-w-3xl mx-auto relative z-10 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Calculator className="w-8 h-8" />
              Kalkulator Zakat
            </h1>
            <p className="mt-2 text-emerald-100 max-w-md">
              Hitung kewajiban zakat Anda dengan mudah dan akurat berdasarkan nisab harga emas terkini.
            </p>
          </div>
          <div className="flex flex-col gap-3 items-end">
            {/* Tombol Install App akan muncul jika browser mendukung dan belum diinstal */}
            {isInstallable && (
              <button 
                onClick={handleInstallClick}
                className="px-4 py-2 bg-white text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors flex items-center gap-2 text-sm font-bold shadow-md animate-bounce"
                title="Install Aplikasi ke HP"
              >
                <Download className="w-4 h-4" />
                <span>Install App</span>
              </button>
            )}
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 bg-emerald-500/50 hover:bg-emerald-500 rounded-full transition-colors flex items-center gap-2 text-sm font-medium"
              title="Pengaturan Harga Emas"
            >
              <Settings className="w-5 h-5" />
              <span className="hidden sm:inline">Harga Emas</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 -mt-8 relative z-20">
        
        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-white rounded-xl shadow-md p-4 mb-6 border-l-4 border-amber-400 animate-in fade-in slide-in-from-top-4">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2 mb-3">
              <Settings className="w-4 h-4" /> Pengaturan Dasar
            </h3>
            <p className="text-sm text-slate-500 mb-3">
              Harga emas digunakan untuk menentukan batas Nisab Zakat Penghasilan dan Zakat Maal (setara 85 gram emas).
            </p>
            <CurrencyInput 
              label="Harga Emas Terkini (per gram)" 
              value={hargaEmas} 
              onChange={setHargaEmas} 
            />
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm flex overflow-hidden mb-6 border border-slate-100">
          <button
            onClick={() => setActiveTab('penghasilan')}
            className={`flex-1 py-4 px-2 text-sm sm:text-base font-medium flex flex-col sm:flex-row items-center justify-center gap-2 transition-colors ${
              activeTab === 'penghasilan' 
                ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-500' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Wallet className="w-5 h-5" />
            Penghasilan
          </button>
          <button
            onClick={() => setActiveTab('maal')}
            className={`flex-1 py-4 px-2 text-sm sm:text-base font-medium flex flex-col sm:flex-row items-center justify-center gap-2 transition-colors ${
              activeTab === 'maal' 
                ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-500' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Coins className="w-5 h-5" />
            Maal (Harta)
          </button>
          <button
            onClick={() => setActiveTab('fitrah')}
            className={`flex-1 py-4 px-2 text-sm sm:text-base font-medium flex flex-col sm:flex-row items-center justify-center gap-2 transition-colors ${
              activeTab === 'fitrah' 
                ? 'bg-emerald-50 text-emerald-700 border-b-2 border-emerald-500' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <HeartHandshake className="w-5 h-5" />
            Fitrah
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          
          {/* PENGAHSILAN TAB */}
          {activeTab === 'penghasilan' && (
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4 mb-6 bg-blue-50 p-4 rounded-lg text-blue-800">
                <Info className="w-6 h-6 flex-shrink-0 mt-0.5 text-blue-600" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">Zakat Penghasilan / Profesi</p>
                  <p>Dikeluarkan dari penghasilan rutin (gaji) maupun tidak rutin. Nisab zakat penghasilan per bulan adalah setara dengan nilai <strong>{(85/12).toFixed(2)} gram emas</strong> ({formatRupiah(nisabPenghasilanBulan)}).</p>
                </div>
              </div>

              <div className="space-y-4">
                <CurrencyInput label="Pendapatan / Gaji per Bulan" value={gajiBulanan} onChange={setGajiBulanan} />
                <CurrencyInput label="Bonus / THR / Pendapatan Lain" value={pendapatanLain} onChange={setPendapatanLain} />
                <CurrencyInput label="Hutang / Cicilan Jatuh Tempo Bulan Ini (Opsional)" value={hutangCicilan} onChange={setHutangCicilan} />
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-500">Total Penghasilan Bersih</span>
                  <span className="font-semibold">{formatRupiah(totalPenghasilan)}</span>
                </div>
                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-slate-500">Batas Nisab / Bulan</span>
                  <span className="text-slate-600">{formatRupiah(nisabPenghasilanBulan)}</span>
                </div>

                <div className={`p-5 rounded-xl text-center ${wajibZakatPenghasilan ? 'bg-emerald-50 border border-emerald-200' : 'bg-slate-50 border border-slate-200'}`}>
                  <p className="text-sm font-medium mb-1 text-slate-600">Total Zakat Wajib Dibayar</p>
                  <h2 className={`text-3xl sm:text-4xl font-bold ${wajibZakatPenghasilan ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {formatRupiah(nominalZakatPenghasilan)}
                  </h2>
                  <p className="text-xs sm:text-sm mt-2 text-slate-500">
                    {wajibZakatPenghasilan 
                      ? "Alhamdulillah, penghasilan Anda telah mencapai Nisab (2.5%)." 
                      : "Penghasilan Anda belum mencapai batas Nisab bulan ini. Perbanyak sedekah."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* MAAL TAB */}
          {activeTab === 'maal' && (
            <div className="p-6 sm:p-8">
               <div className="flex items-start gap-4 mb-6 bg-blue-50 p-4 rounded-lg text-blue-800">
                <Info className="w-6 h-6 flex-shrink-0 mt-0.5 text-blue-600" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">Zakat Maal (Simpanan / Harta)</p>
                  <p>Zakat atas harta yang dimiliki selama 1 tahun (haul). Nisab zakat maal adalah setara dengan nilai <strong>85 gram emas</strong> ({formatRupiah(nisabMaal)}).</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                <CurrencyInput label="Uang Tunai / Tabungan" value={tabungan} onChange={setTabungan} />
                <CurrencyInput label="Deposito / Investasi" value={deposito} onChange={setDeposito} />
                <CurrencyInput label="Nilai Logam Mulia / Perhiasan" value={logamMulia} onChange={setLogamMulia} />
                <CurrencyInput label="Nilai Aset Usaha / Properti Sewa" value={asetLain} onChange={setAsetLain} />
                <div className="sm:col-span-2">
                  <CurrencyInput label="Hutang Jatuh Tempo (Pengurang)" value={hutangJatuhTempo} onChange={setHutangJatuhTempo} />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-500">Total Harta Tersimpan</span>
                  <span className="font-semibold">{formatRupiah(totalHarta)}</span>
                </div>
                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-slate-500">Batas Nisab (85g Emas)</span>
                  <span className="text-slate-600">{formatRupiah(nisabMaal)}</span>
                </div>

                <div className={`p-5 rounded-xl text-center ${wajibZakatMaal ? 'bg-emerald-50 border border-emerald-200' : 'bg-slate-50 border border-slate-200'}`}>
                  <p className="text-sm font-medium mb-1 text-slate-600">Total Zakat Wajib Dibayar</p>
                  <h2 className={`text-3xl sm:text-4xl font-bold ${wajibZakatMaal ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {formatRupiah(nominalZakatMaal)}
                  </h2>
                  <p className="text-xs sm:text-sm mt-2 text-slate-500">
                    {wajibZakatMaal 
                      ? "Alhamdulillah, harta Anda telah mencapai Nisab (2.5%)." 
                      : "Harta simpanan Anda belum mencapai batas Nisab. Perbanyak infaq dan sedekah."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* FITRAH TAB */}
          {activeTab === 'fitrah' && (
            <div className="p-6 sm:p-8">
               <div className="flex items-start gap-4 mb-6 bg-blue-50 p-4 rounded-lg text-blue-800">
                <Info className="w-6 h-6 flex-shrink-0 mt-0.5 text-blue-600" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">Zakat Fitrah</p>
                  <p>Wajib ditunaikan bagi setiap jiwa, dengan syarat beragama Islam, hidup pada saat bulan Ramadhan, dan memiliki kelebihan rezeki. Besaran zakat adalah <strong>2.5 kg</strong> beras atau makanan pokok per jiwa.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Orang (Jiwa)</label>
                  <div className="flex items-center">
                    <button 
                      onClick={() => setJumlahOrang(Math.max(1, jumlahOrang - 1))}
                      className="w-12 h-12 flex items-center justify-center bg-slate-100 text-slate-600 rounded-l-md border border-r-0 border-slate-300 hover:bg-slate-200 active:bg-slate-300 transition-colors text-xl font-bold"
                    >
                      -
                    </button>
                    <input 
                      type="number" 
                      value={jumlahOrang}
                      onChange={(e) => setJumlahOrang(Math.max(1, parseInt(e.target.value) || 1))}
                      className="h-12 w-24 text-center border-y border-slate-300 focus:outline-none focus:ring-0 text-lg font-semibold text-slate-700"
                    />
                    <button 
                      onClick={() => setJumlahOrang(jumlahOrang + 1)}
                      className="w-12 h-12 flex items-center justify-center bg-slate-100 text-slate-600 rounded-r-md border border-l-0 border-slate-300 hover:bg-slate-200 active:bg-slate-300 transition-colors text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <CurrencyInput 
                  label="Harga Beras per Kg (Sesuai yang biasa dikonsumsi)" 
                  value={hargaBeras} 
                  onChange={setHargaBeras} 
                />
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-slate-500">Formula Hitungan</span>
                  <span className="text-slate-600">{jumlahOrang} jiwa × 2.5 kg × {formatRupiah(hargaBeras)}</span>
                </div>

                <div className="p-5 rounded-xl text-center bg-emerald-50 border border-emerald-200">
                  <p className="text-sm font-medium mb-1 text-slate-600">Total Zakat Fitrah (Uang)</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-emerald-600">
                    {formatRupiah(totalZakatFitrah)}
                  </h2>
                  <p className="text-xs sm:text-sm mt-2 text-slate-500">
                    Atau dibayarkan dalam bentuk beras sebanyak <strong className="text-slate-700">{jumlahOrang * 2.5} Kg</strong>.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="text-center mt-8 text-slate-400 text-sm">
          <p>“Ambillah zakat dari sebagian harta mereka, dengan zakat itu kamu membersihkan dan mensucikan mereka.” (QS. At-Taubah: 103)</p>
        </div>
      </main>
    </div>
  );
}