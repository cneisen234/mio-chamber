import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import HatchChart from '@/components/HatchChart';
import { hatchGroups } from '@/lib/hatches';

export const metadata: Metadata = {
  title: 'Super Hatches | Oscoda County Chamber of Commerce',
  description:
    'A hatch chart for Michigan trout streams: when the mayflies, caddis and stoneflies hatch from April to September, and the size of each.',
  alternates: { canonical: '/visitors-guide/super-hatches' },
};

export default function SuperHatches() {
  return (
    <div className="container mx-auto max-w-6xl px-4 pt-10 md:pt-14 pb-20 md:pb-24">
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li><Link href="/visitors-guide">Visitors Guide</Link></li>
        </ol>
      </nav>

      <header className="mt-6 md:mt-8 mb-14 md:mb-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="script-accent">For Michigan trout streams</p>
          <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>Super Hatches</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
            When the mayflies, caddis and stoneflies hatch, and what size they are.
          </p>
        </div>
        <div className="lg:col-span-7 guide-photo aspect-[16/10]">
          <Image
            src="/photos/guide/ausable-fall.webp"
            alt="The AuSable River in the fall, with red and orange leaves on the bank"
            fill
            loading="eager"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 650px"
          />
        </div>
      </header>

      {hatchGroups.map((group) => <HatchChart key={group.heading} group={group} />)}
    </div>
  );
}
