import { useSyncExternalStore } from 'react';

const KEY = 'motion';
const LESS = '(prefers-reduced-motion: reduce)';
const CHANGED = 'motionchange';

/** `never`: this person's device asks for less motion. `unknown`: not in a browser yet. */
export type Motion = 'on' | 'paused' | 'never' | 'unknown';

let paused: boolean | undefined;
function isPaused() {
  if (paused === undefined) {
    try {
      paused = localStorage.getItem(KEY) === 'paused';
    } catch (err) {
      console.error('[motion] This browser keeps nothing:', err);
      paused = false;
    }
  }
  return paused;
}

function read(): Motion {
  if (matchMedia(LESS).matches) return 'never';
  return isPaused() ? 'paused' : 'on';
}

function subscribe(changed: () => void) {
  const less = matchMedia(LESS);
  less.addEventListener('change', changed);
  window.addEventListener(CHANGED, changed);
  return () => {
    less.removeEventListener('change', changed);
    window.removeEventListener(CHANGED, changed);
  };
}

/** Pausing one scene pauses them all, on every page, until Play is pressed. */
export function setPaused(pause: boolean) {
  paused = pause;
  try {
    localStorage.setItem(KEY, pause ? 'paused' : 'on');
  } catch (err) {
    console.error('[motion] This browser keeps nothing:', err);
  }
  window.dispatchEvent(new Event(CHANGED));
}

export const useMotion = () => useSyncExternalStore(subscribe, read, (): Motion => 'unknown');
