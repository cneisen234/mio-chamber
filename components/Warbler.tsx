import Image from 'next/image';
import type { ReactNode } from 'react';
import { Credit } from './Guide';
import MotionButton from './MotionButton';
import Title from './Title';

/** The county's rare bird, on top of its jack pine in the morning sun. Only its song moves. `credit`: when the tours are. */
export default function Warbler({ credit, children }: { credit: ReactNode; children: ReactNode }) {
  return (
    <section className="warbler" aria-labelledby="warbler">
      <div className="warbler-words container mx-auto max-w-6xl px-4">
        <p className="script-accent">Nests in our jack pines</p>
        <Title as="h2" look="warbler" id="warbler">See a bird found almost nowhere else on Earth</Title>
        <p className="mb-4 text-lg leading-relaxed text-ash">{children}</p>
        <Credit>{credit}</Credit>
      </div>
      <div className="warbler-picture">
        <Image src="/photos/scenes/warbler.webp" alt="A Kirtland's Warbler with a yellow breast and blue-gray back, singing on top of a young jack pine" width={2560} height={640} sizes="2560px" className="warbler-wide" />
        <Image src="/photos/scenes/warbler-phone.webp" alt="A Kirtland's Warbler with a yellow breast and blue-gray back, singing on top of a young jack pine" width={860} height={440} sizes="860px" className="warbler-phone" />
        <p className="warbler-name">Kirtland&apos;s Warbler</p>
        <svg className="warbler-line is-wide" viewBox="0 0 120 50" aria-hidden="true"><path d="M112 4Q100 46 6 38" /></svg>
        <svg className="warbler-line is-phone" viewBox="0 0 40 24" aria-hidden="true"><path d="M30 2Q38 16 8 22" /></svg>
        <svg className="warbler-song" viewBox="0 0 80 100" aria-hidden="true">
          <path d="M62 30Q50 50 62 70" />
          <path d="M44 20Q26 50 44 80" />
          <path d="M26 10Q2 50 26 90" />
        </svg>
        <MotionButton />
      </div>
    </section>
  );
}
