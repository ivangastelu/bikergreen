import React, { useEffect, useState } from 'react';
import { Experience } from './components/Experience';
import { Controls } from './components/UI/Controls';
import { Overlay } from './components/UI/Overlay';
import { ViewerState, EnvironmentPreset } from './types';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  // Initial state configuration
  const [viewerState, setViewerState] = useState<ViewerState>({
    autoRotate: true,
    environmentPreset: EnvironmentPreset.City,
    backgroundColor: '#0f172a', // Dark slate
    showGrid: false,
  });
  const [isMobile, setIsMobile] = useState(false);
  const [isPortrait, setIsPortrait] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024; // tratamos pantallas grandes como desktop aunque tengan touch
      const portrait = window.innerHeight >= window.innerWidth;
      setIsMobile(mobile);
      setIsPortrait(portrait);
      if (!mobile) setControlsOpen(true); // en desktop, panel siempre visible
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleStateChange = (newState: Partial<ViewerState>) => {
    setViewerState((prev) => ({ ...prev, ...newState }));
  };

  return (
    <div className="w-full h-screen flex flex-col md:flex-row bg-black relative overflow-hidden">
      
      {/* Botón flotante (solo en móvil/tablet) para mostrar/ocultar controles */}
      {isMobile && (
        <button
          onClick={() => setControlsOpen((v) => !v)}
          className="fixed top-4 right-4 z-30 bg-lime-500 text-black font-semibold border border-lime-300 rounded-full px-4 py-3 shadow-lg active:scale-95 transition flex items-center gap-2"
          aria-label="Abrir controles"
        >
          <Menu className="w-5 h-5" />
          <span className="text-sm">Controles</span>
        </button>
      )}

      {/* 3D Canvas Container */}
      <div className="flex-1 relative order-1 md:order-1 h-[60vh] md:h-auto">
        <Overlay isMobile={isMobile} isPortrait={isPortrait} />
        <Experience viewerState={viewerState} />
        
        {/* Subtle decorative gradient at bottom of canvas */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none md:hidden" />
      </div>

      {/* Sidebar Controls */}
      {(!isMobile || controlsOpen) && (
        <div className="relative z-20 order-2 md:order-2 h-screen md:h-full shadow-2xl md:static absolute inset-0 md:inset-auto w-full md:w-auto">
          <Controls
            state={viewerState}
            onChange={handleStateChange}
            isMobile={isMobile}
            onAction={() => setControlsOpen(false)}
          />
        </div>
      )}
    </div>
  );
};

export default App;
