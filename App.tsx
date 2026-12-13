import React from 'react';
import { useLocation } from 'react-router-dom';
import { LogoHeader } from './components/layout/LogoHeader.tsx';
import { Navbar } from './components/layout/Navbar.tsx';
import { Footer } from './components/layout/Footer.tsx';
import { AppRouter } from './routes/index.tsx';
import { useScrollTop } from './store/hooks/useScrollTop.ts';
import { FloatingActions } from './components/ui/FloatingActions.tsx';

const App: React.FC = () => {
  const location = useLocation();

  useScrollTop(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-white relative selection:bg-[#267C3C] selection:text-white">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[120] focus:px-4 focus:py-3 focus:bg-[#267C3C] focus:text-white focus:font-bold"
      >
        Aller au contenu
      </a>

      <div className="flex flex-col min-h-screen">
        <LogoHeader />
        <Navbar />

        <main id="contenu-principal" className="flex-grow">
          <AppRouter />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </div>
  );
};

export default App;
