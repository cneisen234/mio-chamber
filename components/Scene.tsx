'use client';

import { useEffect, useRef } from 'react';
import type { Draw } from '@/lib/scenes/pen';
import { useMotion } from './use-motion';

const SLOWEST = 0.05; // seconds: after a pause in drawing, nothing jumps ahead
const SHARPEST = 2; // dots to a pixel

type Props = {
  className: string;
  draw: Draw;
  /** How many of its own units tall it is, and how many of those are above 0 */
  tall: number;
  above?: number;
  still: number;
  ends?: number;
  /** Painted pictures it draws with */
  pictures?: readonly string[];
};

const NONE: readonly string[] = [];

/** A drawing that moves, only while it's on the screen and motion is on. Decoration: what it shows is said in words beside it. */
export default function Scene({ className, draw, tall, above = 0, still, ends = Infinity, pictures = NONE }: Props) {
  const sheet = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const moving = useMotion() === 'on';

  useEffect(() => {
    const canvas = sheet.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen) return;
    let frame = 0;
    let last = 0;
    let seen = false;

    const paint = () => {
      const scale = canvas.clientHeight / tall;
      const dots = Math.min(SHARPEST, devicePixelRatio);
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.clearRect(0, 0, canvas.width, canvas.height);
      pen.setTransform(dots * scale, 0, 0, dots * scale, canvas.width / 2, above * scale * dots);
      const time = moving ? clock.current : clock.current || still;
      draw(pen, canvas.clientWidth / scale, time, images.filter((i) => i.complete && i.naturalWidth > 0));
    };
    const images = pictures.map((src) => {
      const image = new Image();
      image.onload = paint;
      image.src = src;
      return image;
    });
    const tick = (now: number) => {
      clock.current += Math.min(SLOWEST, (now - last) / 1000);
      last = now;
      paint();
      if (clock.current < ends) frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (!seen || !moving || clock.current >= ends) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(() => {
      const dots = Math.min(SHARPEST, devicePixelRatio);
      canvas.width = Math.round(canvas.clientWidth * dots);
      canvas.height = Math.round(canvas.clientHeight * dots);
      paint();
    });
    const view = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      start();
    });
    size.observe(canvas);
    view.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
    };
  }, [draw, tall, above, still, ends, pictures, moving]);

  return <canvas ref={sheet} className={className} aria-hidden="true" />;
}
