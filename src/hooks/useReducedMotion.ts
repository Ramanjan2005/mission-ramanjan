import { useEffect, useState } from 'react';

/**
 * Detects user's OS reduced-motion preference and exposes a manual low-motion override.
 */
export function useReducedMotion() {
  const [systemPrefersReduced, setSystemPrefersReduced] = useState(false);
  const [manualLowPower, setManualLowPower] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemPrefersReduced(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setSystemPrefersReduced(event.matches);
    };

    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return {
    reducedMotion: systemPrefersReduced || manualLowPower,
    systemPrefersReduced,
    manualLowPower,
    setManualLowPower,
  };
}
