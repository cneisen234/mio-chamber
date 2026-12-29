import type { ReactNode } from 'react';
import { ButtonRow } from './Button';
import Title from './Title';

/** A whole page with only one thing to say. */
export default function Message({ title, buttons, children }: { title: string; buttons: ReactNode; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="dot-texture" />
      <div className="relative container mx-auto flex flex-col items-center px-4 py-24 text-center md:py-32">
        <Title as="h1" look="page">{title}</Title>
        <p className="mt-6 max-w-xl text-lg text-ash md:text-xl">{children}</p>
        <div className="mt-8">
          <ButtonRow>{buttons}</ButtonRow>
        </div>
      </div>
    </section>
  );
}
