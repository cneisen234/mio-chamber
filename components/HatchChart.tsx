import { chartMonths, chartStart, type HatchGroup } from '@/lib/hatches';
import Title from './Title';

const percent = (months: number) => `${(months / chartMonths.length) * 100}%`;

/**
 * One group of hatches: a table with a bar across the season in each row. The bars repeat the
 * written dates beside them, so they're hidden from screen readers. The roles are spelled out
 * because phones restack the rows, and restyled tables stop being read as tables.
 */
export default function HatchChart({ group: { heading, hatches } }: { group: HatchGroup }) {
  const id = heading.toLowerCase();
  return (
    <section aria-labelledby={id} className="hatch-group">
      <Title as="h2" look="section" id={id}>{heading}</Title>
      <table role="table" aria-labelledby={id} className="hatch-table">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">Hatch</th>
            <th role="columnheader" scope="col" aria-label="When">
              <span className="hatch-when">When</span>
              <span className="hatch-months" aria-hidden="true">
                {chartMonths.map((m) => <span key={m}>{m}</span>)}
              </span>
            </th>
            <th role="columnheader" scope="col">Size</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {hatches.map((h) => (
            <tr role="row" key={h.latin}>
              <th role="rowheader" scope="row">
                <span className="hatch-name">{h.name}</span> <i className="hatch-latin">{h.latin}</i>
              </th>
              <td role="cell">
                <span className="hatch-when">{h.when}</span>
                <span className="hatch-track" aria-hidden="true">
                  <span style={{ left: percent(h.from - chartStart), width: percent(h.to - h.from) }} />
                </span>
              </td>
              <td role="cell"><span className="hatch-size-label" aria-hidden="true">Size </span>{h.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
