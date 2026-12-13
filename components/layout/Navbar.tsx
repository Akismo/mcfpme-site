import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../constants/navigation.ts';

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
    <nav
      className={`w-full z-50 ${
        isSticky ? 'fixed top-0 left-0 right-0 bg-white shadow-sm border-b border-gray-200' : 'relative bg-[#267C3C]'
      }`}
    >
      <div className="w-full mx-auto px-4 lg:px-8">
        <div className="flex items-center w-full h-16 lg:h-[72px]">
          <div className="flex items-center justify-start h-full">
            <Link to="/" className="flex items-center" aria-label="MCF-PME, retour à l'accueil">
              <img
                src="/assets/brand/logo-mark.png"
                alt=""
                width={40}
                height={40}
                className={`h-9 w-9 lg:h-10 lg:w-10 object-contain ${isSticky ? '' : 'brightness-0 invert'}`}
              />
            </Link>
          </div>

          <div className="flex-grow flex items-center justify-center h-full">
            <div className="hidden lg:flex items-center gap-1">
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
                    className={`px-4 py-2 text-sm font-semibold transition-colors ${
                      isSticky
                        ? isLinkActive(link.path)
                          ? 'text-[#B45309]'
                          : 'text-gray-700 hover:text-[#267C3C]'
                        : isLinkActive(link.path)
                          ? 'text-white'
                          : 'text-gray-200 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>

                  {link.subLinks && (
                    <div
                      className={`absolute top-full left-0 w-72 pt-2 transition-opacity ${
                        openDropdown === link.name ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      <div className="bg-white border border-gray-200 p-2">
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className="block p-3 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <span className="block font-semibold text-[#267C3C]">{sub.name}</span>
                            <span className="block text-gray-600 text-xs mt-0.5">{sub.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="menu-mobile"
              aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className={`lg:hidden p-2 ${isSticky ? 'text-[#267C3C]' : 'text-white'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        id="menu-mobile"
        className={`fixed inset-0 bg-[#267C3C] z-[100] lg:hidden ${isMenuOpen ? '' : 'hidden'}`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex flex-col h-full p-8 pt-20">
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Fermer le menu"
            className="absolute top-5 right-5 p-2 text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                tabIndex={isMenuOpen ? 0 : -1}
                className="text-xl font-bold text-white py-4 border-b border-white/15"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
