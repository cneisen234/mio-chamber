import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import LakeList from '@/components/LakeList';

export const metadata: Metadata = {
  title: 'Oscoda County Lakes | Oscoda County Chamber of Commerce',
  description:
    'Where to swim, camp, fish and launch a boat on the lakes of Oscoda County, Michigan, with directions to each access.',
  alternates: { canonical: '/visitors-guide/lakes' },
};

export default function Lakes() {
  return (
    <div className="container mx-auto max-w-6xl px-4 pt-10 md:pt-14 pb-20 md:pb-24">
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li><Link href="/visitors-guide">Visitors Guide</Link></li>
        </ol>
      </nav>

      <header className="mt-6 md:mt-8 mb-14 md:mb-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="script-accent">Fishing, swimming and boating</p>
          <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>Oscoda County Lakes</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
            Oscoda County is home to many lakes. Take time during your visit to see them.
          </p>
        </div>
        <div className="lg:col-span-7 guide-photo aspect-[16/10]">
          <Image
            src="/photos/guide/mio-pond.webp"
            alt="Mio Pond under a blue sky, seen from above the trees"
            fill
            loading="eager"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 650px"
          />
        </div>
      </header>

      <LakeList />
    </div>
  );
}
