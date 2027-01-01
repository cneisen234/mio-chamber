// What every moving scene is drawn with, in the same flat colors as the painted pictures.

export type Pen = CanvasRenderingContext2D;
/** Draws one moment. `width`: how much shows, in the scene's own units, with 0 in the middle. `time`: seconds since it began. */
export type Draw = (pen: Pen, width: number, time: number, pictures: HTMLImageElement[]) => void;
export type Point = [x: number, y: number];

export const FULL = Math.PI * 2;

export const INK = {
  navy: "#1D3A5C", night: "#122840", sky: "#4FA3D9", water: "#246391", blue: "#2E7DB2", green: "#477320", lime: "#7AB33C",
  cream: "#F4F1E8", paper: "#FBF9F3", white: "#ffffff", red: "#b2432c", hull: "#b93f29", rust: "#c2572c", gold: "#e3ad3c", vest: "#e9b23c",
  lamp: "#F7C667", light: "#ffe28a", wood: "#7a5b3a", plank: "#6b4c31", iron: "#3b4148", rope: "#5d5a55",
};
export const BULBS = ["#ffd76a", "#ff8f6b", "#9fe08a", "#8fd0ff", "#ffffff"];

/** Kept between 0 and 1. */
export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before `from`, 1 after `to`, easing in and out between them. */
export function ease(time: number, from: number, to: number) {
  const t = clamp((time - from) / (to - from));
  return t * t * (3 - 2 * t);
}
/** A number from 0 to 1 that looks random and is always the same for the same `n`. */
export function chance(n: number, kind: number) {
  const x = Math.sin(n * 127.1 + kind * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const fade = (hex: string, strength: number) => `rgba(${channels(hex).join(",")},${strength})`;
export function mix(a: string, b: string, t: number) {
  const to = channels(b);
  return `#${channels(a).map((v, i) => Math.round(lerp(v, to[i], t)).toString(16).padStart(2, "0")).join("")}`;
}

export function shape(pen: Pen, d: string, fill: string) {
  pen.fillStyle = fill;
  pen.fill(new Path2D(d));
}
export function line(pen: Pen, d: string, color: string, width: number) {
  pen.strokeStyle = color;
  pen.lineWidth = width;
  pen.lineCap = "round";
  pen.lineJoin = "round";
  pen.stroke(new Path2D(d));
}
export const poly = (pen: Pen, points: Point[], fill: string) => shape(pen, `M${points.map((p) => p.join(" ")).join("L")}Z`, fill);
export function box(pen: Pen, x: number, y: number, w: number, h: number, fill: string, corner = 0) {
  pen.fillStyle = fill;
  pen.beginPath();
  pen.roundRect(x, y, w, h, corner);
  pen.fill();
}
export function oval(pen: Pen, x: number, y: number, rx: number, ry: number, fill: string, turn = 0) {
  pen.fillStyle = fill;
  pen.beginPath();
  pen.ellipse(x, y, rx, ry, turn, 0, FULL);
  pen.fill();
}
export function ring(pen: Pen, x: number, y: number, rx: number, ry: number, color: string, width: number) {
  pen.strokeStyle = color;
  pen.lineWidth = width;
  pen.beginPath();
  pen.ellipse(x, y, rx, ry, 0, 0, FULL);
  pen.stroke();
}
export function glow(pen: Pen, x: number, y: number, size: number, color: string, strength: number) {
  const light = pen.createRadialGradient(x, y, 0, x, y, size);
  light.addColorStop(0, fade(color, strength));
  light.addColorStop(1, fade(color, 0));
  pen.fillStyle = light;
  pen.fillRect(x - size, y - size, size * 2, size * 2);
}
/** Draws with 0, 0 moved to a spot, at a size. */
export function at(pen: Pen, x: number, y: number, size: number, draw: () => void) {
  pen.save();
  pen.translate(x, y);
  pen.scale(size, size);
  draw();
  pen.restore();
}

export type Look = { coat: string; hat?: string; cap?: string; hair?: string; scarf?: string; skirt?: boolean; cheering?: boolean };

/** Someone standing, `height` tall. `hat`: for winter. `cap`: for summer. */
export function person(pen: Pen, x: number, y: number, height: number, { coat, hat, cap, hair = "#4a3428", scarf, skirt = false, cheering = false }: Look) {
  const skin = "#e3b595";
  at(pen, x, y, height / 100, () => {
    box(pen, -13, -44, 11, 44, "#2b3442", 4);
    box(pen, 2, -44, 11, 44, "#232a35", 4);
    box(pen, -15, -5, 14, 6, "#2a2320", 3);
    box(pen, 1, -5, 14, 6, "#2a2320", 3);
    shape(pen, skirt ? "M-16 -76Q0 -84 16 -76L23 -24Q0 -18 -23 -24Z" : "M-17 -72Q-15 -82 0 -82Q15 -82 17 -72L19 -36Q0 -31 -19 -36Z", coat);
    shape(pen, skirt ? "M3 -81Q14 -81 16 -76L23 -24Q14 -20 5 -20Z" : "M4 -82Q15 -81 17 -72L19 -36Q12 -33 6 -33Z", mix(coat, "#000000", 0.2));
    line(pen, cheering ? "M-15 -74L-27 -98" : "M-16 -74Q-22 -58 -19 -42", mix(coat, INK.white, 0.08), 9);
    line(pen, cheering ? "M15 -74L29 -96" : "M16 -74Q22 -58 19 -42", mix(coat, "#000000", 0.12), 9);
    if (cheering) {
      oval(pen, -28, -101, 4.6, 4.6, skin);
      oval(pen, 30, -99, 4.6, 4.6, skin);
    }
    oval(pen, 0, -91, 9.5, 10.5, skin);
    shape(pen, "M-9.5 -92Q-10 -103 0 -103Q10 -103 9.5 -92Q5 -98 -9.5 -92Z", hair);
    if (scarf) box(pen, -10, -84, 20, 6, scarf, 3);
    if (cap) {
      shape(pen, "M-10 -94Q-10 -106 0 -106Q10 -106 10 -94Z", cap);
      shape(pen, "M-10 -95L-21 -93Q-20 -90 -9 -91.5Z", mix(cap, "#000000", 0.2));
    }
    if (hat) {
      shape(pen, "M-10.5 -95Q-10 -108 0 -108Q10 -108 10.5 -95Z", hat);
      box(pen, -11.5, -97, 23, 5, mix(hat, INK.white, 0.35), 2.5);
      oval(pen, 0, -109, 3.6, 3.6, mix(hat, INK.white, 0.55));
    }
  });
}
