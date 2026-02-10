import React from "react"
import { useLocation } from "react-router-dom"
import { LogoHeader } from "./components/layout/LogoHeader.tsx"
import { Navbar } from "./components/layout/Navbar.tsx"
import { Footer } from "./components/layout/Footer.tsx"
import { AppRouter } from "./routes/index.tsx"
import { useScrollTop } from "./store/hooks/useScrollTop.ts"
import { FloatingActions } from "./components/ui/FloatingActions.tsx"

/**
 * Composant principal - Architecture "Premium Institutional"
 * Combine les textures de rigueur financière et la clarté visuelle.
 */
const App: React.FC = () => {
  const location = useLocation()

  useScrollTop(location.pathname)

  return (
    <div className="min-h-screen flex flex-col mcf-premium-bg relative selection:bg-[#267C3C] selection:text-white">
      {/* Texture de grille fixe pour tout le site (Rigueur boursière) */}
      <div className="fixed inset-0 mcf-fintech-grid pointer-events-none z-0 opacity-[0.3]"></div>
      
      {/* Système de lumière diffuse pour la profondeur */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-[#267C3C]/5 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] right-[-5%] w-[30%] h-[50%] bg-[#BEDBC8]/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <LogoHeader />
        <Navbar />

        <main className="flex-grow">
          <AppRouter />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </div>
  )
}

export default App;