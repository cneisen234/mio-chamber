import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Listings, { GroupLinks } from '@/components/Listings';
import { dining } from '@/lib/dining';

export const metadata: Metadata = {
  title: 'Dining Out | Oscoda County Chamber of Commerce',
  description:
    'Where to eat in Mio, Luzerne, McKinley, Curran and Lewiston, Michigan, with addresses, phone numbers, websites and directions.',
  alternates: { canonical: '/visitors-guide/dining' },
};

export default function Dining() {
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
          <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>Dining Out</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
            Where to eat in Mio, Luzerne, McKinley, Curran and Lewiston.
          </p>
          <GroupLinks groups={dining} />
        </div>
        <div className="lg:col-span-7 guide-photo aspect-[16/10]">
          <Image
            src="/photos/grazing-table.webp"
            alt="A long grazing table of meats, cheeses, crackers and vegetables"
            fill
            loading="eager"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 650px"
          />
        </div>
      </header>

      <Listings groups={dining} detailed />
    </div>
  );
}
