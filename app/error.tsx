'use client';

import { useEffect, useTransition } from 'react';
import { Button } from '@/components/Button';
import Message from '@/components/Message';

export default function PageDidntLoad({ error, retry }: { error: unknown; retry: () => void }) {
  const [trying, startTrying] = useTransition();
  useEffect(() => console.error('[page] It did not load:', error), [error]);
  return (
    <Message
      title="This page didn’t load"
      buttons={
        <>
          <Button aria-disabled={trying} onClick={() => startTrying(retry)}>{trying ? 'Trying…' : 'Try again'}</Button>
          <Button look="outline" href="/">Back to Home</Button>
        </>
      }
    >
      Please try again in a moment.
    </Message>
  );
}
