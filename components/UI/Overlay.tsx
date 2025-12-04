import React from 'react';
import { DESCRIPTION_TEXT } from '../../constants';

interface OverlayProps {
  isMobile?: boolean;
  isPortrait?: boolean;
}

export const Overlay: React.FC<OverlayProps> = ({ isMobile, isPortrait }) => {
  const headlineSize = isMobile ? 'text-3xl' : 'text-5xl md:text-7xl';
  const bodySize = isMobile ? 'text-xs' : 'text-sm md:text-base';
  const containerPadding = isMobile ? 'p-4' : 'p-6 md:p-12';
  const containerWidth = isMobile ? 'max-w-xs' : 'max-w-lg';

  return (
    <div className={`absolute inset-0 ${containerPadding} pointer-events-none z-10`}>
      <div className={`flex flex-col h-full justify-between ${containerWidth} gap-4`}>
        <div className="pointer-events-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-lime-500 text-black text-xs font-bold tracking-widest mb-4">
            ECO SERIES
          </span>
          <h1 className={`${headlineSize} font-black text-white leading-tight drop-shadow-xl tracking-tighter`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-600">
              BIKEGREEN
            </span>
          </h1>
          <div className="h-1 w-24 bg-lime-500 mt-6 mb-6"></div>
        </div>

        <div className="pointer-events-auto">
          <p className={`text-slate-300 ${bodySize} leading-relaxed font-light backdrop-blur-sm bg-black/30 p-3 md:p-4 rounded-xl border border-white/10`}>
            {DESCRIPTION_TEXT}
          </p>
        </div>
      </div>
    </div>
  );
};
