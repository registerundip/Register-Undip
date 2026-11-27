import React from 'react';
import {
  Compass,
  Globe,
  Layers,
  Satellite,
  Database,
  Cpu,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

const spatialTools = [
  { name: 'QGIS & ArcGIS', role: 'Pemetaan & Analisis Spasial' },
  { name: 'Google Earth Engine', role: 'Cloud Remote Sensing' },
  { name: 'Leaflet WebGIS', role: 'Visualisasi Peta Interaktif' },
  { name: 'SNAP Sentinel', role: 'Pemrosesan Citra Satelit' },
  { name: 'Survei Lapangan', role: 'GPS & Ground-Checking' }
];

const Home = () => {
  return (
    <div className="bg-white">
      {/* 1. HERO SECTION (TANPA GAMBAR SAMPING, RATA TENGAH) */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-50/70 border-b border-sky-100">
        {/* Efek Cahaya Gradasi Lembut */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl pointer-events-none"></div>

        {/* Grid Koordinat Halus */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#0ea5e9_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e9_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"></div>

        {/* Garis Kontur Batimetri SVG */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-100 120 C 250 40, 480 260, 820 150 C 1100 60, 1280 220, 1540 140"
            stroke="#0284c7"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d="M-100 280 C 220 200, 520 400, 860 290 C 1150 200, 1300 350, 1540 270"
            stroke="#0ea5e9"
            strokeWidth="1.5"
          />
          <path
            d="M-100 440 C 300 350, 560 540, 910 430 C 1180 340, 1340 490, 1540 420"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeDasharray="10 6"
          />
        </svg>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge Koordinat & Naungan */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-sky-600 rounded-full text-xs font-bold border border-sky-200 mb-6 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
            </span>
            <span>07°03'52"S 110°26'27"E • UKM-F FPIK UNDIP</span>
          </div>

          {/* Judul Utama */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-5 leading-[1.12]">
            Remote Sensing & GIS <br />
            <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
              Technology Research
            </span>
          </h1>

          {/* Tagline */}
          <div className="inline-block bg-sky-500/10 border border-sky-200 px-5 py-1.5 rounded-full mb-6">
            <p className="text-base sm:text-lg text-sky-700 font-extrabold tracking-wide italic">
              "BE SPATIAL TO BE SPECIAL"
            </p>
          </div>

          {/* Deskripsi Singkat */}
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-9 max-w-2xl mx-auto">
            Unit Kegiatan Mahasiswa Fakultas (UKM-F) di bawah naungan Fakultas Perikanan dan Ilmu Kelautan (FPIK) Universitas Diponegoro yang berfokus pada riset penginderaan jauh satelit, pemodelan spasial kelautan, dan pengelolaan basis data geospasial.
          </p>

          {/* Tombol Aksi */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-14">
            <Link
              to="/geoportal"
              className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-8 py-3.5 rounded-full font-bold hover:from-sky-600 hover:to-blue-700 transition shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2"
            >
              <Globe size={20} />
              Marine Register Geoportal
            </Link>
            <Link
              to="/about"
              className="bg-white text-sky-600 border-2 border-sky-500 px-8 py-3.5 rounded-full font-bold hover:bg-sky-50 transition shadow-sm flex items-center justify-center gap-2"
            >
              Tentang Kami
            </Link>
          </div>

          {/* 4 Kartu Info Spasial */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-sky-200 shadow-sm">
              <div className="text-sky-600 font-bold text-[11px] tracking-wider">SISTEM KOORDINAT</div>
              <div className="text-slate-800 font-extrabold text-sm mt-1">WGS 84 / UTM 49S</div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-sky-200 shadow-sm">
              <div className="text-sky-600 font-bold text-[11px] tracking-wider">FOKUS RISET</div>
              <div className="text-slate-800 font-extrabold text-sm mt-1">Marine Remote Sensing</div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-sky-200 shadow-sm">
              <div className="text-sky-600 font-bold text-[11px] tracking-wider">PLATFORM WEBGIS</div>
              <div className="text-slate-800 font-extrabold text-sm mt-1">Marine Re-Port</div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-sky-200 shadow-sm">
              <div className="text-sky-600 font-bold text-[11px] tracking-wider">SEKRETARIAT</div>
              <div className="text-slate-800 font-extrabold text-sm mt-1">Bulusan, Tembalang</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PITA STATISTIK */}
      <section className="bg-gradient-to-r from-sky-500 to-blue-600 text-white py-10 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-sky-400/50">
            <div className="pt-2 md:pt-0">
              <div className="text-3xl md:text-4xl font-black">2003</div>
              <div className="text-xs text-sky-100 font-semibold uppercase tracking-wider mt-1">
                Tahun Berdiri Resmi
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl md:text-4xl font-black">8</div>
              <div className="text-xs text-sky-100 font-semibold uppercase tracking-wider mt-1">
                Divisi Operasional
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl md:text-4xl font-black">10+</div>
              <div className="text-xs text-sky-100 font-semibold uppercase tracking-wider mt-1">
                Kategori Data Spasial
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl md:text-4xl font-black">23+</div>
              <div className="text-xs text-sky-100 font-semibold uppercase tracking-wider mt-1">
                Tahun Dedikasi Riset
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOKUS RISET & TEKNOLOGI SPASIAL */}
      <section className="py-20 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="px-3.5 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-bold uppercase tracking-wider">
              Bidang Keilmuan
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
              Fokus Riset & Teknologi Spasial
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Tiga pilar utama pengembangan kompetensi geospasial kelautan di UKM-F REGISTER
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-sky-500/20">
                  <Satellite size={28} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3">Penginderaan Jauh</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Pengolahan citra satelit (Sentinel, Landsat, MODIS) untuk analisis dinamika laut, suhu permukaan laut (SST), sebaran klorofil-a, dan perubahan garis pantai.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                <span className="text-[11px] font-bold px-2.5 py-1 bg-sky-50 text-sky-600 rounded-md">SST & Klorofil</span>
                <span className="text-[11px] font-bold px-2.5 py-1 bg-sky-50 text-sky-600 rounded-md">Mangrove & Lamun</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 border-t-4 border-t-blue-600 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-blue-500/20">
                  <Compass size={28} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3">Sistem Informasi Geografis</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Analisis spasial terintegrasi, pemetaan batimetri perairan dangkal, mitigasi bencana pesisir, serta pemodelan zonasi kawasan konservasi perairan.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                <span className="text-[11px] font-bold px-2.5 py-1 bg-sky-50 text-sky-600 rounded-md">Batimetri</span>
                <span className="text-[11px] font-bold px-2.5 py-1 bg-sky-50 text-sky-600 rounded-md">Pemetaan Pesisir</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 border-t-4 border-t-cyan-500 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-sky-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-cyan-500/20">
                  <Database size={28} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3">WebGIS & Database</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Pengembangan platform Marine Re-Port Geoportal untuk menginventarisasi dan memvisualisasikan dataset spasial oseanografi secara interaktif.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                <span className="text-[11px] font-bold px-2.5 py-1 bg-sky-50 text-sky-600 rounded-md">Marine Report</span>
                <span className="text-[11px] font-bold px-2.5 py-1 bg-sky-50 text-sky-600 rounded-md">GeoJSON & Raster</span>
              </div>
            </div>
          </div>

          <div className="mt-14 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-2">
                <Cpu size={20} className="text-sky-500" />
                <h3 className="text-base font-extrabold text-slate-900">
                  Ekosistem Perangkat & Teknologi Spasial
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                Digunakan dalam diklat & riset anggota
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {spatialTools.map((tool, idx) => (
                <div
                  key={idx}
                  className="bg-sky-50/50 hover:bg-sky-50 border border-sky-100 rounded-xl p-3.5 text-center transition"
                >
                  <div className="text-xs font-extrabold text-slate-800">{tool.name}</div>
                  <div className="text-[11px] text-sky-600 font-medium mt-1">{tool.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BANNER PENUTUP */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left max-w-2xl">
              <span className="text-sky-400 text-xs font-bold uppercase tracking-wider">
                Kolaborasi & Eksplorasi Data
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2 mb-3">
                Akses Peta & Dataset Spasial Kelautan di Marine Register Geoportal
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Temukan kompilasi data batimetri, ekosistem mangrove, suhu permukaan laut, hingga hasil pemetaan survei lapangan tim REGISTER Undip.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                to="/geoportal"
                className="bg-sky-500 hover:bg-sky-400 text-white font-bold px-7 py-3.5 rounded-full text-sm transition shadow-lg flex items-center justify-center gap-2"
              >
                <Layers size={18} />
                Buka Geoportal
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-7 py-3.5 rounded-full text-sm transition flex items-center justify-center gap-2"
              >
                Kontak Kami <ExternalLink size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;