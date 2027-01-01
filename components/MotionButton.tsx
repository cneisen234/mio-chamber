'use client';

import { useEffect } from 'react';
import Icon from './Icon';
import { setPaused, useMotion } from './use-motion';

/** Stops and starts everything that moves by itself. Every page with a moving scene has one beside it. */
export default function MotionButton() {
  const motion = useMotion();
  // For what moves in globals.css
  useEffect(() => {
    document.documentElement.dataset.motion = motion;
  }, [motion]);
  if (motion === 'unknown' || motion === 'never') return null;
  const moving = motion === 'on';
  return (
    <button type="button" className="motion-button" onClick={() => setPaused(moving)}>
      <Icon name={moving ? 'pause' : 'play'} size={18} />
      {/* On a phone only the sign shows, so it covers less of the picture */}
      <span className="max-sm:sr-only">{moving ? 'Pause motion' : 'Play motion'}</span>
    </button>
  );
}
