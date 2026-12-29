import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import Message from '@/components/Message';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <Message
      title="Page not found"
      buttons={
        <>
          <Button href="/">Back to Home</Button>
          <Button look="outline" href="/events">See Upcoming Events</Button>
        </>
      }
    >
      It may have moved, or the link may be wrong.
    </Message>
  );
}
