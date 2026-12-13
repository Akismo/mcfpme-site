import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../constants/navigation.ts';

/**
 * Navbar - Architecture "20/80 Open Branding"
 * Logo : 20% (monogramme local, plus aucune dépendance à un hébergeur d'images)
 * Navigation & Actions : 80%
 */
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 120);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  // Ferme le menu mobile à chaque changement de page
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const isLinkActive = (path: string) => {
    const basePath = path.split('?')[0];
    if (basePath === '/' && location.pathname === '/') return true;
    if (basePath !== '/' && location.pathname.startsWith(basePath)) return true;
    return false;
  };

  return (
    <nav className={`w-full z-50 transition-all duration-500 ${
      isSticky
        ? 'fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-100'
        : 'relative bg-[#267C3C] border-b border-white/5'
    }`}>
      <div className="w-full mx-auto px-4 lg:px-8">
        <div className="flex items-center w-full h-16 lg:h-20">

          {/* --- ZONE LOGO --- */}
          <div className="basis-1/5 flex items-center justify-start h-full">
            <Link to="/" className="flex items-center gap-3" aria-label="MCF-PME, retour à l'accueil">
              <img
                src="/assets/brand/logo-mark.png"
                alt=""
                width={44}
                height={44}
                className={`h-9 w-9 lg:h-11 lg:w-11 object-contain transition-all ${
                  isSticky ? '' : 'brightness-0 invert'
                }`}
              />
            </Link>
          </div>

          {/* --- ZONE NAVIGATION & ACTIONS --- */}
          <div className="basis-4/5 flex items-center justify-between h-full pl-4 lg:pl-6">

            <div className="hidden lg:flex flex-grow items-center justify-center gap-1">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.name}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => link.subLinks && setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => link.subLinks && setOpenDropdown(link.name)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenDropdown(null);
                  }}
                >
                  <Link
                    to={link.path}
                    aria-current={isLinkActive(link.path) ? 'page' : undefined}
                    aria-expanded={link.subLinks ? openDropdown === link.name : undefined}
                    className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-colors flex items-center gap-2 whitespace-nowrap ${
                      isSticky
                        ? (isLinkActive(link.path) ? 'text-[#B45309] bg-orange-50' : 'text-[#267C3C] hover:text-[#B45309] hover:bg-gray-50')
                        : (isLinkActive(link.path) ? 'text-white bg-white/15' : 'text-[#D8E9DF] hover:text-white hover:bg-white/10')
                    }`}
                  >
                    {link.name}
                    {link.subLinks && (
                      <svg
                        className={`w-3 h-3 transition-transform ${openDropdown === link.name ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {link.subLinks && (
                    <div className={`absolute top-full left-1/2 -translate-x-1/2 w-72 pt-2 transition-opacity duration-200 z-[70] ${
                      openDropdown === link.name ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}>
                      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-2">
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className="flex flex-col p-4 rounded-xl hover:bg-gray-50 focus:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#267C3C]"
                          >
                            <span className="text-[#267C3C] font-black text-sm">{sub.name}</span>
                            <span className="text-gray-600 text-xs mt-0.5">{sub.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3">
              <Link
                to="/contact"
                className={`hidden sm:inline-flex items-center px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-colors ${
                  isSticky
                    ? 'bg-[#267C3C] text-white hover:bg-[#B45309]'
                    : 'bg-[#B45309] text-white hover:bg-white hover:text-[#267C3C]'
                }`}
              >
                Adhérer maintenant
              </Link>

              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-controls="menu-mobile"
                aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                className={`lg:hidden p-2.5 rounded-xl transition-colors ${
                  isSticky ? 'bg-gray-100 text-[#267C3C]' : 'bg-white/15 text-white'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
      <div
        id="menu-mobile"
        className={`fixed inset-0 bg-[#267C3C] z-[100] transition-transform duration-300 lg:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex flex-col h-full p-8 pt-24">
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Fermer le menu"
            className="absolute top-6 right-6 p-3 bg-white/15 rounded-xl text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                tabIndex={isMenuOpen ? 0 : -1}
                className="text-2xl font-black text-white uppercase tracking-tight p-4 rounded-xl hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              tabIndex={isMenuOpen ? 0 : -1}
              className="mt-6 text-center bg-[#B45309] text-white font-black uppercase tracking-widest text-sm p-4 rounded-xl"
            >
              Adhérer maintenant
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
