import React, { useState, useEffect } from 'react';
import { Modal } from '../../ui/Modal.tsx';
import { Button } from '../../ui/Button.tsx';
import { useNavigate } from 'react-router-dom';

export const PromoPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Vérifier si le popup a déjà été montré durant cette session
    const hasSeenPopup = sessionStorage.getItem('mcf_promo_seen');

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2500); // Apparaît après 2.5 secondes

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('mcf_promo_seen', 'true');
  };

  const handleAction = () => {
    handleClose();
    navigate('/contact');
  };

  /**
   * URL Streamable avec paramètres optimisés pour la lecture automatique et le silence (requis pour l'autoplay)
   */
  const videoId = "rz8z1k";
  const videoEmbedUrl = `https://streamable.com/e/${videoId}?autoplay=1&muted=1&loop=1`;

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleClose} 
      title="Présentation MCF-PME"
      size="lg"
    >
      <div className="flex flex-col gap-6">
        <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden bg-black shadow-2xl border border-white/10">
          <iframe
            src={videoEmbedUrl}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Vidéo de présentation MCF-PME"
            style={{ border: 'none' }}
          ></iframe>
          
          {/* Overlay discret de chargement ou indication */}
          <div className="absolute top-4 right-4 pointer-events-none">
            <span className="px-3 py-1 bg-black/40 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest rounded-full border border-white/10">
              HD 1080p
            </span>
          </div>
        </div>
        
        <div className="text-center space-y-4 px-2">
          <h4 className="text-2xl font-black text-[#267C3C] uppercase tracking-tighter">
            Propulser votre <span className="text-[#EC7E2F]">réussite</span>
          </h4>
          <p className="text-gray-500 text-sm leading-relaxed max-w-lg mx-auto">
            Découvrez comment notre institution accompagne les PME ivoiriennes à travers des solutions de financement innovantes et sécurisées.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              variant="primary" 
              size="md" 
              onClick={handleAction}
              className="w-full sm:w-auto shadow-xl shadow-orange-900/20"
            >
              Adhérer à la Mutuelle
            </Button>
            <button 
              onClick={handleClose}
              className="px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:text-[#267C3C] transition-all bg-gray-50 hover:bg-gray-100"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};