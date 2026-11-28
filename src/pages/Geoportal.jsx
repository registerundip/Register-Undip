import React from 'react';
import { Database, ChevronRight } from 'lucide-react';
import marpotPreview from '../assets/Marpot.png';

const Geoportal = () => {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-500 rounded-3xl p-8 md:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center gap-12">
          
          {/* Kolom Kiri: Deskripsi & Tombol ke WebGIS */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/20 text-white rounded-full text-xs font-bold mb-6 backdrop-blur-md">
              <Database size={16} /> PRODUK UNGGULAN DIVISI DATABASE
            </div>
            <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              Marine Re-Port Geoportal
            </h1>
            <p className="text-sky-50 text-sm md:text-base mb-8 leading-relaxed">
              Platform pemetaan terbuka milik REGISTER yang menginventarisasi puluhan dataset oseanografi. Akses data persebaran mangrove, dinamika arus laut, batimetri, hingga parameter kimia laut dalam satu antarmuka WebGIS interaktif.
            </p>
            
            <a 
              href="https://marinereport.vercel.app/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-sky-600 px-8 py-4 rounded-full font-extrabold hover:bg-sky-50 transition shadow-lg"
            >
              Buka Marine Geoportal
              <ChevronRight size={20} />
            </a>
          </div>

          {/* Kolom Kanan: Screenshot Antarmuka WebGIS */}
          <div className="flex-1 w-full">
            <a 
              href="https://marinereport.vercel.app/" 
              target="_blank" 
              rel="noreferrer"
              className="block rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl bg-sky-600/50 group"
            >
              <img 
                src={marpotPreview} 
                alt="Tampilan Antarmuka Marine Re-Port Geoportal" 
                className="w-full h-72 md:h-80 object-cover object-top group-hover:scale-105 transition duration-500"
              />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Geoportal;
