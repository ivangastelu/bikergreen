import { useGLTF } from '@react-three/drei';
import React from 'react';
import { MODEL_URL } from '../constants';

interface ModelProps {
  url: string;
}

export const Model: React.FC<ModelProps> = ({ url }) => {
  // useGLTF will cache the model automatically
  const { scene } = useGLTF(url);

  return <primitive object={scene} />;
};

// Preload the model to avoid waterfall loading
useGLTF.preload(MODEL_URL);