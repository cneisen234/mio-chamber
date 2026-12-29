import Image from 'next/image';
import { communityPhotos } from '@/lib/chamber';
import { Section, SectionHead } from './Page';

export default function CommunityPhotos({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <Section width="wide">
      <SectionHead eyebrow={eyebrow} title={title} plain />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {communityPhotos.map((photo) => (
          <div key={photo.src} className="relative aspect-square overflow-hidden rounded-2xl shadow-md">
            <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
          </div>
        ))}
      </div>
    </Section>
  );
}
