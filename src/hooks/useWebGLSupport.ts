import { useEffect, useState } from 'react';

/**
 * Safely checks WebGL availability so low-performance or headless environments
 * receive a graceful 2D fallback instead of a broken 3D viewport.
 */
export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
