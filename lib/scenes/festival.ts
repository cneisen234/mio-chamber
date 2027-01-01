// Volunteers set up a festival: the tent goes up, the tables come in, the lights come on.
// Measured in its own units: 0 is the middle, and the grass is at 0.

import { box, type Draw, ease, fade, glow, INK, lerp, line, type Look, oval, type Pen, person, type Point, poly, shape } from "./pen";

/** How tall the picture is, and how much of that is above the grass. */
export const FESTIVAL = { tall: 430, above: 386, still: 16 };

const ROUND = 19; // seconds from the empty field to the party, and again
const PARTY = 12.4;
const ROOF: Point[] = [[-170, 104], [-118, 138], [-75, 206], [-30, 150], [0, 142], [30, 150], [75, 206], [118, 138], [170, 104]];
const TABLES = [
  { x: -96, from: -1, at: 4.2, cloth: INK.red, coat: INK.sky, food: "pies" },
  { x: 96, from: 1, at: 5.2, cloth: INK.green, coat: INK.lime, food: "flowers" },
  { x: 0, from: -1, at: 6.6, cloth: INK.navy, coat: INK.rust, food: "pies" },
] as const;
const NEIGHBORS: { x: number; height: number; look: Look }[] = [
  { x: -252, height: 62, look: { coat: INK.navy, cap: INK.red } },
  { x: -216, height: 56, look: { coat: INK.green, hair: "#7a4a28", skirt: true } },
  { x: -176, height: 40, look: { coat: INK.sky, hair: "#c99750" } },
  { x: 178, height: 58, look: { coat: INK.rust, hair: "#3a2a20" } },
  { x: 214, height: 40, look: { coat: INK.lime, hair: "#b9803f" } },
  { x: 250, height: 61, look: { coat: INK.sky, hair: "#8a8a8a" } },
];
const COMING: { x: number; at: number; height: number; look: Look }[] = [
  { x: -44, at: 11.7, height: 57, look: { coat: INK.rust } },
  { x: 46, at: 11.9, height: 55, look: { coat: INK.cream, hair: "#2b211c", skirt: true } },
];

function tent(pen: Pen, up: number, time: number) {
  if (up === 0) return;
  const y = (height: number) => -height * up;
  for (const x of [-150, 150]) box(pen, x - 3, y(112), 6, 112 * up, INK.wood);
  pen.fillStyle = fade(INK.night, 0.1 * up);
  pen.fillRect(-150, y(100), 300, 100 * up);

  pen.save();
  pen.clip(new Path2D(`M${ROOF.map(([x, height]) => `${x} ${y(height)}`).join("L")}Z`));
  box(pen, -180, y(210), 360, 220, INK.paper);
  for (const peak of [-75, 75]) {
    for (let i = 0; i < 8; i += 2) poly(pen, [[peak, y(212)], [peak - 100 + i * 25, y(98)], [peak - 75 + i * 25, y(98)]], INK.water);
  }
  pen.restore();

  for (let i = 0; i < 17; i++) shape(pen, `M${-170 + i * 20} ${y(104)}a10 10 0 0 0 20 0Z`, i % 2 ? INK.paper : INK.water);
  for (const [x, color] of [[-75, INK.red], [75, INK.green]] as const) {
    const wave = Math.sin(time * 5 + x) * 2;
    box(pen, x - 1.5, y(230), 3, 26 * up, INK.rope);
    poly(pen, [[x + 1, y(230)], [x + 24, y(223) + wave], [x + 1, y(215)]], color);
  }
  if (up < 1) for (const side of [-1, 1]) line(pen, `M${side * 252} -42L${side * 75} ${y(206)}`, "#8a7a5a", 2);
}

function food(pen: Pen, kind: "pies" | "flowers", x: number) {
  if (kind === "pies") {
    oval(pen, x, -41, 8, 3.5, "#c98a45");
    oval(pen, x, -43, 6, 2.5, "#8a2f4a");
    return;
  }
  box(pen, x - 5, -49, 10, 11, "#dfe8ee", 2);
  for (const [dx, y, color] of [[-4, -55, "#f4d445"], [0, -59, INK.white], [4, -55, INK.sky]] as const) {
    line(pen, `M${x} -47L${x + dx} ${y}`, INK.green, 1.2);
    oval(pen, x + dx, y, 3.4, 3.4, color);
  }
}

function tables(pen: Pen, width: number, step: number) {
  for (const { x, from, at, cloth, coat, food: kind } of TABLES) {
    const here = ease(step, at, at + 2.2);
    if (here === 0) continue;
    const carried = here < 1;
    const spot = lerp(from * (width / 2 + 90), x, here);
    const lift = carried ? Math.abs(Math.sin(step * 8)) * 3 : 0;
    pen.save();
    pen.translate(spot, -lift);
    for (const leg of [-26, 26]) box(pen, leg - 2, -30, 4, 30 + lift, INK.plank);
    poly(pen, [[-36, -34], [36, -34], [33, -14], [-33, -14]], cloth);
    box(pen, -38, -38, 76, 6, INK.paper, 2);
    if (step > at + 3) for (const dish of [-22, 0, 22]) food(pen, kind, dish);
    pen.restore();
    if (carried) for (const side of [-50, 50]) person(pen, spot + side, 2, 58, { coat, hair: side < 0 ? undefined : "#b9803f" });
  }
}

const ON = 10.6; // when the first bulb comes on
function lights(pen: Pen, step: number) {
  const strung = ease(step, 8.6, 10.2);
  if (strung === 0) return;
  for (const side of [-1, 1]) {
    const bulb = (t: number): Point => [side * lerp(168, 262, t), lerp(-108, -132, t) + Math.sin(t * Math.PI) * 22];
    box(pen, side * 262 - 3, -132 * strung, 6, 132 * strung, INK.wood);
    const wire = Array.from({ length: 21 }, (_, i) => bulb((i / 20) * strung).join(" "));
    line(pen, `M${wire.join("L")}`, "#4b5560", 1.3);
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7;
      if (t > strung) continue;
      const [x, y] = bulb(t);
      const lit = step > ON + i * 0.18;
      if (lit) glow(pen, x, y + 5, 17, "#ffc94f", 0.8);
      oval(pen, x, y + 5, 3.6, 4.4, lit ? "#ffe08a" : "#cfc9ba");
    }
  }
  if (step > 12) glow(pen, 0, -60, 170, "#ffd877", 0.4 * ease(step, 12, 13));
}

export const festival: Draw = (pen, width, time) => {
  const step = time % ROUND;
  shape(pen, `M${-width / 2 - 2} -6Q0 -22 ${width / 2 + 2} -6V50H${-width / 2 - 2}Z`, "#86ad4c");
  tent(pen, ease(step, 0.8, 4), time);
  tables(pen, width, step);
  lights(pen, step);
  const party = step > PARTY;
  NEIGHBORS.forEach(({ x, height, look }, i) => {
    const cheering = party || (Math.abs(x) > 240 && step < 4.2); // at the start, two of them pull the ropes
    person(pen, x, 6 - (cheering ? Math.abs(Math.sin(time * 4.5 + i * 1.3)) * 4 : 0), height, { ...look, cheering });
  });
  for (const { x, at, height, look } of COMING) {
    const here = ease(step, at, PARTY + 0.4);
    if (here > 0) person(pen, lerp(Math.sign(x) * (width / 2 + 40), x, here), 6, height, { ...look, cheering: party && here === 1 });
  }
};
