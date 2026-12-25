// EQAO question generator. Every template randomizes its numbers, context and
// figure, and every answer is computed, so lib/quiz.ts can auto-grade it.
// Selection avoids templates the student has already seen (see seenFromAttempts),
// so a repeated test uses different question types, not just new numbers.
import type { Difficulty, Strand } from "./eqao";
import { Generated, Template, mulberry32, shuffle } from "./eqaoBank/core";
import { CLASSIC } from "./eqaoBank/classic";
import { NUMBER } from "./eqaoBank/number";
import { ALGEBRA } from "./eqaoBank/algebra";
import { DATA } from "./eqaoBank/data";
import { GEOMETRY } from "./eqaoBank/geometry";
import { FINANCE } from "./eqaoBank/finance";
import { TOUGH } from "./eqaoBank/tough";

export type { Generated } from "./eqaoBank/core";
export const TEMPLATES: Template[] = [...NUMBER, ...ALGEBRA, ...DATA, ...GEOMETRY, ...FINANCE, ...TOUGH, ...CLASSIC];

export type Level = Difficulty | "mixed";
export type ExamQuestion = Generated & { field?: boolean };

export function templateCount(strand?: Strand, difficulty?: Difficulty): number {
  return TEMPLATES.filter((t) => (!strand || t.strand === strand) && (!difficulty || t.difficulty === difficulty)).length;
}

/** Number of usable options; random draws that collapse two options into one are redrawn. */
function usable(q: Omit<Generated, "id" | "strand" | "difficulty" | "templateId">): boolean {
  if (q.kind === "multiple_choice") return q.choices.length === 4 && new Set(q.choices.map((c: any) => c.text)).size === 4;
  if (q.kind === "multiple_select") return q.choices.length >= 4 && new Set(q.choices.map((c: any) => c.text)).size === q.choices.length;
  if (q.kind === "numeric") return Number.isFinite(q.answer);
  if (q.kind === "matching") return q.answer.every((a: number) => a >= 0) && (q.choices.options ?? []).every((o: string[]) => o.length >= 2);
  return true;
}

export function make(t: Template): Generated {
  for (let i = 0; ; i++) {
    const seed = (Math.random() * 2 ** 32) >>> 0;
    const q = t.build(mulberry32(seed));
    if (usable(q) || i > 60) return { ...q, id: `${t.id}_${seed}`, templateId: t.id, strand: t.strand, difficulty: t.difficulty };
  }
}

// ── avoiding repeats ─────────────────────────────────────────
/** templateId → how recently it was seen (1 = oldest). Missing = never seen. */
export type Seen = Map<string, number>;
/** Build the history from saved attempts (oldest first); answer keys are question ids. */
export function seenFromAttempts(attempts: { answers: any }[]): Seen {
  const seen: Seen = new Map();
  for (const a of attempts) markSeen(seen, Object.keys(a.answers ?? {}).map((k) => k.replace(/_\d+$/, "")));
  return seen;
}
export function markSeen(seen: Seen, ids: string[]) {
  const n = Math.max(0, ...seen.values()) + 1;
  for (const id of ids) seen.set(id, n);
}

const NEAR: Record<Difficulty, Difficulty[]> = { easy: ["easy", "medium", "hard"], medium: ["medium", "hard", "easy"], hard: ["hard", "medium", "easy"] };
/** One unused template of the strand: right difficulty first, then never seen, then seen longest ago. */
function choose(strand: Strand, difficulty: Difficulty, used: Set<string>, seen: Seen): Template | null {
  for (const d of NEAR[difficulty]) {
    const pool = shuffle(Math.random, TEMPLATES.filter((t) => t.strand === strand && t.difficulty === d && !used.has(t.id)));
    if (pool.length) return pool.sort((a, b) => (seen.get(a.id) ?? 0) - (seen.get(b.id) ?? 0))[0];
  }
  return null;
}

// ── the simulated assessment ─────────────────────────────────
// 54 questions: 50 operational + 4 field-test, in 2 sessions × 2 stages.
// Operational questions per strand follow the EQAO Framework blueprint:
// Number 10, Algebra 18, Data 8, Geometry & Measurement 8, Financial Literacy 6.
export type Module = "medium" | "lower" | "higher" | "challenge";
type Plan = Record<Strand, number>;
const PLANS: [Plan, Plan] = [
  { number: 2, algebra: 5, data: 2, geometry_measurement: 2, financial_literacy: 1 },
  { number: 3, algebra: 4, data: 2, geometry_measurement: 2, financial_literacy: 2 },
];
// share of easy / medium / hard questions in each module
const MIX: Record<Module, [number, number, number]> = { medium: [0.15, 0.45, 0.4], lower: [0.3, 0.5, 0.2], higher: [0, 0.3, 0.7], challenge: [0, 0, 1] };

function difficulties(n: number, [e, m]: [number, number, number]): Difficulty[] {
  const ne = Math.round(n * e), nm = Math.round(n * m);
  return shuffle(Math.random, Array.from({ length: n }, (_, i): Difficulty => (i < ne ? "easy" : i < ne + nm ? "medium" : "hard")));
}

/** One stage (first stage of a session: 13 questions, second: 14, each with 1 unscored field-test question). */
export function generateStage(stage: 1 | 2, module: Module, used: Set<string>, seen: Seen = new Map()): ExamQuestion[] {
  const plan = PLANS[stage - 1];
  const strands = (Object.keys(plan) as Strand[]).flatMap((s) => Array<Strand>(plan[s]).fill(s));
  const diffs = difficulties(strands.length, MIX[module]);
  const all = Object.keys(plan) as Strand[];
  const slots = [...strands.map((s, i) => ({ s, d: diffs[i], field: false })), { s: all[Math.floor(Math.random() * all.length)], d: (module === "challenge" ? "hard" : "medium") as Difficulty, field: true }];
  const out: ExamQuestion[] = [];
  for (const x of slots) {
    const t = choose(x.s, x.d, used, seen);
    if (!t) continue;
    used.add(t.id);
    out.push({ ...make(t), ...(x.field ? { field: true } : {}) });
  }
  return shuffle(Math.random, out);
}

/** Estimate ability with a one-parameter IRT model, as EQAO's design does, then apply cut points for Levels 1–4 (0 = below Level 1). */
export function estimateLevel(items: { difficulty: Difficulty; correct: boolean }[]): { theta: number; level: 0 | 1 | 2 | 3 | 4; within: number } {
  const B: Record<Difficulty, number> = { easy: -1.1, medium: 0, hard: 1.1 };
  let sw = 0, st = 0;
  for (let t = -4; t <= 4.001; t += 0.05) {
    let w = Math.exp((-t * t) / 4); // weak prior
    for (const q of items) { const p = 1 / (1 + Math.exp(B[q.difficulty] - t)); w *= q.correct ? p : 1 - p; }
    sw += w; st += w * t;
  }
  const theta = sw ? st / sw : 0, cuts = [-4, -1.9, -0.8, 0.2, 1.5, 4];
  let level = 0; while (level < 4 && theta >= cuts[level + 1]) level++;
  return { theta, level: level as 0 | 1 | 2 | 3 | 4, within: Math.min(1, Math.max(0, (theta - cuts[level]) / (cuts[level + 1] - cuts[level]))) };
}

// ── practice sets ────────────────────────────────────────────
/** Practice set of distinct question types at one level, or mixed (leaning harder, like the test). */
export function generateSet(strand: Strand, n = 10, level: Level = "mixed", seen: Seen = new Map()): Generated[] {
  const diffs: Difficulty[] = level === "mixed" ? difficulties(n, [0.1, 0.3, 0.6]) : Array(n).fill(level);
  const used = new Set<string>(), out: Generated[] = [];
  for (const d of diffs) {
    let t = choose(strand, d, used, seen);
    if (level !== "mixed" && t && t.difficulty !== level) t = null; // never pad a Hard set with easy questions
    if (!t) continue;
    used.add(t.id);
    out.push(make(t));
  }
  return out;
}
