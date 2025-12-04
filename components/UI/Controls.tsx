import React from 'react';
import { RotateCw, Sun, Box, Grid3X3, Palette } from 'lucide-react';
import { ViewerState, EnvironmentPreset } from '../../types';

interface ControlsProps {
  state: ViewerState;
  onChange: (newState: Partial<ViewerState>) => void;
  isMobile?: boolean;
  onAction?: () => void; // se usa para auto-ocultar el panel en móvil
}

export const Controls: React.FC<ControlsProps> = ({ state, onChange, isMobile, onAction }) => {
  const handleAction = (fn: () => void) => {
    fn();
    if (isMobile && onAction) onAction();
  };

  const toggleAutoRotate = () => handleAction(() => onChange({ autoRotate: !state.autoRotate }));
  const toggleGrid = () => handleAction(() => onChange({ showGrid: !state.showGrid }));

  const handleEnvChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    handleAction(() => onChange({ environmentPreset: e.target.value }));
  };

  const colors = ['#0f172a', '#1e293b', '#3f6212', '#78350f', '#71717a'];

  return (
    <div className="bg-slate-900/90 backdrop-blur-md border-t md:border-t-0 md:border-l border-slate-700 p-4 md:p-6 flex flex-col gap-5 md:gap-6 md:w-80 w-full transition-all duration-300 h-full">
      <div className="flex items-center gap-2 mb-2">
        <Box className="w-5 h-5 text-lime-400" />
        <h2 className="text-white font-bold text-base md:text-lg tracking-wide uppercase">Controles</h2>
      </div>

      {/* Rotation Control */}
      <div className="space-y-3">
        <label className="text-slate-400 text-[11px] md:text-xs font-bold uppercase tracking-wider">Animacion</label>
        <button
          onClick={toggleAutoRotate}
          className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 border ${
            state.autoRotate
              ? 'bg-lime-500/20 border-lime-500 text-lime-400'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <span className="text-sm font-medium">Girar automaticamente</span>
          <RotateCw className={`w-4 h-4 ${state.autoRotate ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Lighting/Environment Control */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-slate-400 text-[11px] md:text-xs font-bold uppercase tracking-wider">
          <Sun className="w-3 h-3" />
          <span>Ambiente de Luz</span>
        </label>
        <div className="relative">
          <select
            value={state.environmentPreset}
            onChange={handleEnvChange}
            className="w-full bg-slate-800 text-white text-sm border border-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-lime-500 appearance-none cursor-pointer"
          >
            {Object.values(EnvironmentPreset).map((preset) => (
              <option key={preset} value={preset}>
                {preset.charAt(0).toUpperCase() + preset.slice(1)}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-3 pointer-events-none text-slate-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>

      {/* Grid Toggle */}
      <div className="space-y-3">
        <label className="text-slate-400 text-[11px] md:text-xs font-bold uppercase tracking-wider">Visualizacion</label>
        <button
          onClick={toggleGrid}
          className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 border ${
            state.showGrid
              ? 'bg-lime-500/20 border-lime-500 text-lime-400'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <span className="text-sm font-medium">Mostrar Malla (Grid)</span>
          <Grid3X3 className="w-4 h-4" />
        </button>
      </div>

      {/* Background Color */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-slate-400 text-[11px] md:text-xs font-bold uppercase tracking-wider">
          <Palette className="w-3 h-3" />
          <span>Fondo</span>
        </label>
        <div className="flex gap-3 justify-between">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => handleAction(() => onChange({ backgroundColor: color }))}
              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                state.backgroundColor === color ? 'border-lime-500 scale-110 ring-2 ring-lime-500/50' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
              aria-label={`Set background color to ${color}`}
            />
          ))}
        </div>
      </div>

      {/* Instructions for Mobile */}
      <div className="mt-auto pt-4 border-t border-slate-800 md:hidden">
        <p className="text-xs text-slate-500 text-center">
          Arrastra para girar · Pellizca para zoom
        </p>
      </div>
    </div>
  );
};
