'use client';

import { useToday } from './use-today';

export default function Year({ drawn }: { drawn: string }) {
  return useToday(drawn).slice(0, 4);
}
