import { at, box, FULL, INK, line, mix, oval, type Pen, ring, shape } from "./pen";

type Paddler = { coat: string; vest: string; hat: string; skin: string };
type Crew = { hull: string; number: string; paddlers: [Paddler, Paddler] };

const both = (hull: string, number: string, paddler: Omit<Paddler, "skin">): Crew => ({
  hull,
  number,
  paddlers: [{ ...paddler, skin: "#e3b595" }, { ...paddler, skin: "#c98e68" }],
});

const CREWS: Crew[] = [
  {
    hull: INK.hull,
    number: "7",
    paddlers: [
      { coat: "#274b73", vest: INK.vest, hat: "#d8c79c", skin: "#e3b595" },
      { coat: INK.green, vest: INK.vest, hat: "#8a7a55", skin: "#d9a480" },
    ],
  },
  both(INK.paper, "12", { coat: "#b5412b", vest: "#f0ece0", hat: "#b5412b" }),
  both(INK.lime, "31", { coat: INK.sky, vest: INK.navy, hat: INK.cream }),
];

/** Draws one paddler. The paddle and arms go over the hull, so they're drawn by what this gives back. */
function paddler(pen: Pen, x: number, { coat, vest, hat, skin }: Paddler, stroke: number) {
  const lean = Math.cos(stroke) * 2.5;
  const [topX, topY] = [x + 17 + Math.cos(stroke) * 4, -44 - Math.sin(stroke) * 2];
  const [bladeX, bladeY] = [x + 22 + Math.cos(stroke) * 20, 8 + Math.sin(stroke) * 14];
  at(pen, x + lean, 0, 1, () => {
    shape(pen, "M-11 -6Q-14 -27 -5 -37Q6 -41 12 -31L14 -6Z", coat);
    shape(pen, "M-9 -9Q-11 -27 -4 -35Q5 -38 10 -30L11 -9Z", vest);
    oval(pen, 6, -45.5, 6.6, 7.6, skin);
    shape(pen, "M-2 -48Q-1 -57 6 -57Q13 -57 13 -48Z", hat);
    shape(pen, "M-6 -47.5Q6 -53 19 -47Q8 -44 -6 -47.5Z", mix(hat, "#4a3a20", 0.2));
  });
  return () => {
    const [handX, handY] = [topX + (bladeX - topX) * 0.45, topY + (bladeY - topY) * 0.45];
    line(pen, `M${topX} ${topY}L${bladeX} ${bladeY}`, "#8a5a2c", 2.6);
    pen.save();
    pen.translate(bladeX, bladeY);
    pen.rotate(Math.atan2(bladeY - topY, bladeX - topX));
    pen.globalAlpha = bladeY > 12 ? 0.55 : 1; // under the water
    box(pen, -6, -4, 17, 8, "#c38a4d", 3);
    pen.restore();
    line(pen, `M${x + 3 + lean} -31Q${x + 12} -29 ${topX} ${topY}`, coat, 6.4);
    line(pen, `M${x - 1 + lean} -30Q${x + 6} -15 ${handX} ${handY}`, mix(coat, INK.white, 0.14), 6.4);
    oval(pen, topX, topY, 3.3, 3.3, skin);
    oval(pen, handX, handY, 3.3, 3.3, skin);
    const pulled = (1 - Math.cos(stroke + 1)) / 2;
    ring(pen, bladeX, 15, 7 + 16 * pulled, 2 + 4 * pulled, `rgba(255,255,255,${0.7 * (1 - pulled)})`, 1.4);
  };
}

function canoe(pen: Pen, x: number, y: number, size: number, stroke: number, { hull, number, paddlers }: Crew) {
  at(pen, x, y + Math.sin(stroke * 0.5) * 1.2, size, () => {
    oval(pen, 0, 16, 90, 7, "rgba(18,40,64,.22)");
    for (const k of [0, 1, 2]) {
      line(pen, `M-84 ${9 + k * 3}Q${-120 - k * 26} ${12 + k * 7 + Math.sin(stroke * 1.6 + k) * 1.5} ${-160 - k * 40} ${11 + k * 9}`, `rgba(255,255,255,${0.6 - 0.17 * k})`, 2);
    }
    shape(pen, "M-98 -24Q-86 -9 -60 -7L60 -7Q86 -9 98 -24L84 -6L-84 -6Z", mix(hull, INK.night, 0.5));
    const arms = [paddler(pen, -50, paddlers[0], stroke), paddler(pen, 36, paddlers[1], stroke)];
    shape(pen, "M-100 -27Q-90 -11 -60 -9Q0 -6 60 -9Q90 -11 100 -27Q100 -12 92 -1Q82 10 62 11L-62 11Q-82 10 -92 -1Q-100 -12 -100 -27Z", hull);
    line(pen, "M-100 -27Q-90 -11 -60 -9Q0 -6 60 -9Q90 -11 100 -27", mix(hull, INK.white, 0.55), 3);
    box(pen, 62, -7, 17, 12, INK.white, 2);
    pen.fillStyle = INK.night;
    pen.font = "800 10px sans-serif";
    pen.textAlign = "center";
    pen.fillText(number, 70.5, 2.6);
    arms.forEach((draw) => draw());
  });
}

// The farthest first, so the near ones pass in front
const LANES = [
  { behind: 420, y: 34, size: 0.62 },
  { behind: 210, y: 62, size: 0.76 },
  { behind: 0, y: 100, size: 0.94 },
];
const GAP = 210;
const REST = 2; // seconds with nobody on the water before they come again

/** Canoes cross from left to right, go off the edge, and two seconds later come again. */
export function race(pen: Pen, width: number, time: number, water: number, count: number, speed: number) {
  const turn = (width + 340 + (count - 1) * GAP) / speed + REST;
  const start = (width * 0.5 + 40) / speed; // already on the water when the page opens
  const gone = ((time + start) % turn) * speed;
  LANES.slice(LANES.length - count).forEach(({ behind, y, size }, i) => {
    const stroke = (time * 3 + (count - i) * 1.7) % (FULL * 1000);
    canoe(pen, -width / 2 - 130 + gone - behind, water + y, size, stroke, CREWS[count - 1 - i]);
  });
}
