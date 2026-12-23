import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Listings, { GroupLinks } from '@/components/Listings';
import { lodging } from '@/lib/lodging';

export const metadata: Metadata = {
  title: 'Lodging & Campgrounds | Oscoda County Chamber of Commerce',
  description:
    'Hotels and motels, cabin rentals and campgrounds in Mio, Luzerne and Lewiston, Michigan, with addresses, phone numbers and directions.',
  alternates: { canonical: '/visitors-guide/lodging' },
};

export default function Lodging() {
  return (
    <div className="container mx-auto max-w-6xl px-4 pt-10 md:pt-14 pb-20 md:pb-24">
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li><Link href="/visitors-guide">Visitors Guide</Link></li>
        </ol>
      </nav>

      <header className="mt-6 md:mt-8 mb-14 md:mb-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="script-accent">Oscoda County</p>
          <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl text-balance" style={{ color: 'var(--navy)' }}>Lodging &amp; Campgrounds</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
            Where to stay in Mio, Luzerne and Lewiston.
          </p>
          <GroupLinks groups={lodging} />
        </div>
        <div className="lg:col-span-7 guide-photo aspect-[16/10]">
          <Image
            src="/photos/guide/river-dune-campground.webp"
            alt="Tents behind a split-rail fence at a campground, with pines and tall grass around them"
            fill
            loading="eager"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 650px"
          />
        </div>
      </header>

      <Listings groups={lodging} detailed />

      {/* Public domain. This campground isn't on the list, so the credit names it. */}
      <p className="mt-12 text-sm" style={{ color: 'var(--stone)' }}>
        Photo: River Dune Campground, Huron-Manistee National Forests. U.S. Forest Service
      </p>
    </div>
  );
}
