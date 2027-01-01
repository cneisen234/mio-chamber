'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { Member } from '@/lib/chamber';
import { contactHref } from '@/lib/contact';
import { SECOND } from '@/lib/dates';
import { beside } from '@/lib/links';
import Icon from './Icon';
import MotionButton from './MotionButton';
import { useMotion } from './use-motion';

const STROLL = 40; // pixels a second
const WAIT = 3 * SECOND; // after someone moved the street themselves
const SLOWEST = 0.05;

/** What a member's link says: some have a website, some only a Facebook page. */
const placeOf = (url: string) => (url.includes('facebook.com') ? 'Visit Facebook' : 'Visit website');

/** The street, which strolls by on its own. It waits while someone points at it, tabs through it or swipes it. */
export default function Street({ members }: { members: Member[] }) {
  const street = useRef<HTMLDivElement>(null);
  const moving = useMotion() === 'on';
  const waitUntil = useRef(0);
  const pointed = useRef(false);

  const loop = () => (street.current?.scrollWidth ?? 0) / 2;

  useEffect(() => {
    const el = street.current;
    if (!el || !moving) return;
    let frame = 0;
    let last = 0;
    let spot = el.scrollLeft;
    const tick = (now: number) => {
      const passed = Math.min(SLOWEST, (now - last) / SECOND);
      last = now;
      if (pointed.current || now < waitUntil.current || el.contains(document.activeElement)) {
        spot = el.scrollLeft;
      } else {
        spot += STROLL * passed;
        if (spot >= loop()) spot -= loop();
        el.scrollLeft = spot;
      }
      frame = requestAnimationFrame(tick);
    };
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    view.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
    };
  }, [moving]);

  const hold = () => {
    waitUntil.current = performance.now() + WAIT;
  };
  function step(by: 1 | -1) {
    const el = street.current;
    if (!el) return;
    hold();
    // The street is there twice, so there's always more of it on both sides
    if (by < 0 && el.scrollLeft < el.clientWidth) el.scrollLeft += loop();
    if (by > 0 && el.scrollLeft >= loop()) el.scrollLeft -= loop();
    el.scrollBy({ left: by * Math.max(240, el.clientWidth * 0.6), behavior: moving ? 'smooth' : 'auto' });
  }

  return (
    <div className="relative">
      <div
        ref={street}
        className="street"
        onPointerEnter={(e) => { pointed.current = e.pointerType === 'mouse'; }}
        onPointerLeave={() => { pointed.current = false; }}
        onPointerDown={hold}
        onTouchMove={hold}
        onWheel={hold}
      >
        <Banners members={members} />
        <div aria-hidden="true"><Banners members={members} copy /></div>
      </div>
      <div className="street-buttons">
        <button type="button" className="street-button" aria-label="Back along the street" onClick={() => step(-1)}><Icon name="back" size={22} line={2.6} /></button>
        <button type="button" className="street-button" aria-label="On along the street" onClick={() => step(1)}><Icon name="forward" size={22} line={2.6} /></button>
      </div>
      <MotionButton />
    </div>
  );
}

/** Every banner, two to a lamp. `copy`: the second time round, which the keyboard and screen readers skip. */
function Banners({ members, copy = false }: { members: Member[]; copy?: boolean }) {
  const tabIndex = copy ? -1 : undefined;
  return (
    <ul role={copy ? undefined : 'list'} className="banners">
      {members.map((m) => (
        <li key={m.name}>
          {m.url ? (
            <Link href={m.url} {...beside(m.url)} tabIndex={tabIndex} className="flag">
              <span>{m.name}</span>
              <span className="flag-go">
                {placeOf(m.url)} <Icon name="outside" size={15} line={2.4} />
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </Link>
          ) : (
            <span className="flag"><span>{m.name}</span></span>
          )}
        </li>
      ))}
      <li>
        <Link href={contactHref('member')} tabIndex={tabIndex} className="flag is-open">
          <span>Your business</span>
          <span className="flag-go">Join the Chamber</span>
        </Link>
      </li>
      {/* The shops behind them. Two of these are as long as the banners. */}
      <li aria-hidden="true" className="shops">
        {[0, 1].map((i) => <Image key={i} src="/photos/scenes/main-street.webp" alt="" width={2160} height={304} sizes="2160px" />)}
      </li>
    </ul>
  );
}
