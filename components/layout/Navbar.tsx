import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../constants/navigation.ts';

/**
 * Navbar - Architecture "20/80 Open Branding"
 * Logo : 20% (Sans bordures/encapsulation)
 * Navigation & Actions : 80%
 */
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  const logoUrl = "https://i.postimg.cc/wTdzHJR8/logo2-removebg-preview.png";

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLinkActive = (path: string) => {
    const basePath = path.split('?')[0];
    if (basePath === '/' && location.pathname === '/') return true;
    if (basePath !== '/' && location.pathname.startsWith(basePath)) return true;
    return false;
  };

  return (
    <nav className={`w-full z-50 transition-all duration-500 ${
      isSticky 
        ? 'fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-xl shadow-xl py-0 border-b border-gray-100' 
        : 'relative bg-[#267C3C] py-0 border-b border-white/5'
    }`}>
      <div className="w-full mx-auto px-4 lg:px-8">
        <div className="flex items-center w-full h-16 lg:h-20">
          
          {/* --- ZONE LOGO (Exactement 20%) --- */}
          <div className="basis-1/5 flex items-center justify-start h-full">
            <Link to="/" className="flex items-center group">
              <img 
                src={logoUrl} 
                alt="Logo MCF-PME" 
                className={`w-full max-w-[85px] lg:max-w-[110px] h-auto object-contain transition-all duration-500 ${
                  !isSticky ? 'brightness-0 invert' : ''
                }`}
              />
            </Link>
          </div>

          {/* --- ZONE NAVIGATION & ACTIONS (Exactement 80%) --- */}
          <div className="basis-4/5 flex items-center justify-between h-full pl-6">
            
            {/* Menu Principal (Prend l'espace restant) */}
            <div className="hidden lg:flex flex-grow items-center justify-center space-x-1">
              {NAV_LINKS.map((link) => (
                <div 
                  key={link.name} 
                  className="relative group h-full flex items-center"
                  onMouseEnter={() => link.subLinks && setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
                      isSticky 
                        ? (isLinkActive(link.path) ? 'text-[#EC7E2F] bg-orange-50' : 'text-[#267C3C] hover:text-[#EC7E2F] hover:bg-gray-50')
                        : (isLinkActive(link.path) ? 'text-white bg-white/10' : 'text-[#BEDBC8] hover:text-white hover:bg-white/5')
                    }`}
                  >
                    {link.name}
                    {link.subLinks && (
                      <svg className={`w-3 h-3 opacity-50 transition-transform duration-300 ${openDropdown === link.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {link.subLinks && (
                    <div className={`absolute top-full left-1/2 -translate-x-1/2 w-72 pt-2 transition-all duration-300 z-[70] ${
                      openDropdown === link.name ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
                    }`}>
                      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-2 overflow-hidden">
                        {link.subLinks.map((sub) => (
                          <Link 
                            key={sub.name}
                            to={sub.path}
                            className="flex flex-col p-4 rounded-2xl hover:bg-gray-50 transition-colors group/sub"
                          >
                            <span className="text-[#267C3C] font-black text-xs group-hover/sub:text-[#EC7E2F] transition-colors">{sub.name}</span>
                            <span className="text-gray-400 text-[9px] font-medium mt-0.5">{sub.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Boutons d'Action (Alignés à droite dans les 80%) */}
            <div className="flex items-center justify-end gap-4">
               <Link 
                  to="/contact" 
                  className={`hidden sm:inline-flex items-center px-6 py-3 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0 ${
                    isSticky 
                      ? 'bg-[#267C3C] text-white hover:bg-[#EC7E2F] shadow-green-900/10' 
                      : 'bg-[#EC7E2F] text-white hover:bg-white hover:text-[#267C3C]'
                  }`}
                >
                  Adhérer maintenant
                </Link>

                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className={`lg:hidden p-2.5 rounded-xl transition-all ${
                    isSticky ? 'bg-gray-100 text-[#267C3C]' : 'bg-white/10 text-white'
                  }`}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[#267C3C] z-[100] transition-all duration-500 lg:hidden ${
        isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
      }`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 p-4 bg-white/10 rounded-2xl text-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <Link key={link.name} to={link.path} onClick={() => setIsMenuOpen(false)} className="text-3xl font-black text-white uppercase tracking-tighter p-4 hover:text-[#EC7E2F]">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};