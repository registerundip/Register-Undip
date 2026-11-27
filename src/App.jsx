import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';import { Menu, X } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Geoportal from './pages/Geoportal';
import Contact, { socialLinks } from './pages/Contact';

export const RegisterLogo = ({ size = "h-10" }) => (
  <div className="flex items-center gap-2">
<img 
      src={`${import.meta.env.BASE_URL}logo-register.png`}
      alt="REGISTER Undip" 
      className={`${size} w-auto object-contain fallback-hidden`}
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'flex';
      }}
    />
    <div className="hidden items-center justify-center bg-white rounded-full p-1 border-2 border-sky-500 shadow-sm">
      <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center font-black text-white text-lg">
        R
      </div>
    </div>
  </div>
);

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang Kami', path: '/about' },
    { name: 'Kontak Kami', path: '/contact' },
    { name: 'Marine Register Geoportal', path: '/geoportal' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-sky-500 shadow-md border-b border-sky-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <RegisterLogo size="h-12" />
            <div>
              <span className="text-white font-extrabold text-xl tracking-wider block">REGISTER</span>
              <span className="text-sky-100 text-xs font-medium tracking-tight">FPIK Universitas Diponegoro</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-1.5">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path} 
                className={`px-4 py-2 rounded-lg font-bold text-sm transition ${
                  location.pathname === link.path 
                    ? 'bg-white text-sky-600 shadow-sm' 
                    : 'text-white hover:bg-sky-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="lg:hidden bg-sky-600 border-b border-sky-700">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path} 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === link.path ? 'bg-white text-sky-600' : 'text-white hover:bg-sky-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans flex flex-col text-slate-800">
        <Navigation />
        
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/geoportal" element={<Geoportal />} />
          </Routes>
        </main>

        <footer className="bg-white border-t-2 border-sky-500 pt-12 pb-8 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-slate-200 pb-8 mb-8">
              <div className="flex items-center gap-3">
                <RegisterLogo size="h-10" />
                <div>
                  <span className="text-sky-600 font-bold text-lg block">REGISTER UNDIP</span>
                  <span className="text-slate-500 text-xs">Remote Sensing & GIS Technology Research</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {socialLinks.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    title={`${soc.name} (${soc.handle})`}
                    aria-label={soc.name}
                    className="bg-sky-50 p-3 rounded-full text-sky-600 hover:bg-sky-500 hover:text-white transition shadow-sm border border-sky-200"
                  >
                    {soc.icon('w-5 h-5')}
                  </a>
                ))}
              </div>
            </div>

            <div className="text-center text-slate-400 text-xs font-medium">
              <p>© {new Date().getFullYear()} REGISTER FPIK Universitas Diponegoro. All Rights Reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;