import React from 'react';
import { ExternalLink, MapPin, Compass, MessageSquare, Navigation } from 'lucide-react';

export const socialLinks = [
  {
    name: 'Instagram',
    handle: '@register_undip',
    url: 'https://www.instagram.com/register_undip',
    desc: 'Dokumentasi kegiatan, info diklat spasial, publikasi infografis, dan kabar terbaru UKM-F REGISTER.',
    badgeColor: 'bg-pink-50 text-pink-600 border-pink-200',
    icon: (className = 'w-5 h-5') => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'REGISTER UNDIP',
    url: 'https://www.linkedin.com/company/register-undip/',
    desc: 'Jejaring profesional, rekam jejak riset anggota, prestasi kompetisi geospasial, dan kemitraan.',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: (className = 'w-5 h-5') => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    handle: '@registerfpik',
    url: 'https://www.youtube.com/@registerfpik',
    desc: 'Video profil organisasi, rekaman webinar geospasial, tutorial GIS/remote sensing, dan aftermovie.',
    badgeColor: 'bg-red-50 text-red-600 border-red-200',
    icon: (className = 'w-5 h-5') => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    handle: 'Register Undip',
    url: 'https://www.facebook.com/register.undip.9',
    desc: 'Arsip dokumentasi kegiatan akademik, pengabdian masyarakat, dan publikasi resmi UKM-F REGISTER.',
    badgeColor: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    icon: (className = 'w-5 h-5') => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    handle: '@registerundip',
    url: 'https://www.tiktok.com/@registerundip',
    desc: 'Konten edukasi singkat seputar pemetaan kelautan, tips olah data spasial, dan keseruan kegiatan anggota.',
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
    icon: (className = 'w-5 h-5') => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    name: 'X (Twitter)',
    handle: '@Register_Undip',
    url: 'https://x.com/Register_Undip',
    desc: 'Pembaruan cepat informasi kegiatan, utas literasi geospasial kelautan, dan komunikasi publik.',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: (className = 'w-5 h-5') => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

const Contact = () => {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Halaman */}
        <section className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sky-50 text-sky-600 rounded-full text-xs font-bold uppercase tracking-wider border border-sky-200">
            <MessageSquare size={14} /> Kanal Resmi & Media Sosial
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 mb-3">
            Kontak Kami
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Terhubung langsung dengan <strong className="text-slate-900">UKM-F REGISTER FPIK Universitas Diponegoro</strong> melalui kanal media sosial resmi atau kunjungi sekretariat kami.
          </p>
        </section>

        {/* Grid 6 Kartu Media Sosial */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-2xl border-2 border-slate-200 hover:border-sky-500 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${item.badgeColor}`}>
                    {item.icon('w-6 h-6')}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 group-hover:text-sky-600 transition">
                    Kunjungi <ExternalLink size={14} />
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-sky-600 transition">
                  {item.name}
                </h2>
                <p className="text-xs font-bold text-sky-600 mt-0.5 mb-3">
                  {item.handle}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-600">
                <span>Buka Profil {item.name}</span>
                <span>&rarr;</span>
              </div>
            </a>
          ))}
        </section>

        {/* Informasi Sekretariat UKM (Office REGISTER) + Google Maps */}
        <section className="bg-sky-50/70 border-2 border-sky-200 rounded-3xl p-6 sm:p-8 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-sky-500 text-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <MapPin size={24} />
              </div>
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                  Sekretariat UKM-F REGISTER
                </span>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                  Office REGISTER
                </h3>
                <p className="text-slate-700 text-sm mt-2 leading-relaxed font-medium">
                  Jl. Gondang Timur IV No.50, RT.004/RW.01, Bulusan, Kec. Tembalang, Kota Semarang, Jawa Tengah 50277
                </p>
                <p className="text-xs text-slate-500 mt-1.5 font-mono">
                  Plus Code: WCPV+5V Bulusan, Kota Semarang
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="bg-white border border-sky-200 rounded-xl px-4 py-2.5 flex items-center gap-2.5 shadow-sm">
                <Compass size={18} className="text-sky-500" />
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Koordinat Sekretariat</div>
                  <div className="text-xs font-mono font-extrabold text-slate-800">07°03'52"S 110°26'27"E</div>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Office+REGISTER+Jl.+Gondang+Timur+IV+No.50+Bulusan+Tembalang+Semarang"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs px-5 py-3.5 rounded-xl transition shadow-sm"
              >
                <Navigation size={15} />
                Buka di Google Maps
              </a>
            </div>
          </div>

          {/* Pratinjau Peta Google Maps */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border-2 border-sky-200 shadow-md bg-white h-64 sm:h-72">
              <iframe
                title="Lokasi Office REGISTER"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Jl.%20Gondang%20Timur%20IV%20No.50,%20Bulusan,%20Tembalang,%20Semarang&t=&z=16&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Contact;
