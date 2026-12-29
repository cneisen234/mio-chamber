import { useEffect, useRef } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]';

/**
 * While `open`, `ref` holds the keyboard: it moves in, Tab stays inside, Escape closes, and it goes back to what opened
 * it. The page behind stays still. `toggleRef` is a button outside that also closes it, and joins the Tab loop.
 */
export function useDialog(
  open: boolean,
  onClose: () => void,
  ref: React.RefObject<HTMLElement | null>,
  toggleRef?: React.RefObject<HTMLElement | null>,
) {
  // In a ref, so a new `onClose` doesn't move the keyboard again
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    const toggle = toggleRef?.current ?? null;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const getInside = () => [...(node?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter((el) => el.offsetParent !== null && el.tabIndex >= 0);

    (getInside()[0] ?? node)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = toggle ? [toggle, ...getInside()] : getInside();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    // A phone turned sideways can swap the menu for the header's links: a menu nobody sees mustn't hold the page still
    const onResize = () => {
      if (!node?.getClientRects().length) onCloseRef.current();
    };

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [open, ref, toggleRef]);
}
