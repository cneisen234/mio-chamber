import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found — Chamber of Commerce for Oscoda County',
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="dot-texture absolute inset-0 opacity-[0.03] pointer-events-none" />
      <div className="container mx-auto px-4 py-24 md:py-32 relative text-center flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl" style={{ color: 'var(--navy)' }}>
          Page not found
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-xl" style={{ color: 'var(--ash)' }}>
          It may have moved, or the link may be wrong.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link href="/" className="btn-primary text-base">Back to Home</Link>
          <Link href="/events" className="btn-outline text-base">See Upcoming Events</Link>
        </div>
      </div>
    </section>
  );
}
