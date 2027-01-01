import Image from 'next/image';

const SEALS = {
  about: 'h-auto w-56 shadow-xl md:w-72',
  header: 'size-11 object-cover',
  footer: 'size-14 object-cover',
  thanks: 'mb-6 size-28',
};

/** The chamber's seal. */
export function Seal({ look, alt }: { look: keyof typeof SEALS; alt: string }) {
  return <Image src="/photos/logo.webp" alt={alt} width={448} height={448} className={`rounded-full ${SEALS[look]}`} />;
}

const WORDMARKS = {
  header: { around: 'flex flex-col leading-none', name: 'text-lg tracking-tight text-navy md:text-xl', under: 'text-[0.7rem] text-green-ink' },
  footer: { around: 'leading-tight', name: 'block text-xl text-bone', under: 'block text-[0.72rem] text-green' },
};

/** The county's name beside the seal. */
export function Wordmark({ look }: { look: keyof typeof WORDMARKS }) {
  const { around, name, under } = WORDMARKS[look];
  return (
    <span className={around}>
      <span className={`font-heading font-bold ${name}`}>Oscoda County</span>
      <span className={`font-semibold tracking-[0.18em] uppercase ${under}`}>Chamber of Commerce</span>
    </span>
  );
}
