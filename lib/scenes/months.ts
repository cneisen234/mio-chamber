// What moves in each month's picture: that month's events, and the season.
// Measured in the picture's own units: 0 is its middle, and it is 600 tall.

import { race } from "./canoes";
import { at, box, BULBS, chance, clamp, type Draw, ease, fade, FULL, glow, INK, lerp, line, mix, oval, type Pen, person, type Point, poly, ring, shape } from "./pen";

export const TALL = 600;
/** How far the sky reaches over the picture, for what flies there. */
export const SKY = 240;
const WATER = 432;
const MONTH = 1280;

// The same ground line the pictures were painted with, so what stands on the bank touches it
function rolling(x: number, kind: number) {
  const i = Math.floor(x);
  return lerp(chance(i, kind), chance(i + 1, kind), ease(x - i, 0, 1));
}
function bank(month: number, x: number) {
  const u = ((month - 0.5) * MONTH + x) / 360;
  const hills = (0.5 * rolling(u, 2) + 0.25 * rolling(u * 2.03, 9) + 0.125 * rolling(u * 2.03 * 2.03, 16)) / 0.875;
  return WATER - (9 + 52 * Math.pow(hills, 1.7));
}

function smoke(pen: Pen, x: number, y: number, time: number, color: string, strength: number, height: number) {
  for (let i = 0; i < 9; i++) {
    const k = (time * 0.16 + i / 9) % 1;
    oval(pen, x + Math.sin(k * 4 + i) * 5 + k * 22, y - k * height, 4 + k * 15, 4 + k * 12, fade(color, strength * (1 - k) * Math.min(1, k * 7)));
  }
}

/** Light running along the river. */
function current(pen: Pen, width: number, time: number) {
  const span = width + 300;
  for (let i = 0; i < 46; i++) {
    const near = 0.06 + 0.9 * chance(i, 2);
    const y = WATER + 168 * near;
    const x = ((chance(i, 1) * span + time * (12 + 40 * near)) % span) - span / 2;
    const long = (30 + 80 * chance(i, 3)) * (0.4 + near);
    const wave = Math.sin(time * 1.6 + i) * 3;
    line(pen, `M${x} ${y}q${long / 4} ${-wave} ${long / 2} 0t${long / 2} 0`, `rgba(255,255,255,${0.22 + 0.34 * chance(i, 4)})`, 1.2 + 1.2 * near);
  }
}

function falling(width: number, time: number, count: number, draw: (i: number, x: number, y: number) => void) {
  for (let i = 0; i < count; i++) {
    const y = ((chance(i, 2) * 640 + time * (22 + 26 * chance(i, 3))) % 640) - 20;
    const x = ((chance(i, 1) * width + time * 9 + Math.sin(time * 0.9 + i) * 16 + width) % width) - width / 2;
    if (y < WATER) draw(i, x, y);
  }
}
const snow = (pen: Pen, width: number, time: number, count: number) =>
  falling(width, time, count, (i, x, y) => oval(pen, x, y, 1.2 + 1.8 * chance(i, 5), 1.2 + 1.8 * chance(i, 5), "rgba(255,255,255,.95)"));
const LEAVES = ["#c2502a", "#e59a2c", "#a83a22", "#d9b03c"];
const leaves = (pen: Pen, width: number, time: number, count: number) =>
  falling(width, time, count, (i, x, y) => oval(pen, x, y, 4.6, 1.2 + 2 * Math.abs(Math.sin(time * 2 + i)), LEAVES[i % 4], time + i));

// ---- April ----

/** One cast: the rod goes back, comes through, and the fly lands. Each pose is the rod's tip, the line's two bends, and the fly. */
const CAST: { time: number; pose: [Point, Point, Point, Point] }[] = [
  { time: 0.4, pose: [[56, -150], [84, -176], [126, -140], [150, -112]] },
  { time: 1.5, pose: [[-4, -160], [-60, -216], [-130, -196], [-190, -166]] },
  { time: 2.4, pose: [[66, -144], [30, -216], [124, -226], [198, -150]] },
  { time: 3.4, pose: [[84, -112], [118, -84], [168, -30], [205, 16]] },
];
const LANDED = 3.4;

function angler(pen: Pen, time: number) {
  const next = Math.max(1, CAST.findIndex((c) => c.time > time));
  const [from, to] = time >= LANDED ? [CAST[3], CAST[3]] : [CAST[next - 1], CAST[next]];
  const k = from === to ? 1 : ease(time, from.time, to.time);
  const [tip, bend, turn, fly] = from.pose.map(([x, y], i) => `${lerp(x, to.pose[i][0], k)} ${lerp(y, to.pose[i][1], k)}`);
  at(pen, -20, WATER + 50, 1, () => {
    for (const [size, strength] of [[38, 0.5], [58, 0.3], [80, 0.18]]) ring(pen, 0, 2, size, size * 0.17, `rgba(255,255,255,${strength})`, 1.6);
    shape(pen, "M-15 2L-13 -36Q0 -42 14 -36L17 2Q0 6 -15 2Z", "#6a6a4a");
    shape(pen, "M3 -40Q11 -39 14 -36L17 2Q10 4 4 4Z", "#54543a");
    shape(pen, "M-16 -34Q-19 -62 -10 -70Q2 -76 13 -69Q20 -58 16 -33Q0 -28 -16 -34Z", "#274b73");
    shape(pen, "M-15 -36Q-17 -60 -9 -68L-2 -68L-3 -34ZM15 -36Q18 -58 12 -68L6 -69L5 -34Z", "#b9a272");
    box(pen, -13, -50, 8, 8, "#a48c5c", 1);
    box(pen, 7, -50, 8, 8, "#a48c5c", 1);
    line(pen, "M-12 -64Q-24 -52 -16 -42L-2 -44", "#274b73", 8);
    oval(pen, 0, -44, 4, 4, "#e3b595");
    line(pen, "M12 -65Q26 -66 30 -84", "#274b73", 8);
    oval(pen, 30, -87, 4.4, 4.4, "#e3b595");
    oval(pen, 1, -80, 8.6, 9.8, "#e3b595");
    shape(pen, "M6 -88Q11 -84 9 -75Q5 -72 4 -80Z", "#6b4a33");
    shape(pen, "M-9 -84Q-9 -97 2 -97Q12 -96 11 -84Z", "#8a7a55");
    shape(pen, "M-16 -83Q-4 -89 17 -84Q10 -80 0 -81Q-9 -81 -16 -83Z", "#9d8c63");
    line(pen, `M28 -82L${tip}`, "#5b3a20", 2.2);
    oval(pen, 31, -80, 3.4, 3.4, INK.iron);
    line(pen, `M${tip}C${bend} ${turn} ${fly}`, "#fff6d8", 1.7);
    for (const wait of [0, 0.5]) {
      const spread = (time - LANDED - wait) / 1.8;
      if (spread > 0 && spread < 1) ring(pen, 205, 17, 4 + 34 * spread, 1.5 + 7 * spread, `rgba(255,255,255,${0.85 * (1 - spread)})`, 1.6);
    }
  });
}

// ---- May ----

const FLAG = { width: 108, height: 57 };
function flag(pen: Pen, x: number, y: number, time: number) {
  box(pen, x - 2.5, y - 232, 5, 232, "#e9edf0", 2);
  box(pen, x + 0.5, y - 232, 2, 232, "#aab4bd", 1);
  oval(pen, x, y - 235, 5, 5, INK.gold);
  const stripe = FLAG.height / 13;
  for (let i = 0; i < FLAG.width; i += 2) {
    const dip = Math.sin(i * 0.075 - time * 3.4) * i * 0.055;
    const fold = Math.cos(i * 0.075 - time * 3.4);
    const [left, top] = [x + 3 + i, y - 226 + dip];
    for (let s = 0; s < 13; s++) {
      const inBlue = i < 44 && s < 7;
      pen.fillStyle = mix(inBlue ? INK.navy : s % 2 ? INK.white : "#b22a33", fold > 0 ? INK.night : INK.white, 0.16 * Math.abs(fold));
      pen.fillRect(left, top + s * stripe, 2.4, stripe + 0.3);
    }
  }
  for (let row = 0; row < 9; row++) {
    for (let i = 0; i < (row % 2 ? 5 : 6); i++) {
      const across = 4 + i * 7.3 + (row % 2 ? 3.6 : 0);
      oval(pen, x + 3 + across, y - 223 + row * 3.1 + Math.sin(across * 0.075 - time * 3.4) * across * 0.055, 1, 1, INK.white);
    }
  }
}

/** The song, from the bird's beak. */
function song(pen: Pen, x: number, y: number, time: number) {
  const k = time % 4;
  if (k > 1.6) return;
  for (let i = 0; i < 3; i++) {
    pen.strokeStyle = fade(INK.navy, 0.7 * (1 - k / 1.6));
    pen.lineWidth = 1.6;
    pen.beginPath();
    pen.arc(x, y, 8 + i * 7 + k * 5, Math.PI * 0.86, Math.PI * 1.2);
    pen.stroke();
  }
}

// ---- June and November ----

const WHEEL = 33; // how far the tractor goes for its wheels to turn once round, over a full circle

function wheel(pen: Pen, x: number, y: number, size: number, hub: number, turn: number) {
  oval(pen, x, y, size, size, "#26292e");
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * FULL + turn;
    pen.save();
    pen.translate(x + Math.cos(a) * size, y + Math.sin(a) * size);
    pen.rotate(a);
    box(pen, -3, -2, 4.5, 4, "#1a1d21", 1);
    pen.restore();
  }
  oval(pen, x, y, size * 0.7, size * 0.7, "#3a3f46");
  oval(pen, x, y, size * 0.64, size * 0.64, "#efe7d2");
  oval(pen, x - size * 0.05, y - size * 0.06, size * 0.5, size * 0.5, "#fbf6e8");
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * FULL + turn;
    oval(pen, x + Math.cos(a) * size * 0.42, y + Math.sin(a) * size * 0.42, size * 0.08, size * 0.08, "#c9bd9f");
  }
  oval(pen, x, y, hub, hub, INK.blue);
}

/** An old tractor, heading left. */
function tractor(pen: Pen, x: number, y: number) {
  const [dark, light] = ["#215f8b", "#5aa6d6"];
  at(pen, x, y, 1.06, () => {
    box(pen, -44, -33, 58, 8, INK.iron, 2);
    box(pen, -34, -36, 40, 13, "#4a5159", 2);
    shape(pen, "M-54 -58Q-54 -62 -49 -62L10 -60L12 -38L-54 -38Z", INK.blue);
    shape(pen, "M-54 -58Q-54 -62 -49 -62L10 -60L10.5 -55L-54 -56Z", light);
    box(pen, -57, -60, 7, 24, "#efe7d2", 2);
    for (let i = 0; i < 5; i++) box(pen, -56, -57 + i * 4.2, 5, 1.6, "#9c937c");
    for (let i = 0; i < 6; i++) box(pen, -42 + i * 5, -50, 2.6, 9, dark, 1);
    box(pen, -25, -84, 4.4, 24, INK.iron, 1.5);
    box(pen, -26, -88, 6.5, 5, "#2b2f35", 2);
    shape(pen, "M9 -60L20 -44L44 -42L44 -32L10 -32Z", INK.blue);
    line(pen, "M14 -58L23 -76", "#2b2f35", 2.6);
    line(pen, "M15 -79L31 -73", "#2b2f35", 3.4);
    shape(pen, "M34 -52L52 -52L55 -70L50 -70L48 -57L34 -57Z", "#33383f");
    wheel(pen, 34, -27, 27, 6, x / WHEEL);
    wheel(pen, -40, -15, 15, 4, x / WHEEL);
    shape(pen, "M6 -36Q12 -62 38 -60Q60 -57 64 -36L58 -36Q52 -53 36 -54Q17 -54 12 -36Z", dark);
    line(pen, "M6 -36Q12 -62 38 -60Q60 -57 64 -36", light, 2);
  });
}

/** Where something is that crosses from right to left and comes again. `first`: where it is when the page opens. */
function crossing(width: number, time: number, speed: number, long: number, first: number) {
  const edge = width / 2 + 130;
  const turn = (width + long) / speed + 2;
  return edge - ((time + (edge - first) / speed) % turn) * speed;
}

const RIDERS = [
  { x: -62, height: 46, look: { coat: "#c23b2a", hat: "#c23b2a", scarf: INK.cream, cheering: true } },
  { x: -38, height: 34, look: { coat: INK.green, hat: INK.cream } },
  { x: 44, height: 44, look: { coat: INK.sky, hat: INK.navy, scarf: INK.cream, cheering: true } },
  { x: 68, height: 34, look: { coat: INK.lime, hat: "#c23b2a" } },
];

/** The Christmas Parade: the tractor pulls a float with a lit tree. */
function parade(pen: Pen, width: number, time: number, tree?: HTMLImageElement) {
  const x = crossing(width, time, 40, 560, 100);
  const float = x + 168;
  const [road, under] = [bank(11, x) + 3, bank(11, float) + 3];
  const bulb = (bx: number, by: number, i: number) => {
    const color = BULBS[i % BULBS.length];
    glow(pen, bx, by, 11, color, 0.5 + 0.2 * Math.sin(time * 3 + i * 1.9));
    oval(pen, bx, by, 2.6, 2.6, mix(color, INK.white, 0.3));
  };
  glow(pen, x + 70, road - 60, 230, INK.lamp, 0.3);
  line(pen, `M${x + 44} ${road - 22}L${float - 84} ${under - 22}`, INK.iron, 4);
  tractor(pen, x, road);
  for (const dx of [-52, 52]) {
    oval(pen, float + dx, under - 12, 13, 13, "#26292e");
    oval(pen, float + dx, under - 12, 7, 7, "#efe7d2");
  }
  for (const r of RIDERS) person(pen, float + r.x, under - 38, r.height, r.look);
  if (tree) pen.drawImage(tree, float - 46, under - 166, 92, 132);
  box(pen, float - 86, under - 42, 172, 20, INK.red, 3);
  box(pen, float - 86, under - 42, 172, 4, INK.cream, 2);
  for (let i = 0; i < 13; i++) bulb(float - 82 + i * 13.6, under - 27 + Math.sin(i * 1.4) * 3, i);
  for (let i = 0; i < 15; i++) {
    const down = (i + 1) / 16;
    bulb(float + (chance(i, 8) - 0.5) * 72 * down, under - 160 + down * 112, i + 2);
  }
  for (let i = 0; i < 6; i++) bulb(x - 50 + i * 12, road - 65 + Math.abs(i - 2.5), i + 1);
  glow(pen, float, under - 168, 24, INK.light, 0.95);
  oval(pen, float, under - 168, 4, 4, "#fff3c4");
}

// ---- July ----

const BURSTS = ["#6cc0f2", "#a9e067", INK.light, INK.white, "#ff7a5c"];
const EVERY = 1; // one firework a second, well under the three flashes a second that can hurt someone
const LASTS = 3.4;
const RISE = 330;
const SPARKS = 150;
const DRAG = 1.61;

/** Each firework is worked out from its number and the time, so the sky and the water always show the same ones. */
function fireworks(pen: Pen, width: number, time: number, strength: number) {
  const wide = width > 800;
  pen.globalCompositeOperation = "lighter";
  for (let n = Math.max(0, Math.floor((time - LASTS) / EVERY)); n * EVERY < time; n++) {
    const age = time - (n + 0.4 * chance(n, 1)) * EVERY;
    if (age < 0) continue;
    const x = wide ? -170 + 470 * chance(n, 2) : (chance(n, 2) - 0.5) * width * 0.7;
    const top = (wide ? 70 : 130) + 110 * chance(n, 3);
    const color = BURSTS[Math.floor(chance(n, 4) * BURSTS.length)];
    const burst = age - (RISE - top) / RISE;
    if (burst < 0) {
      box(pen, x - 1.2, RISE - age * RISE, 2.6, 16, "#ffe9b0");
      continue;
    }
    const reach = 150 + 90 * chance(n, 5);
    const spot = (speed: number, angle: number, at: number): Point => {
      const gone = (1 - Math.exp(-DRAG * at)) / DRAG;
      return [x + Math.cos(angle) * speed * gone, top + Math.sin(angle) * speed * gone + 21 * (at - gone)];
    };
    pen.strokeStyle = color;
    pen.lineWidth = 3.2;
    for (let i = 0; i < SPARKS; i++) {
      const life = 1.3 + 1.1 * chance(i + n * 7, 6);
      if (burst > life) continue;
      const angle = chance(i + n * 7, 7) * FULL;
      const speed = reach * Math.sqrt(0.3 + 0.7 * chance(i + n * 7, 8));
      pen.globalAlpha = (1 - burst / life) * strength;
      pen.beginPath();
      pen.moveTo(...spot(speed, angle, burst));
      pen.lineTo(...spot(speed, angle, Math.max(0, burst - 0.08)));
      pen.stroke();
    }
    pen.globalAlpha = 1;
  }
  pen.globalCompositeOperation = "source-over";
}
function inTheWater(pen: Pen, draw: () => void) {
  pen.save();
  pen.beginPath();
  pen.rect(-3000, WATER, 6000, TALL - WATER);
  pen.clip();
  pen.translate(0, WATER * 1.45);
  pen.scale(1, -0.45);
  draw();
  pen.restore();
}

// ---- August ----

function campfire(pen: Pen, time: number) {
  const y = bank(8, 4);
  glow(pen, 4, y - 16, 64 + 6 * Math.sin(time * 9), "#F7B54A", 0.35);
  smoke(pen, 6, y - 34, time, "#a8b6bd", 0.34, 110);
  for (const [size, color, late] of [[1, "#ea7a2c", 0], [0.62, "#ffd35c", 1.4]] as const) {
    const h = (36 + 6 * Math.sin(time * 11 + late) + 4 * Math.sin(time * 17 + late)) * size;
    const lean = Math.sin(time * 7 + late) * 4 * size;
    shape(pen, `M${4 - 11 * size} ${y + 1}Q${4 - 15 * size} ${y - h * 0.5} ${4 + lean} ${y - h}Q${4 + 6 * size} ${y - h * 0.66} ${4 + 9 * size} ${y - h * 0.72}Q${4 + 16 * size} ${y - h * 0.3} ${4 + 10 * size} ${y + 1}Z`, color);
  }
}

// ---- September ----

const FLOCK: Point[] = [[0, 0], [68, 19], [49, -7], [122, 39], [103, -14], [175, 59], [157, -22]];

function geese(pen: Pen, width: number, time: number) {
  const x = crossing(width, time, 58, 520, -60);
  const body = "#4f4a45";
  FLOCK.forEach(([dx, dy], i) => {
    const up = Math.sin(time * 6.5 + i * 1.1) > 0;
    at(pen, x + dx, 96 + dy + Math.sin(time * 2 + i) * 2, 0.9, () => {
      shape(pen, "M12 1Q4 -5 -6 -3Q-12 -3 -20 -7L-27 -7L-21 -4Q-14 1 -6 3Q4 5 12 1Z", body);
      shape(pen, "M-9 -3L-20 -7L-27 -7L-21 -4.4L-10 0Z", "#22252a");
      shape(pen, up ? "M-4 -2Q-1 -15 12 -22Q9 -11 6 -1Z" : "M-4 1Q0 12 12 17Q10 8 7 0Z", mix(body, "#8d8479", 0.35));
      shape(pen, up ? "M2 -1Q5 -12 20 -16Q13 -7 9 0Z" : "M2 1Q6 9 20 11Q13 6 9 0Z", mix(body, "#000000", 0.25));
    });
  });
}

// ---- October ----

const CLOTH = { navy: INK.navy, blue: INK.sky, green: "#5C8F2C", white: INK.paper, red: INK.red, gold: INK.gold };

function star(pen: Pen) {
  const reach = 23;
  const point = (angle: number, size: number): Point => [30 + Math.cos(angle) * reach * size, 33 + Math.sin(angle) * reach * size];
  for (let i = 0; i < 8; i++) {
    const [a, b] = [(i * Math.PI) / 4, ((i + 1) * Math.PI) / 4];
    const middle = (a + b) / 2;
    poly(pen, [[30, 33], point(a, 0.7), point(middle, 1.06), point(b, 0.7)], i % 2 ? CLOTH.navy : CLOTH.blue);
    poly(pen, [[30, 33], point(a, 0.47), point(middle, 0.7), point(b, 0.47)], i % 2 ? CLOTH.gold : CLOTH.white);
    poly(pen, [[30, 33], point(a, 0.24), point(middle, 0.36), point(b, 0.24)], CLOTH.red);
  }
}
function flyingGeese(pen: Pen) {
  const colors = [CLOTH.navy, CLOTH.red, CLOTH.blue, CLOTH.green, CLOTH.gold, CLOTH.navy];
  const [w, h] = [46 / 3, 52 / 6];
  for (let a = 0; a < 3; a++) {
    for (let b = 0; b < 6; b++) {
      const [x, y] = [7 + a * w, 7 + b * h];
      box(pen, x + 1, y, w - 2, h, (a + b) % 2 ? "#f3e6cf" : "#e9efe9");
      poly(pen, [[x + 1, y + h], [x + w / 2, y], [x + w - 1, y + h]], colors[(a * 2 + b) % 6]);
    }
  }
}
function logCabin(pen: Pen) {
  const colors = [CLOTH.green, CLOTH.navy, CLOTH.blue, CLOTH.gold];
  const pale = ["#f3e6cf", "#dfe8d2", "#f7efdc", "#e8dcc2"];
  for (let a = 0; a < 2; a++) {
    for (let b = 0; b < 2; b++) {
      const [x, y] = [7 + a * 23, 7 + b * 26];
      for (let k = 0; k < 4; k++) {
        const [dx, dy] = [(k * 23) / 8.5, (k * 26) / 8.5];
        box(pen, x + dx, y + dy, 23 - 2 * dx, 26 - 2 * dy, colors[(k + a + b) % 4]);
        poly(pen, [[x + dx, y + dy], [x + 23 - dx, y + dy], [x + dx, y + 26 - dy]], pale[k]);
      }
      box(pen, x + 9.2, y + 10.4, 4.6, 5.2, CLOTH.red);
    }
  }
}
const QUILTS = [
  { x: -103, edge: CLOTH.navy, sew: star },
  { x: -37, edge: CLOTH.red, sew: flyingGeese },
  { x: 30, edge: CLOTH.green, sew: logCabin },
];
const LINE = { from: -132, to: 128 };

function quilts(pen: Pen, time: number) {
  const [left, middle, right] = [bank(10, LINE.from) - 94, bank(10, 0) - 78, bank(10, LINE.to) - 94];
  QUILTS.forEach(({ x, edge, sew }, i) => {
    const t = (x + 29 - LINE.from) / (LINE.to - LINE.from);
    const y = (1 - t) * (1 - t) * left + 2 * t * (1 - t) * middle + t * t * right - 1;
    pen.save();
    pen.translate(x, y);
    pen.transform(1, 0, Math.sin(time * 1.7 + i * 0.8) * 0.11, 1 + Math.sin(time * 2.3 + i) * 0.025, 0, 0);
    box(pen, 0, 0, 60, 67, edge);
    box(pen, 5, 5, 50, 57, CLOTH.white);
    sew(pen);
    for (const fold of [0.18, 0.5, 0.8]) {
      const shade = pen.createLinearGradient(60 * fold - 7, 0, 60 * fold + 7, 0);
      shade.addColorStop(0, fade(INK.night, 0));
      shade.addColorStop(0.5, fade(INK.night, 0.17));
      shade.addColorStop(1, fade(INK.night, 0));
      pen.fillStyle = shade;
      pen.fillRect(0, 0, 60, 67);
    }
    for (const peg of [0.1, 0.5, 0.9]) box(pen, 60 * peg - 1.2, -3.5, 2.4, 8, "#c9a777", 1);
    pen.restore();
  });
}

// ---- December ----

/** The lights on the county's tree come on from the bottom up. */
function treeLights(pen: Pen, time: number) {
  const foot = bank(12, 0) + 5;
  glow(pen, 16, foot - 115, 210, INK.lamp, 0.3);
  for (let i = 0; i < 96; i++) {
    const down = 0.08 + 0.88 * Math.sqrt(chance(i, 11));
    const side = (chance(i, 12) - 0.5) * 2;
    const on = clamp(time * 2.2 - 1 - (1 - down) * 5) * (0.6 + 0.4 * Math.sin(time * 2.6 + i * 2.4));
    if (on <= 0) continue;
    const [x, y] = [16 + side * 59 * Math.pow(down, 0.85), foot - 256 * (1 - down) + Math.abs(side) * 10];
    const color = BULBS[i % BULBS.length];
    glow(pen, x, y, 11, color, 0.6 * on);
    oval(pen, x, y, 2.6, 2.6, fade(mix(color, INK.white, 0.35), on));
  }
  if (time > 3) {
    glow(pen, 16, foot - 259, 44, INK.light, 0.95);
    oval(pen, 16, foot - 259, 6, 6, "#fff3c4");
  }
}

const stars: Draw = (pen, width) => {
  for (let i = 0; i < 110; i++) box(pen, (chance(i, 5) - 0.5) * width, -SKY + chance(i, 6) * 480, 1.8, 1.8, `rgba(255,255,255,${0.25 + 0.5 * chance(i, 7)})`);
};

const BUCKETS: Point[] = [[-136, -5.5], [-136, 5.5], [-58, -5.5], [-58, 5.5], [8, -1]];

type Movement = {
  /** In the sky, behind the trees */
  behind?: Draw;
  front?: Draw;
  /** The moment to show when nothing may move */
  still: number;
  /** When it's over, for what happens only once */
  ends?: number;
};

/** January is 1. */
export const MOVEMENT: Record<number, Movement> = {
  1: {
    still: 3,
    front(pen, width, time) {
      smoke(pen, 83, bank(1, 0) - 121, time, "#8fa2b3", 0.5, 110);
      current(pen, width, time);
    },
  },
  2: {
    still: 3,
    front(pen, width, time) {
      smoke(pen, 46, WATER - 84, time, "#8fa2b3", 0.34, 80);
      snow(pen, width, time, 90);
    },
  },
  3: {
    still: 3,
    front(pen, width, time) {
      const roof = bank(3, 74) - 98;
      smoke(pen, 76, roof, time, INK.white, 0.85, 130);
      smoke(pen, 70, roof, time + 2.3, "#e3eaee", 0.7, 110);
      BUCKETS.forEach(([tree, side], i) => {
        const k = (time * 0.8 + i * 0.3) % 1;
        const [x, y] = [tree + side + 8, bank(3, tree) + (side > 0 ? -72 : side < -1 ? -54 : -62) - 4 + k * k * 24];
        shape(pen, `M${x} ${y - 5}Q${x + 4} ${y} ${x} ${y + 2}Q${x - 4} ${y} ${x} ${y - 5}Z`, INK.sky);
      });
      current(pen, width, time);
    },
  },
  4: { still: 6, ends: 6, front: (pen, _width, time) => angler(pen, time) },
  5: {
    still: 0.5,
    front(pen, _width, time) {
      flag(pen, -168, bank(5, -168) + 4, time);
      song(pen, -8, bank(5, 0) - 182, time);
    },
  },
  6: {
    still: 1,
    front(pen, width, time) {
      const x = crossing(width, time, 46, 260, 60);
      const y = bank(6, x) + 4 + Math.sin(time * 22) * 0.5;
      smoke(pen, x - 22, y - 92, time * 2.6, "#77818b", 0.4, 60);
      tractor(pen, x, y);
    },
  },
  7: {
    still: 7.5,
    behind(pen, width, time, pictures) {
      stars(pen, width, time, pictures);
      fireworks(pen, width, time, 1);
    },
    front(pen, width, time) {
      inTheWater(pen, () => fireworks(pen, width, time, 0.6));
      race(pen, width, time, WATER, 3, 64);
    },
  },
  8: {
    still: 1,
    front(pen, width, time) {
      campfire(pen, time);
      race(pen, width, time, WATER, 2, 46);
    },
  },
  9: {
    still: 1,
    behind: (pen, width, time) => geese(pen, width, time),
    front: (pen, width, time) => leaves(pen, width, time, 16),
  },
  10: {
    still: 1,
    front(pen, width, time) {
      quilts(pen, time);
      leaves(pen, width, time, 60);
    },
  },
  11: {
    still: 1,
    behind: stars,
    front(pen, width, time, [tree]) {
      parade(pen, width, time, tree);
      snow(pen, width, time, 110);
    },
  },
  12: {
    still: 6,
    behind: stars,
    front(pen, width, time) {
      treeLights(pen, time);
      snow(pen, width, time, 130);
    },
  },
};
