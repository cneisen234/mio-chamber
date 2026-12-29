import Image from 'next/image';

const SHAPES = {
  wide: 'aspect-[16/10]',
  tall: 'aspect-[4/3] lg:aspect-[4/5]',
  bank: 'aspect-[4/5]',
  banner: 'aspect-[4/3] sm:aspect-[21/9]',
  bannerLow: 'is-low aspect-square sm:aspect-[21/9]',
};

export type PhotoProps = {
  src: string;
  alt: string;
  shape: keyof typeof SHAPES;
  sizes: string;
  /** The photo the page opens with. */
  first?: boolean;
  /** Which part of it always shows, like "50% 62%". */
  position?: string;
};

/** A photo in a white mat, like a print. */
export default function Photo({ src, alt, shape, sizes, first = false, position }: PhotoProps) {
  return (
    <div className={`guide-photo ${SHAPES[shape]}`}>
      <Image src={src} alt={alt} fill sizes={sizes} loading={first ? 'eager' : 'lazy'} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
