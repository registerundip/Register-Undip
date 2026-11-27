import React from 'react';
import { Compass, Target, CheckCircle2, History } from 'lucide-react';

const About = () => {
  const missions = [
    "Mengembangkan kompetensi keilmuan dan keterampilan teknis mahasiswa di bidang Penginderaan Jauh dan Sistem Informasi Geografis (SIG) kelautan.",
    "Mendorong budaya riset aplikatif serta publikasi ilmiah berbasis analisis data geospasial pesisir dan lautan.",
    "Membangun basis data spasial kelautan yang terstruktur dan terbuka melalui pengelolaan Marine Re-Port Geoportal.",
    "Menjalin kolaborasi aktif dengan akademisi, instansi riset, dan masyarakat dalam pemanfaatan teknologi geospasial."
  ];

  const divisions = [
    {
      name: 'SEKRETARIS',
      desc: 'Pengelolaan administrasi kesekretariatan, notulensi rapat, dan pengarsipan dokumen organisasi.'
    },
    {
      name: 'BENDAHARA',
      desc: 'Pengelolaan sirkulasi keuangan, penyusunan rencana anggaran, dan pembukuan kas UKM.'
    },
    {
      name: 'LITBANG',
      desc: 'Penelitian dan pengembangan mutu sumber daya manusia, kaderisasi, serta evaluasi internal.'
    },
    {
      name: 'DIKLAT',
      desc: 'Penyelenggaraan pendidikan, pelatihan teknis GIS/penginderaan jauh, dan peningkatan kapasitas keilmuan.'
    },
    {
      name: 'DATABASE',
      desc: 'Inventarisasi, standardisasi, dan pemeliharaan dataset spasial pada platform Marine Geoportal.'
    },
    {
      name: 'DANUS',
      desc: 'Pengembangan kewirausahaan dan pengelolaan dana usaha untuk mendukung kemandirian operasional.'
    },
    {
      name: 'HUMAS',
      desc: 'Manajemen komunikasi eksternal, jejaring kemitraan antar-lembaga, dan hubungan publik.'
    },
    {
      name: 'MEDIA',
      desc: 'Produksi identitas visual, dokumentasi kegiatan, dan pengelolaan publikasi media digital.'
    }
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* 1. DESKRIPSI UKM */}
        <section>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="px-4 py-1.5 bg-sky-50 text-sky-600 rounded-full text-xs font-bold uppercase tracking-wider border border-sky-200">
              Profil Organisasi
            </span>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 mb-3">
              Tentang UKM-F REGISTER
            </h1>
            <p className="text-sky-600 font-bold text-sm tracking-wide">
              "BE SPATIAL TO BE SPECIAL"
            </p>
          </div>

          <div className="bg-sky-50/60 border border-sky-200 rounded-3xl p-8 md:p-10 max-w-5xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-500 text-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <Compass size={26} />
              </div>
              <div className="space-y-4 text-slate-700 text-sm md:text-base leading-relaxed">
                <p>
                  <strong className="text-slate-900">REGISTER (Remote Sensing and Geographic Information System Technology Research)</strong> merupakan Unit Kegiatan Mahasiswa Fakultas (UKM-F) di bawah naungan Departemen Oseanografi, Fakultas Perikanan dan Ilmu Kelautan (FPIK), Universitas Diponegoro.
                </p>
                <p>
                  Organisasi ini hadir sebagai wadah pengembangan keilmuan, pelatihan teknis, dan riset terapan di bidang penginderaan jauh satelit serta Sistem Informasi Geografis (SIG) untuk mengkaji dinamika kelautan, pemetaan pesisir, dan pengelolaan sumber daya laut secara spasial.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. VISI & MISI */}
        <section className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Visi & Misi</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            {/* Kartu Visi */}
            <div className="md:col-span-5 bg-sky-500 text-white rounded-3xl p-8 shadow-md flex flex-col justify-center">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-black mb-4">Visi</h3>
              <p className="text-sky-50 text-sm md:text-base leading-relaxed font-medium">
                Menjadikan UKM-F REGISTER sebagai pusat pengembangan riset dan teknologi geospasial kelautan yang unggul, inovatif, dan berdaya saing tinggi di tingkat nasional maupun internasional.
              </p>
            </div>

            {/* Kartu Misi */}
            <div className="md:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <h3 className="text-2xl font-black text-slate-900 mb-6">Misi</h3>
              <ul className="space-y-4">
                {missions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <CheckCircle2 size={20} className="text-sky-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. ORGANOGRAM (DENGAN OUTLINE BIRU SERAGAM) */}
        <section>
          <div className="text-center mb-14">
            <span className="px-4 py-1.5 bg-sky-50 text-sky-600 rounded-full text-xs font-bold uppercase tracking-wider">
              Struktur Organisasi
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3">
              Organogram UKM-F REGISTER
            </h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full"></div>
          </div>

          {/* Baris 1: Pembina & Badan Pengawas (Sejajar di Atas + Outline Biru) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-sky-50/40 border-2 border-sky-500 rounded-2xl p-6 text-center shadow-sm flex flex-col justify-center">
              <h3 className="text-lg font-extrabold text-slate-900 uppercase tracking-wider">
                PEMBINA
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Dosen pembimbing akademik yang memberikan arahan keilmuan dan pengawasan organisasi.
              </p>
            </div>

            <div className="bg-sky-50/40 border-2 border-sky-500 rounded-2xl p-6 text-center shadow-sm flex flex-col justify-center">
              <h3 className="text-lg font-extrabold text-slate-900 uppercase tracking-wider">
                BADAN PENGAWAS
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Lembaga pengawas internal yang mengawal jalannya AD/ART dan evaluasi program kerja.
              </p>
            </div>
          </div>

          {/* Garis Penghubung ke Ketua */}
          <div className="w-0.5 h-8 bg-sky-400 mx-auto"></div>

          {/* Baris 2: Ketua Umum */}
          <div className="max-w-sm mx-auto">
            <div className="bg-sky-500 text-white border-2 border-sky-600 rounded-2xl p-6 text-center shadow-md">
              <h3 className="text-xl font-black uppercase tracking-wider">
                KETUA UMUM
              </h3>
              <p className="text-xs text-sky-100 mt-2 leading-relaxed">
                Penanggung jawab utama kebijakan strategis dan koordinasi seluruh elemen organisasi.
              </p>
            </div>
          </div>

          {/* Garis Penghubung ke Wakil Ketua */}
          <div className="w-0.5 h-8 bg-sky-400 mx-auto"></div>

          {/* Baris 3: Wakil Ketua */}
          <div className="max-w-sm mx-auto">
            <div className="bg-white border-2 border-sky-500 rounded-2xl p-6 text-center shadow-sm">
              <h3 className="text-lg font-extrabold text-slate-900 uppercase tracking-wider">
                WAKIL KETUA
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Mendampingi Ketua Umum serta mengoordinasikan kinerja harian seluruh divisi.
              </p>
            </div>
          </div>

          {/* Garis Penghubung ke 8 Divisi */}
          <div className="w-0.5 h-8 bg-sky-400 mx-auto"></div>
          <div className="hidden lg:block max-w-5xl mx-auto border-t-2 border-sky-400 mb-6"></div>

          {/* Baris 4: 8 Divisi Sejajar (Outline Biru + Rata Tengah + Capslock) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-4 lg:mt-0">
            {divisions.map((div, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border-2 border-sky-500 shadow-sm hover:bg-sky-50/40 transition text-center flex flex-col justify-center"
              >
                <h4 className="text-base font-black text-slate-900 uppercase tracking-wider mb-2.5">
                  {div.name}
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {div.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. SEJARAH SINGKAT */}
        <section className="max-w-5xl mx-auto pt-4">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center">
                <History size={24} />
              </div>
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Rekam Jejak</span>
                <h2 className="text-2xl font-extrabold text-slate-900">Sejarah Singkat</h2>
              </div>
            </div>

            <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
              <p>
                Cikal bakal berdirinya REGISTER bermula pada tahun <strong>2001</strong> melalui sebuah kelompok studi mahasiswa Oseanografi Universitas Diponegoro bernama <strong>Ocean Quantum</strong>, yang berfokus pada pendalaman pemetaan kelautan dan pengolahan data spasial.
              </p>
              <p>
                Seiring meningkatnya kebutuhan riset penginderaan jauh dan Sistem Informasi Geografis di bidang kelautan, kelompok studi ini kemudian diresmikan menjadi Unit Kegiatan Mahasiswa Fakultas pada tanggal <strong>8 Juli 2003</strong> dengan nama <strong>REGISTER (Remote Sensing and Geographic Information System Technology Research)</strong> hingga terus berkembang aktif sampai saat ini.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;