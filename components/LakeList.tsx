'use client';

import { useState } from 'react';
import Listings from '@/components/Listings';
import { type Activity, activities, lakes } from '@/lib/lakes';

const ALL = 'Everything';
type Choice = Activity | typeof ALL;
const choices: Choice[] = [ALL, ...activities];

/** Every lake and its access points, narrowed to the ones with the picked activity. */
export default function LakeList() {
  const [picked, setPicked] = useState<Choice>(ALL);
  const shown =
    picked === ALL
      ? lakes
      : lakes
          .map((lake) => ({ ...lake, items: lake.items.filter((i) => i.activities.includes(picked)) }))
          .filter((lake) => lake.items.length > 0);

  return (
    <>
      <div className="lake-filter">
        <label htmlFor="lake-activity" className="lake-filter-label md:hidden">Show places for</label>
        <select id="lake-activity" className="month-pick" value={picked} onChange={(e) => setPicked(e.target.value as Choice)}>
          {choices.map((c) => <option key={c}>{c}</option>)}
        </select>
        <span id="lake-buttons" className="lake-filter-label hidden md:inline">Show places for</span>
        <div role="group" aria-labelledby="lake-buttons" className="lake-filter-buttons">
          {choices.map((c) => (
            <button key={c} type="button" className="lake-choice" aria-pressed={c === picked} onClick={() => setPicked(c)}>{c}</button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {picked === ALL ? 'Showing every lake' : `${picked}: ${shown.map((lake) => lake.heading).join(', ')}`}
      </p>
      <Listings groups={shown} />
    </>
  );
}
