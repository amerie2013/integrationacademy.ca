// Shared pieces for the EQAO question bank: the template type, the seeded RNG,
// and one builder per item type on the real assessment (single-selection,
// multiple-selection, key entry, drop-down menu, drag and drop).
//
// Text conventions used in prompts, choices and solutions:
//   $...$    KaTeX        ¤   a literal dollar sign (safe inside and outside math)
//   ```...```  a block of pseudocode        {0}, {1}  a drop-down slot (dropdown only)
// Solutions are written one step per line.
import type { QKind } from "../quiz";
import type { Difficulty, Figure, Strand } from "../eqao";

export type Generated = {
  id: string;
  templateId: string;
  strand: Strand;
  difficulty: Difficulty;
  kind: QKind;
  prompt: string;
  figure: Figure;
  choices?: any;
  answer: any;
  tolerance?: number | null;
  points: number;
  feedback?: string | null;
};

export type Built = Omit<Generated, "id" | "strand" | "difficulty" | "templateId">;
export type Template = { id: string; strand: Strand; difficulty: Difficulty; build: (r: Rng) => Built };
export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const ri = (r: Rng, min: number, max: number) => min + Math.floor(r() * (max - min + 1));
export const pick = <T,>(r: Rng, a: readonly T[]): T => a[Math.floor(r() * a.length)];
export function shuffle<T>(r: Rng, a: readonly T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

// ── number formatting ────────────────────────────────────────
export const rd = (n: number, p = 2) => Math.round((n + Number.EPSILON) * 10 ** p) / 10 ** p;
/** Dollars: ¤1 250 style is avoided; whole amounts print without cents. */
export const money = (n: number) => "¤" + (Number.isInteger(rd(n)) ? String(rd(n)) : rd(n).toFixed(2));
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** LaTeX fraction in lowest terms (no surrounding $). */
export function frac(n: number, d: number): string {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  if (d === 1) return String(n);
  return `${n < 0 ? "-" : ""}\\dfrac{${Math.abs(n)}}{${d}}`;
}
/** "+ 3" / "- 3" / "" for appending a constant. */
export const plus = (b: number, v = "") => {
  if (b === 0) return "";
  const a = Math.abs(b);
  return ` ${b > 0 ? "+" : "-"} ${v && a === 1 ? "" : a}${v}`;
};
/** Leading term such as 3x, -x, x. */
export const lead = (a: number, v: string) => (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
/** y = mx + b, without $. */
export const line = (m: number, b: number, y = "y", x = "x") =>
  m === 0 ? `${y} = ${b}` : `${y} = ${lead(m, x)}${plus(b)}`;
export const paren = (n: number) => (n < 0 ? `(${n})` : String(n));
export const steps = (...s: string[]) => s.filter((x, i) => x !== s[i - 1]).join("\n");

// ── item builders ────────────────────────────────────────────
const L = ["a", "b", "c", "d", "e", "f"];
type Opt = string | number;
const uniq = (a: Opt[]) => [...new Set(a.map(String))];

export function num(prompt: string, answer: number, tolerance = 0, figure: Figure = null, feedback?: string): Built {
  return { kind: "numeric", prompt, figure, answer: rd(answer, 6), tolerance, points: 1, feedback };
}
/** Single selection. Extra distractors are welcome: duplicates are dropped and three are kept. */
export function mc(r: Rng, prompt: string, correct: Opt, distractors: Opt[], figure: Figure = null, feedback?: string): Built {
  const wrong = uniq(distractors).filter((t) => t !== String(correct)).slice(0, 3);
  const order = shuffle(r, [String(correct), ...wrong]);
  return { kind: "multiple_choice", prompt, figure, choices: order.map((t, i) => ({ id: L[i], text: t })), answer: L[order.indexOf(String(correct))], points: 1, feedback };
}
/** Single selection keeping the written order (for "Both", "Neither", graphs A–D…). */
export function mcFixed(prompt: string, options: Opt[], correctIndex: number, figure: Figure = null, feedback?: string): Built {
  return { kind: "multiple_choice", prompt, figure, choices: options.map((t, i) => ({ id: L[i], text: String(t) })), answer: L[correctIndex], points: 1, feedback };
}
export function ms(r: Rng, prompt: string, correct: Opt[], distractors: Opt[], figure: Figure = null, feedback?: string): Built {
  const good = uniq(correct);
  const order = shuffle(r, [...good, ...uniq(distractors).filter((t) => !good.includes(t))]);
  return { kind: "multiple_select", prompt, figure, choices: order.map((t, i) => ({ id: L[i], text: t })), answer: order.map((t, i) => (good.includes(t) ? L[i] : "")).filter(Boolean), points: 1, feedback };
}
/** Drop-down menus inside a sentence: "Graph {0} is {1} times steeper." First option given is the correct one. */
export function dropdown(r: Rng, prompt: string, stem: string, blanks: Opt[][], figure: Figure = null, feedback?: string): Built {
  const options = blanks.map((b) => {
    const u = uniq(b);
    return u.every((x) => /^-?[\d.]+$/.test(x)) ? [...u].sort((x, y) => Number(x) - Number(y)) : shuffle(r, u);
  });
  return { kind: "matching", prompt, figure, choices: { mode: "dropdown", stem, options }, answer: blanks.map((b, i) => options[i].indexOf(String(b[0]))), points: 1, feedback };
}
/** Drag and drop: each left item takes one tile; `extra` tiles are never used. */
export function drag(r: Rng, prompt: string, pairs: [string, string][], extra: string[], figure: Figure = null, feedback?: string): Built {
  const order = shuffle(r, pairs);
  const right = shuffle(r, uniq([...pairs.map((p) => p[1]), ...extra]));
  return { kind: "matching", prompt, figure, choices: { mode: "drag", left: order.map((p) => p[0]), right }, answer: order.map((p) => right.indexOf(p[1])), points: 1, feedback };
}
