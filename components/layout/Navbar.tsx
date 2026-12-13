import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../constants/navigation.ts';
import { SITE_CONFIG } from '../../constants/site.ts';

import { focusPageContent } from '../../store/hooks/useRouteFocus.ts';

/**
 * Barre de navigation collante (sticky : elle reste dans le flux, donc sans
 * saut de mise en page au défilement). Fond vert, texte blanc (5,21:1).
 */
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const parentRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const suppressOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 120);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      if (!dialog.contains(current)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktop);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!openDropdown) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const parent = parentRefs.current[openDropdown];
      const active = document.activeElement;
      if (parent && active !== parent && parent.closest('li')?.contains(active)) {
        suppressOpenRef.current = true;
        parent.focus();
        suppressOpenRef.current = false;
      }
      setOpenDropdown(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [openDropdown]);

  const onSubmenuKeyDown = (e: React.KeyboardEvent<HTMLLIElement>, name: string) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const parent = parentRefs.current[name];
    const items = Array.from(
      e.currentTarget.querySelectorAll('[data-submenu] a'),
    ) as HTMLAnchorElement[];
    const index = items.indexOf(document.activeElement as HTMLAnchorElement);
    e.preventDefault();
    if (e.key === 'ArrowDown') {
      setOpenDropdown(name);
      const next = index < 0 ? items[0] : items[index + 1];
      window.setTimeout(() => next?.focus(), 0);
    } else if (index === 0) {
      parent?.focus();
    } else if (index > 0) {
      items[index - 1].focus();
    }
  };

  const isLinkActive = (path: string) => {
    const basePath = path.split('?')[0];
    if (basePath === '/') return location.pathname === '/';
    return location.pathname.startsWith(basePath);
  };

  return (
    <nav ref={navRef} aria-label="Navigation principale" className="mcf-dark-surface sticky top-0 z-50 w-full bg-brand">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between lg:h-16">
          <Link
            to="/"
            tabIndex={isScrolled ? 0 : -1}
            aria-hidden={!isScrolled}
            className={`order-first font-display text-2xl leading-none text-white transition-opacity lg:order-last ${
              isScrolled ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            {SITE_CONFIG.name}
          </Link>

          <ul className="hidden h-full items-center gap-1 lg:flex">
            {NAV_LINKS.map((link, linkIndex) => {
              const active = isLinkActive(link.path);
              const hasSub = Boolean(link.subLinks);
              const submenuId = `sous-menu-${linkIndex}`;
              return (
                <li
                  key={link.name}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => hasSub && setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => hasSub && !suppressOpenRef.current && setOpenDropdown(link.name)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenDropdown(null);
                  }}
                  onKeyDown={hasSub ? (e) => onSubmenuKeyDown(e, link.name) : undefined}
                >
                  <Link
                    to={link.path}
                    ref={(node) => {
                      parentRefs.current[link.name] = node;
                    }}
                    aria-current={active ? 'page' : undefined}
                    aria-expanded={hasSub ? openDropdown === link.name : undefined}
                    aria-controls={hasSub ? submenuId : undefined}
                    className={`mcf-target inline-flex items-center border-b-2 px-4 text-sm font-semibold text-white transition-colors hover:border-white/60 ${
                      active ? 'border-white' : 'border-transparent'
                    }`}
                  >
                    {link.name}
                  </Link>

                  {link.subLinks && (
                    <div
                      id={submenuId}
                      data-submenu
                      hidden={openDropdown !== link.name}
                      className="absolute left-0 top-full w-72 pt-1"
                    >
                      <ul className="mcf-light-surface rounded border border-line bg-white p-2">
                        {link.subLinks.map((sub) => (
                          <li key={sub.name}>
                            <Link
                              to={sub.path}
                              className="block rounded p-3 hover:bg-surface"
                            >
                              <span className="block text-sm font-semibold text-brand-dark">
                                {sub.name}
                              </span>
                              <span className="mt-0.5 block text-xs text-body">{sub.desc}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            className="mcf-target -mr-2 ml-auto inline-flex items-center gap-2 px-2 text-sm font-semibold text-white lg:hidden"
          >
            Menu
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        onClick={(e) => {
          const anchor = (e.target as HTMLElement).closest('a');
          if (!anchor || anchor.getAttribute('href')?.startsWith('tel:')) return;
          setIsMenuOpen(false);
          // Même page : aucun changement de pathname, le focus ne doit pas rester dans le menu fermé.
          const targetPath = (anchor.getAttribute('href') ?? '').replace(/^#/, '').split(/[?#]/)[0];
          if (targetPath === location.pathname) focusPageContent();
        }}
        className={`fixed inset-0 z-[100] overflow-y-auto bg-brand lg:hidden ${isMenuOpen ? '' : 'hidden'}`}
      >
        <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 pb-10 pt-3 sm:px-6">
          <button
            ref={closeRef}
            type="button"
            onClick={() => {
              setIsMenuOpen(false);
              toggleRef.current?.focus();
            }}
            className="mcf-target -mr-2 ml-auto inline-flex items-center gap-2 px-2 text-sm font-semibold text-white"
          >
            Fermer
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <ul className="mt-6">
            {NAV_LINKS.map((link) => (
              <li key={link.name} className="border-b border-white/20">
                <Link
                  to={link.path}
                  aria-current={isLinkActive(link.path) ? 'page' : undefined}
                  className="mcf-target flex items-center py-3 font-display text-3xl text-white"
                >
                  {link.name}
                </Link>
                {link.subLinks && (
                  <ul className="mb-3 pl-4">
                    {link.subLinks.map((sub) => (
                      <li key={sub.name}>
                        <Link
                          to={sub.path}
                          className="mcf-target flex items-center py-2 text-base text-white"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="mcf-target mt-8 inline-flex items-center text-base font-semibold text-white underline underline-offset-4"
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </nav>
  );
};
