import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment, Grid, Html, useProgress } from '@react-three/drei';
import { ViewerState } from '../types';
import { MODEL_URL } from '../constants';
import { Model } from './Model';

interface ExperienceProps {
  viewerState: ViewerState;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center space-y-2">
        <div className="w-12 h-12 border-4 border-lime-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-white font-bold text-sm tracking-widest">{progress.toFixed(0)}% CARGANDO</p>
      </div>
    </Html>
  );
}

export const Experience: React.FC<ExperienceProps> = ({ viewerState }) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4], fov: 50 }}
      className="w-full h-full touch-none" // touch-none prevents scrolling on mobile while rotating
      style={{ background: viewerState.backgroundColor }}
    >
      <Suspense fallback={<Loader />}>
        {/* Stage automatically centers the model, adds shadows and basic lighting */}
        <Stage
          environment={viewerState.environmentPreset as any}
          intensity={0.6}
          contactShadow={{ opacity: 0.5, blur: 2 }}
          shadows
          adjustCamera={1.2}
        >
          <Model url={MODEL_URL} />
        </Stage>
      </Suspense>

      {viewerState.showGrid && (
        <Grid
          renderOrder={-1}
          position={[0, -0.5, 0]}
          infiniteGrid
          cellSize={0.6}
          sectionSize={3}
          sectionColor={[1, 1, 1]}
          cellColor={[0.5, 0.5, 0.5]}
          fadeDistance={30}
        />
      )}

      <OrbitControls
        autoRotate={viewerState.autoRotate}
        autoRotateSpeed={1.5}
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 1.75} // Prevent going under the floor
      />
    </Canvas>
  );
};