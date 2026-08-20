import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { chamber } from '@/lib/chamber';

export const metadata: Metadata = {
  title: 'About — Chamber of Commerce for Oscoda County',
  description:
    'The Chamber of Commerce for Oscoda County is a volunteer-run nonprofit in Mio, Michigan, promoting local businesses and community events. Here for anyone visiting or living in the county.',
};

const doesWhat = [
  {
    title: 'Champion local business',
    body: 'From grand openings to milestones, we celebrate the shops, makers, and family businesses that give Oscoda County its character.',
  },
  {
    title: 'Bring the community together',
    body: 'Parades, fireworks, trivia nights, and the annual wine tasting — we help put on the events that fill Main Street.',
  },
  {
    title: 'Welcome visitors',
    body: 'We point paddlers, riders, hunters, and birders toward the best of the county — and toward our member businesses.',
  },
  {
    title: 'Connect neighbors',
    body: 'New in town or here for generations, the chamber is a friendly front porch where the whole county stays in touch.',
  },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--sky) 0%, transparent 70%)', transform: 'translate(25%, -30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-20 relative">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <span className="script-accent mb-1 block">Who we are</span>
              <h1 className="text-4xl md:text-6xl" style={{ color: 'var(--navy)' }}>
                The friendly front porch of Oscoda County
              </h1>
              <p className="mt-6 text-lg" style={{ color: 'var(--ash)' }}>
                We&apos;re a volunteer-run nonprofit based in Mio, the county seat. Our job is
                simple and it&apos;s right there in everything we do: help promote the businesses
                and the events that make this place worth living in — and worth visiting.
              </p>
              <p className="mt-4 text-lg" style={{ color: 'var(--ash)' }}>
                Whether you&apos;re passing through on the AuSable or you&apos;ve called the north
                woods home for decades, we&apos;re here for you. So come on in and enjoy yourself
                here in the county.
              </p>
              <p className="mt-6 font-marker text-4xl" style={{ color: 'var(--green-deep)' }}>
                {chamber.tagline}
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <Image
                src="/logo.jpg"
                alt="Chamber of Commerce for Oscoda County seal"
                width={448}
                height={448}
                className="w-56 md:w-72 h-auto rounded-full shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="eyebrow mb-3">What we do</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Small county, big heart</h2>
            <div className="divider-spark divider-spark-on-paper mt-5" />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {doesWhat.map((d) => (
              <div key={d.title} className="card p-7">
                <h3 className="text-xl mb-2" style={{ color: 'var(--navy)' }}>{d.title}</h3>
                <p className="leading-relaxed" style={{ color: 'var(--ash)' }}>{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community photos */}
      <section className="section-padding">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10 flex flex-col items-center">
            <span className="eyebrow mb-3">Around the county</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Life in Mio</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: '/horse-and-carrage.jpg', alt: 'Downtown Mio holiday parade at night' },
              { src: '/large-group-of-people.jpg', alt: 'A full house at chamber Trivia Night' },
              { src: '/gifts.jpg', alt: 'Raffle baskets at the annual wine tasting' },
              { src: '/food.jpg', alt: 'A community grazing table at a chamber event' },
            ].map((img) => (
              <div key={img.src} className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
                <Image src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-500 hover:scale-105" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="section-padding text-center" style={{ backgroundColor: 'var(--navy)' }}>
        <div className="container mx-auto max-w-2xl flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: 'var(--bone)' }}>
            Come say hello
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--bone)', opacity: 0.85 }}>
            Find us at {chamber.address} in Mio, give us a call, or follow along on Facebook —
            we&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="btn-green text-base">Contact us</Link>
            <Link href="/volunteer" className="btn-outline btn-outline-cream text-base">Get involved</Link>
          </div>
        </div>
      </section>
    </>
  );
}
