import type { ReactNode } from 'react';
import Glow from './Glow';
import Title from './Title';

const WIDTHS = { wide: 'max-w-6xl', page: 'max-w-5xl', text: 'max-w-4xl', narrow: 'flex max-w-2xl flex-col items-center text-center', halves: 'grid max-w-5xl items-stretch gap-8 md:grid-cols-2' };

/** What the widest parts of a page sit in, level with each other. */
export const Wide = ({ children }: { children: ReactNode }) => <div className="container mx-auto max-w-6xl px-4">{children}</div>;

type SectionProps = {
  width: keyof typeof WIDTHS;
  /** On the lighter paper, to stand out from the sections around it */
  paper?: boolean;
  /** For a link that lands on it */
  id?: string;
  children: ReactNode;
};

/** One section across the page. */
export function Section({ width, paper = false, id, children }: SectionProps) {
  return (
    <section id={id} className={`section-padding ${paper ? 'bg-paper' : ''} ${id ? 'scroll-mt-20' : ''}`}>
      <div className={`container mx-auto ${WIDTHS[width]}`}>{children}</div>
    </section>
  );
}

/** A handwritten line over a title on navy. */
export const Marker = ({ children }: { children: ReactNode }) => <p className="mb-2 font-marker text-4xl text-green">{children}</p>;

export const Eyebrow = ({ children }: { children: ReactNode }) => <span className="eyebrow mb-3 block">{children}</span>;

/** What stands over a section. `plain`: without the spark. `children`: what's said under it. */
export function SectionHead({ eyebrow, title, plain = false, children }: { eyebrow?: string; title: string; plain?: boolean; children?: ReactNode }) {
  return (
    <div className={`flex flex-col items-center text-center ${plain || children ? 'mb-10' : 'mb-12'}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title as="h2" look="section">{title}</Title>
      {!plain && <div className="divider-spark mt-5" />}
      {children && <p className="mt-5 max-w-2xl text-lg text-ash">{children}</p>}
    </div>
  );
}

/** What a page opens with. `marker`: its title in the flyers' handwriting. */
export function PageHead({ accent, title, marker = false, children }: { accent: string; title: string; marker?: boolean; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <Glow look="pageGreen" />
      <div className="relative container mx-auto flex flex-col items-center px-4 py-16 text-center md:py-20">
        <span className="script-accent mb-1">{accent}</span>
        <Title as="h1" look={marker ? 'marker' : 'page'}>{title}</Title>
        <div className="divider-spark mt-6" />
        <p className="mt-6 max-w-2xl text-lg text-ash">{children}</p>
      </div>
    </section>
  );
}

type BandProps = {
  /** A handwritten line over the title */
  marker?: string;
  title: string;
  buttons: ReactNode;
  /** The chamber's email under the buttons */
  after?: ReactNode;
  children?: ReactNode;
};

/** The navy band a page ends with. */
export function EndBand({ marker, title, buttons, after, children }: BandProps) {
  const look = !children ? 'bandAlone' : marker ? 'bandUnderMarker' : 'bandWithText';
  return (
    <section className="band-navy section-padding text-center">
      <div className="container mx-auto flex max-w-2xl flex-col items-center">
        {marker && <Marker>{marker}</Marker>}
        <Title as="h2" look={look} color="bone">{title}</Title>
        {children && <p className="mb-8 text-lg text-bone opacity-85">{children}</p>}
        {buttons}
        {after && <p className="mt-7">{after}</p>}
      </div>
    </section>
  );
}
