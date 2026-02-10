import { useState, useCallback } from 'react';

// Une approche simple de store via un custom hook
export const useUIStore = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const showNotification = useCallback((message: string) => {
    setActiveNotification(message);
    setTimeout(() => setActiveNotification(null), 3000);
  }, []);

  return {
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu: () => setIsMobileMenuOpen(false),
    activeNotification,
    showNotification
  };
};