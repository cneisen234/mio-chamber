import { useSyncExternalStore } from 'react';
import { MINUTE, todayInMichigan } from '@/lib/dates';

function everyMinute(changed: () => void) {
  const timer = setInterval(changed, MINUTE);
  return () => clearInterval(timer);
}

/** Today in Michigan, by the visitor's own clock. `drawn` is the day the page was made, which can be days ago. */
export const useToday = (drawn: string) => useSyncExternalStore(everyMinute, todayInMichigan, () => drawn);
