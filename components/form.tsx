'use client';

// The site's one form and its boxes. A page says what it asks and what's wrong with it; the rest is done here: what's
// wrong stands at its box, the first one gets the cursor, and it's sent once however often the button is pressed.

import { createContext, useContext, useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import type { Answer, Problems } from '@/lib/send';
import { Button } from './Button';
import Card from './Card';
import { Seal } from './Logo';
import { Marker } from './Page';
import Title from './Title';

const Wrong = createContext<Problems>({});

/** `problems`: what's wrong now, by box. */
export function useForm(problems: Problems, send: () => Promise<Answer>) {
  const [tried, setTried] = useState(0);
  const [sending, setSending] = useState(false);
  const [refused, setRefused] = useState<Problems>();
  const busy = useRef(false);

  async function submit() {
    if (busy.current) return;
    setRefused(undefined);
    setTried((n) => n + 1);
    if (Object.keys(problems).length) return;
    busy.current = true;
    setSending(true);
    const answer = await send();
    busy.current = false;
    setSending(false);
    if (!answer.ok) setRefused(answer.problems ?? {});
    setTried((n) => (answer.ok ? 0 : n + 1));
  }

  return { submit, sending, tried, failed: refused !== undefined && !Object.keys(refused).length, wrong: tried ? { ...refused, ...problems } : {} };
}

/** `focused`: it takes the cursor as it appears, when it's opened again. */
export function Form({ form, title, focused, children }: { form: ReturnType<typeof useForm>; title: string; focused: boolean; children: ReactNode }) {
  const ref = useRef<HTMLFormElement>(null);
  const { tried } = form;
  useEffect(() => {
    if (tried) ref.current?.querySelector<HTMLElement>('fieldset[aria-invalid="true"] input, [aria-invalid="true"]:not(fieldset)')?.focus();
  }, [tried]);
  useEffect(() => {
    if (focused) (ref.current?.querySelector<HTMLElement>(':checked') ?? ref.current?.querySelector('input'))?.focus();
  }, [focused]);
  return (
    <form
      ref={ref}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void form.submit();
      }}
    >
      <Card look="form">
        <Title as="h2" look="form">{title}</Title>
        <Wrong value={form.wrong}>{children}</Wrong>
      </Card>
    </form>
  );
}

/** The button that sends it, and under it what to do when it couldn't be sent, so nothing moves the button. */
export function FormFoot({ form, failed, children }: { form: ReturnType<typeof useForm>; failed: ReactNode; children: ReactNode }) {
  return (
    <>
      {/* aria-disabled, not disabled, so the keyboard keeps its place while it's sending */}
      <Button type="submit" wide="phone" aria-disabled={form.sending}>
        {form.sending ? 'Sending…' : children}
      </Button>
      {/* Always on the page, so screen readers read out what appears in it */}
      <div role="alert">{form.failed && <p className="form-failed mt-6">{failed}</p>}</div>
    </>
  );
}

function useWrong(name: string) {
  const id = useId();
  const words = useContext(Wrong)[name];
  return {
    id,
    tied: { 'aria-invalid': words ? true : undefined, 'aria-describedby': words ? `${id}-says` : undefined },
    says: words && <p id={`${id}-says`} className="field-error">{words}</p>,
  };
}

type Given = { label: string; name: string; value: string; onChange: (value: string) => void; required?: boolean };
type BoxProps<Tag extends 'input' | 'textarea'> = Given & Omit<ComponentProps<Tag>, keyof Given | 'className' | 'type' | 'id'>;

function useBox({ label, name, required = false }: Omit<Given, 'value' | 'onChange'>) {
  const { id, tied, says } = useWrong(name);
  return {
    box: { id, name, className: 'field', 'aria-required': required, ...tied },
    around: (box: ReactNode) => (
      <div>
        <label htmlFor={id} className="field-label">
          {label}
          {!required && <span className="font-normal text-stone"> (optional)</span>}
        </label>
        {box}
        {says}
      </div>
    ),
  };
}

const KINDS = {
  text: { type: 'text' },
  email: { type: 'email', autoComplete: 'email' },
  phone: { type: 'tel', autoComplete: 'tel' },
} as const;

export function TextBox({ kind = 'text', label, name, required, onChange, ...rest }: BoxProps<'input'> & { kind?: keyof typeof KINDS }) {
  const { box, around } = useBox({ label, name, required });
  return around(<input {...KINDS[kind]} {...rest} {...box} onChange={(e) => onChange(e.target.value)} />);
}

export function LongBox({ label, name, required, onChange, ...rest }: BoxProps<'textarea'>) {
  const { box, around } = useBox({ label, name, required });
  return around(<textarea {...rest} {...box} onChange={(e) => onChange(e.target.value)} />);
}

/** One of a few answers, each as a bar to press. */
export function ChoiceBox({ label, name, value, onChange, options }: Omit<Given, 'required'> & { options: { id: string; label: string }[] }) {
  const { id, tied, says } = useWrong(name);
  return (
    <fieldset role="radiogroup" aria-labelledby={id} aria-required="true" {...tied}>
      <legend id={id} className="field-label">{label}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => (
          <label key={o.id} className="choice">
            <input type="radio" name={name} value={o.id} checked={o.id === value} onChange={() => onChange(o.id)} />
            <span className="choice-mark" aria-hidden="true" />
            {o.label}
          </label>
        ))}
      </div>
      {says}
    </fieldset>
  );
}

/** Bots fill in every box; people never see this one. */
export function BotBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="hidden" aria-hidden="true">
      <TextBox label="Company" name="company" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
    </div>
  );
}

/** What stands in a form's place once it went through. It comes into view and is read out. */
export function Sent({ title, again, onAgain, children }: { title: string; again: string; onAgain: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.closest('section')?.scrollIntoView({ block: 'start' });
    ref.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="band-navy flex flex-col items-center rounded-[1.1rem] px-6 py-12 text-center sm:py-14">
      <Seal look="thanks" alt="" />
      <Marker>Message sent</Marker>
      <div ref={ref} tabIndex={-1} className="outline-none">
        <Title as="h2" look="thanks" color="bone">{title}</Title>
      </div>
      <p className="mb-8 text-lg text-bone">{children}</p>
      <Button look="cream" onClick={onAgain}>{again}</Button>
    </div>
  );
}
