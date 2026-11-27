import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, ChevronRight, Share2, Check, Loader2, ArrowRight, Newspaper } from 'lucide-react';
import { SHEET_ID, SHEET_NAME } from '../sheetConfig';

const fallbackActivities = [
  {
    judul: "BRIN Terima Kunjungan Mahasiswa UNDIP, Perkuat Literasi Riset Geospasial",
    kategori: "Kunjungan & Riset",
    tanggal: "23 April 2026",
    ringkasan: "Badan Riset dan Inovasi Nasional (BRIN) menerima kunjungan UKM-F Register FPIK Undip ke Kawasan Sains dan Teknologi (KST) Bandung untuk memperkuat literasi riset penginderaan jauh dan SIG.",
    isi_lengkap: `Bandung - Humas REGISTER. Badan Riset dan Inovasi Nasional (BRIN) memperkuat pengembangan sumber daya manusia unggul melalui kolaborasi dengan perguruan tinggi. Upaya tersebut diwujudkan melalui penerimaan kunjungan Unit Kegiatan Mahasiswa Fakultas (UKM-F) Register, Fakultas Perikanan dan Ilmu Kelautan Universitas Diponegoro ke Kawasan Sains dan Teknologi (KST) Bandung.

Kunjungan ini bertujuan meningkatkan pemahaman aplikatif mahasiswa di bidang teknologi informasi geospasial, khususnya penginderaan jauh (remote sensing) dan sistem informasi geografis (GIS). Pengalaman langsung di lingkungan riset sangat penting untuk membekali mahasiswa menghadapi tantangan riset kelautan modern.

Melalui diskusi interaktif bersama para peneliti, anggota REGISTER mendapatkan gambaran konkret dalam menyusun penelitian tugas akhir sekaligus meningkatkan kapasitas keilmuan serta membuka peluang kolaborasi riset berkelanjutan.`,
    foto: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=1000"
  },
  {
    judul: "Diklat Spasial & Pemetaan Dasar Oseanografi 2026",
    kategori: "Diklat Internal",
    tanggal: "15 Oktober 2026",
    ringkasan: "Pelatihan intensif pengolahan citra satelit dan pemetaan dasar menggunakan QGIS serta Google Earth Engine bagi anggota baru REGISTER.",
    isi_lengkap: `Semarang - Divisi Diklat REGISTER kembali menyelenggarakan kegiatan Pendidikan dan Latihan (Diklat) Spasial bagi seluruh anggota baru UKM-F REGISTER FPIK Universitas Diponegoro.

Materi yang disampaikan mencakup pengenalan sistem koordinat, digitasi peta pesisir, ekstraksi data suhu permukaan laut (SST), hingga analisis indeks vegetasi mangrove menggunakan citra satelit Sentinel-2.

Melalui diklat ini, setiap anggota diharapkan mampu mengolah data spasial kelautan secara mandiri untuk mendukung riset maupun kompetisi geospasial tingkat nasional.`,
    foto: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
  },
  {
    judul: "Pembaruan Dataset Batimetri dan Kelerengan Pantai di Marine Geoportal",
    kategori: "Database & WebGIS",
    tanggal: "28 September 2026",
    ringkasan: "Divisi Database merilis pembaruan layer spasial pesisir Jawa Tengah dan Kepulauan Karimunjawa pada platform Marine Re-Port Geoportal.",
    isi_lengkap: `Semarang - Dalam rangka menyediakan akses data spasial kelautan yang terbuka dan terstruktur, Divisi Database REGISTER melakukan pembaruan data pada platform Marine Re-Port Geoportal.

Pembaruan kali ini meliputi layer batimetri perairan dangkal, klasifikasi tutupan lahan mangrove, serta data parameter oseanografi hasil survei lapangan dan pengolahan citra satelit di wilayah perairan Jepara dan Karimunjawa.

Seluruh mahasiswa dan peneliti dapat memanfaatkan dataset tersebut sebagai referensi awal kajian pesisir dan kelautan.`,
    foto: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    judul: "Survei Ground-Checking Ekosistem Mangrove Pesisir Utara Jawa",
    kategori: "Riset Lapangan",
    tanggal: "12 Agustus 2026",
    ringkasan: "Tim riset REGISTER melaksanakan validasi lapangan kerapatan kanopi dan identifikasi spesies mangrove untuk kalibrasi data penginderaan jauh.",
    isi_lengkap: `Jepara - Tim riset UKM-F REGISTER melaksanakan kegiatan pengambilan data lapangan (ground-checking) pada kawasan ekosistem mangrove di pesisir utara Jawa Tengah.

Kegiatan ini dilakukan untuk memvalidasi hasil klasifikasi citra satelit dengan kondisi kerapatan kanopi serta dominansi spesies mangrove di lapangan secara akurat.

Hasil dari kegiatan ini tidak hanya menjadi bahan publikasi ilmiah organisasi, tetapi juga diintegrasikan ke dalam basis data spasial REGISTER.`,
    foto: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000"
  }
];

const Activities = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [articles, setArticles] = useState(fallbackActivities);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Ambil parameter URL (?idx=0 atau ?all=true)
  const isAllView = searchParams.get('all') === 'true';
  const activeIndex = parseInt(searchParams.get('idx') || '0', 10);

  useEffect(() => {
    if (!SHEET_ID || SHEET_ID === 'MASUKKAN_ID_GOOGLE_SHEETS_DISINI') {
      setLoading(false);
      return;
    }

    fetch(`https://opensheet.elk.sh/${SHEET_ID}/${SHEET_NAME}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setArticles([...data].reverse());
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal memuat aktivitas:", err);
        setLoading(false);
      });
  }, []);

  const currentArticle = articles[activeIndex] || articles[0];

  const handleSelectArticle = (index) => {
    setSearchParams({ idx: index.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Sub-Header Banner seperti Portal Berita */}
      <div className="bg-slate-900 text-white py-5 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
            {isAllView ? 'Semua Aktivitas REGISTER' : 'Detail Aktivitas'}
          </h1>
          <span className="text-xs text-sky-400 font-semibold hidden sm:inline">
            UKM-F REGISTER • FPIK UNDIP
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-sky-500">
            <Loader2 className="animate-spin mb-3" size={40} />
            <p className="text-sm font-medium text-slate-500">Memuat aktivitas...</p>
          </div>
        ) : isAllView ? (
          /* --- MODE TAMPILAN SEMUA AKTIVITAS (Saat klik "Semua >") --- */
          <div>
            <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-8">
              <Link to="/" className="text-sky-600 font-semibold hover:underline">Beranda</Link>
              <ChevronRight size={14} />
              <span className="text-slate-700 font-medium">Semua Aktivitas</span>
            </nav>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((item, idx) => (
                <article
                  key={idx}
                  onClick={() => handleSelectArticle(idx)}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-sky-400 transition duration-300 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="h-48 overflow-hidden relative bg-slate-100">
                      <img
                        src={item.foto || fallbackActivities[0].foto}
                        alt={item.judul}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 bg-sky-500 text-white rounded-full text-xs font-bold shadow">
                        {item.kategori || 'Aktivitas'}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium mb-2">
                        <Calendar size={14} /> <span>{item.tanggal}</span>
                      </div>
                      <h2 className="text-lg font-extrabold text-slate-900 mb-2 line-clamp-2 group-hover:text-sky-600 transition">
                        {item.judul}
                      </h2>
                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                        {item.ringkasan}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-sky-600 font-bold text-xs flex items-center gap-1">
                      Baca Selengkapnya <ArrowRight size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* --- MODE DETAIL PORTAL BERITA (2 KOLOM SEPERTI CONTOH) --- */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* KOLOM KIRI: ARTIKEL UTAMA (8 Kolom) */}
            <div className="lg:col-span-8">
              {/* Breadcrumb */}
              <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-5">
                <Link to="/" className="text-sky-600 font-semibold hover:underline">Beranda</Link>
                <ChevronRight size={14} />
                <button
                  onClick={() => setSearchParams({ all: 'true' })}
                  className="text-sky-600 font-semibold hover:underline"
                >
                  Aktivitas
                </button>
                <ChevronRight size={14} />
                <span className="text-slate-500 line-clamp-1 max-w-xs sm:max-w-md">
                  {currentArticle.judul}
                </span>
              </nav>

              {/* Judul Utama Artikel */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-3">
                {currentArticle.judul}
              </h2>

              {/* Tanggal & Kategori */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-4">
                <span>Diterbitkan pada <strong className="text-slate-700">{currentArticle.tanggal}</strong></span>
                <span>•</span>
                <span className="px-2.5 py-0.5 bg-sky-50 text-sky-600 font-bold rounded-full border border-sky-100">
                  {currentArticle.kategori || 'Aktivitas'}
                </span>
              </div>

              {/* Tombol Bagikan / Salin Tautan */}
              <div className="flex items-center gap-2 mb-6">
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 hover:bg-sky-500 text-sky-600 hover:text-white text-xs font-bold transition border border-sky-200"
                >
                  {copied ? <Check size={14} /> : <Share2 size={14} />}
                  {copied ? 'Tautan Disalin!' : 'Bagikan Aktivitas'}
                </button>
              </div>

              {/* Foto Utama Artikel */}
              <div className="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mb-8 shadow-sm">
                <img
                  src={currentArticle.foto || fallbackActivities[0].foto}
                  alt={currentArticle.judul}
                  className="w-full max-h-[460px] object-cover"
                />
              </div>

              {/* Isi Artikel Multi-Paragraf */}
              <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
                {currentArticle.isi_lengkap || currentArticle.ringkasan}
              </div>
            </div>

            {/* KOLOM KANAN: SIDEBAR AKTIVITAS TERBARU (4 Kolom) */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                
                {/* Header Sidebar */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
                    <Newspaper size={18} className="text-sky-500" />
                    <span>Aktivitas Terbaru</span>
                  </div>
                  <button
                    onClick={() => setSearchParams({ all: 'true' })}
                    className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-0.5"
                  >
                    Semua <ChevronRight size={14} />
                  </button>
                </div>

                {/* Daftar Thumbnail + Judul di Sidebar */}
                <div className="space-y-4">
                  {articles.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={idx}
                        onClick={() => handleSelectArticle(idx)}
                        className={`flex gap-3.5 p-2 rounded-xl cursor-pointer transition ${
                          isActive
                            ? 'bg-sky-50 border border-sky-200'
                            : 'hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        <img
                          src={item.foto || fallbackActivities[0].foto}
                          alt={item.judul}
                          className="w-24 h-16 rounded-lg object-cover flex-shrink-0 bg-slate-100"
                        />
                        <div className="flex flex-col justify-between">
                          <h3
                            className={`text-xs font-bold leading-snug line-clamp-2 ${
                              isActive ? 'text-sky-600' : 'text-slate-800 hover:text-sky-600'
                            }`}
                          >
                            {item.judul}
                          </h3>
                          <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                            <Calendar size={11} /> {item.tanggal}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Box Informasi Tambahan di Bawah Sidebar */}
                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5">
                  <h4 className="text-sm font-extrabold text-slate-900 mb-1.5">
                    Publikasi & Dokumentasi
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Ikuti perkembangan riset penginderaan jauh, diklat GIS, dan kegiatan lapangan UKM-F REGISTER FPIK Undip.
                  </p>
                  <a
                    href="https://www.instagram.com/register_undip"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-full bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold py-2.5 rounded-xl transition shadow-sm"
                  >
                    Kunjungi Instagram @register_undip
                  </a>
                </div>

              </div>
            </aside>

          </div>
        )}
      </div>
    </div>
  );
};

export default Activities;