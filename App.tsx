import React from 'react';
import { useLocation } from 'react-router-dom';
import { LogoHeader } from './components/layout/LogoHeader.tsx';
import { Navbar } from './components/layout/Navbar.tsx';
import { Footer } from './components/layout/Footer.tsx';
import { AppRouter } from './routes/index.tsx';
import { useScrollTop } from './store/hooks/useScrollTop.ts';
import { useDocumentTitle } from './store/hooks/useDocumentTitle.ts';
import { useRouteFocus } from './store/hooks/useRouteFocus.ts';
import { FloatingActions } from './components/ui/FloatingActions.tsx';

const App: React.FC = () => {
  const location = useLocation();

  useScrollTop(location.pathname);
  useDocumentTitle(location.pathname);
  useRouteFocus(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-brand selection:text-white">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[120] focus:px-4 focus:py-3 focus:bg-brand focus:text-white focus:font-semibold"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById('contenu-principal');
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Aller au contenu
      </a>

      <LogoHeader />
      <Navbar />

      <main id="contenu-principal" tabIndex={-1} className="flex-grow focus:outline-none">
        <AppRouter />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
};

export default App;
