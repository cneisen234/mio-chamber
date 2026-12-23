import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Listings, { GroupLinks } from '@/components/Listings';
import { shopping } from '@/lib/shopping';

export const metadata: Metadata = {
  title: 'Shopping | Oscoda County Chamber of Commerce',
  description:
    'Shops in Mio, Fairview, Luzerne, Comins and Lewiston, Michigan, with addresses, phone numbers, websites and directions.',
  alternates: { canonical: '/visitors-guide/shopping' },
};

export default function Shopping() {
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
          <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>Shopping</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
            Where to shop in Mio, Fairview, Luzerne, Comins and Lewiston.
          </p>
          <GroupLinks groups={shopping} />
        </div>
        <div className="lg:col-span-7 guide-photo aspect-[16/10]">
          <Image
            src="/photos/guide/fairview.webp"
            alt="Downtown Fairview, Michigan, with a painted mural and Fairview Food Market"
            fill
            loading="eager"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 650px"
          />
        </div>
      </header>

      <Listings groups={shopping} detailed />
    </div>
  );
}
