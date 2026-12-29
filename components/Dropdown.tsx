import type { ComponentProps } from 'react';

type Props<Value extends string | number> = {
  id: string;
  value: Value;
  options: { value: Value; label: string }[];
} & Pick<ComponentProps<'select'>, 'onChange'>;

/** A dropdown that changes what the page shows. Its label is the page's own. */
export default function Dropdown<Value extends string | number>({ id, value, options, onChange }: Props<Value>) {
  return (
    <select id={id} className="month-pick" value={value} onChange={onChange}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
