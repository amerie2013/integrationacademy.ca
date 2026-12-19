// Figure builders for the EQAO bank: a labelled coordinate plane, tables,
// box plots on an axis, and a small drawing kit for geometry diagrams.
import type { Figure } from "../eqao";

export const K = { ink: "#0f172a", grid: "#dbe3ec", a: "#1b7a44", b: "#2563eb", red: "#dc2626", muted: "#475569", fill: "#d7eedf", fill2: "#dbe7fb" };
const wrap = (w: number, h: number, body: string, px = w): Figure => ({
  type: "svg",
  svg: `<svg viewBox="0 0 ${w} ${h}" style="width:${px}px;max-width:100%;font-family:Inter,sans-serif" xmlns="http://www.w3.org/2000/svg">${body}</svg>`,
});
const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const f1 = (n: number) => n.toFixed(1);
const txt = (x: number, y: number, s: string | number, o: { size?: number; fill?: string; anchor?: string; weight?: number; italic?: boolean } = {}) =>
  `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.size ?? 12}" text-anchor="${o.anchor ?? "middle"}" fill="${o.fill ?? K.ink}"${o.weight ? ` font-weight="${o.weight}"` : ""}${o.italic ? ` font-style="italic"` : ""}>${esc(s)}</text>`;

export type P = [number, number];
export type PlaneOpts = {
  x: [number, number, number]; // min, max, labelled step
  y: [number, number, number];
  lines?: { pts: P[]; color?: string; label?: string; dash?: boolean }[];
  pts?: { at: P; label?: string; color?: string }[];
  shade?: P[]; // polygon in graph units
  xlab?: string; ylab?: string; title?: string; w?: number; h?: number;
};
/** Coordinate plane with grid, numbered axes, polylines, points and a shaded region. */
export function plane(o: PlaneOpts): Figure {
  const [x0, x1, xs] = o.x, [y0, y1, ys] = o.y;
  const w = o.w ?? 300, h = o.h ?? 230, ml = 52, mt = o.title ? 34 : 18, mb = 42;
  const named = (o.lines ?? []).filter((l) => l.label), side = named.length > 1; // several names: write each one to the right of its line
  const mr = side ? Math.max(...named.map((l) => l.label!.length)) * 7.4 + 12 : 26;
  const placed: number[] = [];
  const X = (v: number) => ml + ((v - x0) / (x1 - x0)) * w, Y = (v: number) => mt + h - ((v - y0) / (y1 - y0)) * h;
  const ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
  const id = "c" + [x0, x1, y0, y1, w].join("_").replace(/[.-]/g, "n");
  let b = `<defs><clipPath id="${id}"><rect x="${ml}" y="${mt}" width="${w}" height="${h}"/></clipPath></defs>`;
  for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) b += `<line x1="${f1(X(v))}" y1="${mt}" x2="${f1(X(v))}" y2="${mt + h}" stroke="${K.grid}"/>`;
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) b += `<line x1="${ml}" y1="${f1(Y(v))}" x2="${ml + w}" y2="${f1(Y(v))}" stroke="${K.grid}"/>`;
  if (o.shade) b += `<polygon points="${o.shade.map(([x, y]) => `${f1(X(x))},${f1(Y(y))}`).join(" ")}" fill="${K.a}" fill-opacity="0.2" clip-path="url(#${id})"/>`;
  b += `<line x1="${ml}" y1="${f1(Y(ay))}" x2="${ml + w + 6}" y2="${f1(Y(ay))}" stroke="${K.ink}" stroke-width="1.5"/><line x1="${f1(X(ax))}" y1="${mt + h}" x2="${f1(X(ax))}" y2="${mt - 6}" stroke="${K.ink}" stroke-width="1.5"/>`;
  for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) { const t = +v.toFixed(4); if (t === 0 && x0 < 0) continue; b += txt(X(v), Y(ay) + 14, t, { size: 10, fill: K.muted }); }
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) { const t = +v.toFixed(4); if (t === 0 && (y0 < 0 || x0 === 0)) { if (y0 < 0 || ay === 0 && x0 < 0) continue; } b += txt(X(ax) - 6, Y(v) + 3.5, t, { size: 10, fill: K.muted, anchor: "end" }); }
  for (const l of o.lines ?? []) {
    const c = l.color ?? K.a;
    b += `<polyline points="${l.pts.map(([x, y]) => `${f1(X(x))},${f1(Y(y))}`).join(" ")}" fill="none" stroke="${c}" stroke-width="2.4"${l.dash ? ` stroke-dasharray="7 5"` : ""} clip-path="url(#${id})"/>`;
    if (l.label) {
      const inside = l.pts.filter(([x, y]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
      const e = inside[inside.length - 1] ?? l.pts[l.pts.length - 1];
      if (side) {
        let ty = Y(e[1]) + 4;
        while (placed.some((p) => Math.abs(p - ty) < 14)) ty += 2;
        placed.push(ty);
        b += txt(X(e[0]) + 6, ty, l.label, { size: 12, fill: c, weight: 700, anchor: "start" });
      } else b += txt(Math.min(X(e[0]) + 6, ml + w + 10), Math.max(Y(e[1]) - 6, mt + 8), l.label, { size: 12, fill: c, weight: 700, anchor: X(e[0]) > ml + w - 40 ? "end" : "start" });
    }
  }
  for (const p of o.pts ?? []) {
    b += `<circle cx="${f1(X(p.at[0]))}" cy="${f1(Y(p.at[1]))}" r="4" fill="${p.color ?? K.ink}"/>`;
    if (p.label) b += txt(X(p.at[0]) + 7, Y(p.at[1]) - 7, p.label, { size: 11, weight: 700, fill: p.color ?? K.ink, anchor: "start" });
  }
  if (o.title) b += txt(ml + w / 2, 16, o.title, { size: 12.5, weight: 700 });
  b += txt(ml + w / 2, mt + h + 34, o.xlab ?? "x", { size: 11.5, fill: K.muted, italic: !o.xlab });
  b += o.ylab ? `<text transform="translate(13 ${mt + h / 2}) rotate(-90)" font-size="11.5" text-anchor="middle" fill="${K.muted}">${esc(o.ylab)}</text>` : txt(X(ax) + 10, mt - 4, "y", { size: 11.5, fill: K.muted, italic: true });
  return wrap(ml + w + mr, mt + h + mb, b, 400);
}

/** Table of values or data table. */
export function table(head: (string | number)[], rows: (string | number)[][], title?: string): Figure {
  const cw = head.map((h, i) => Math.max(64, 18 + 7.4 * Math.max(String(h).length, ...rows.map((r) => String(r[i]).length))));
  const W = cw.reduce((a, c) => a + c, 0), rh = 28, top = title ? 26 : 2;
  let b = title ? txt(W / 2 + 2, 16, title, { weight: 700, size: 12.5 }) : "";
  b += `<rect x="2" y="${top}" width="${W}" height="${rh}" fill="${K.fill}"/>`;
  [head, ...rows].forEach((row, j) => {
    let x = 2;
    row.forEach((c, i) => {
      b += `<rect x="${f1(x)}" y="${top + j * rh}" width="${f1(cw[i])}" height="${rh}" fill="none" stroke="${K.muted}"/>` + txt(x + cw[i] / 2, top + j * rh + 18.5, c, { size: 13, weight: j ? undefined : 700 });
      x += cw[i];
    });
  });
  return wrap(W + 4, top + rh * (rows.length + 1) + 4, b);
}

/** One or more box plots over a shared numbered axis. Each box is [min, Q1, median, Q3, max]. */
export function boxes(list: { label?: string; five: number[] }[], axis: [number, number, number], xlab?: string): Figure {
  const w = 340, ml = list.some((l) => l.label) ? 74 : 20, rowH = 50, X = (v: number) => ml + ((v - axis[0]) / (axis[1] - axis[0])) * w;
  const base = 10 + rowH * list.length;
  let b = "";
  for (let v = axis[0]; v <= axis[1] + 1e-9; v += axis[2]) b += `<line x1="${f1(X(v))}" y1="6" x2="${f1(X(v))}" y2="${base + 5}" stroke="${K.grid}"/>` + txt(X(v), base + 19, v, { size: 10.5, fill: K.muted });
  b += `<line x1="${ml}" y1="${base}" x2="${ml + w}" y2="${base}" stroke="${K.ink}" stroke-width="1.5"/>`;
  list.forEach((l, i) => {
    const [mn, q1, md, q3, mx] = l.five, y = 10 + rowH * i + rowH / 2 - 4;
    const S = `stroke="${K.ink}" stroke-width="1.6"`;
    b += `<path d="M${f1(X(mn))} ${y - 7}v14M${f1(X(mx))} ${y - 7}v14M${f1(X(mn))} ${y}H${f1(X(q1))}M${f1(X(q3))} ${y}H${f1(X(mx))}" ${S} fill="none"/><rect x="${f1(X(q1))}" y="${y - 13}" width="${f1(X(q3) - X(q1))}" height="26" fill="${i ? K.fill2 : K.fill}" ${S}/><line x1="${f1(X(md))}" y1="${y - 13}" x2="${f1(X(md))}" y2="${y + 13}" ${S}/>`;
    if (l.label) b += txt(ml - 10, y + 4, l.label, { anchor: "end", weight: 700 });
  });
  if (xlab) b += txt(ml + w / 2, base + 36, xlab, { size: 11.5, fill: K.muted });
  return wrap(ml + w + 16, base + (xlab ? 44 : 26), b, 440);
}

/** Integer number line with labelled dots. */
export function dots(min: number, max: number, marks: { at: number; label?: string }[], step = 1, minor = 0): Figure {
  const w = 380, X = (v: number) => 20 + ((v - min) / (max - min)) * w;
  let b = `<line x1="10" y1="42" x2="${w + 30}" y2="42" stroke="${K.ink}" stroke-width="1.5"/>`;
  if (minor) for (let v = min; v <= max + 1e-9; v += minor) b += `<line x1="${f1(X(v))}" y1="38" x2="${f1(X(v))}" y2="46" stroke="${K.muted}"/>`;
  for (let v = min; v <= max + 1e-9; v += step) b += `<line x1="${f1(X(v))}" y1="35" x2="${f1(X(v))}" y2="49" stroke="${K.ink}" stroke-width="1.3"/>` + txt(X(v), 64, +v.toFixed(3), { size: 11, fill: K.muted });
  for (const m of marks) b += `<circle cx="${f1(X(m.at))}" cy="42" r="5" fill="${K.a}"/>` + (m.label ? txt(X(m.at), 26, m.label, { weight: 700, fill: K.a }) : "");
  return wrap(w + 40, 72, b, 430);
}

// ── geometry drawing kit ─────────────────────────────────────
export type El =
  | { poly: P[]; fill?: string; dash?: boolean }
  | { seg: [P, P]; dash?: boolean; color?: string }
  | { t: string; at: P; color?: string; anchor?: string }
  | { right: P; dx?: 1 | -1; dy?: 1 | -1 } // right-angle mark; opens right/up by default
  | { raw: string };
/** Draw in pixel coordinates (y down). */
export function draw(w: number, h: number, els: El[], px = w): Figure {
  let b = "";
  for (const e of els) {
    if ("poly" in e) b += `<polygon points="${e.poly.map((p) => p.map(f1).join(",")).join(" ")}" fill="${e.fill ?? K.fill}" stroke="${K.ink}" stroke-width="1.7"${e.dash ? ` stroke-dasharray="5 4"` : ""}/>`;
    else if ("seg" in e) b += `<line x1="${f1(e.seg[0][0])}" y1="${f1(e.seg[0][1])}" x2="${f1(e.seg[1][0])}" y2="${f1(e.seg[1][1])}" stroke="${e.color ?? K.ink}" stroke-width="1.6"${e.dash ? ` stroke-dasharray="5 4"` : ""}/>`;
    else if ("t" in e) b += txt(e.at[0], e.at[1], e.t, { size: 13, fill: e.color ?? K.ink, anchor: e.anchor, weight: 600 });
    else if ("right" in e) { const [x, y] = e.right, d = 11, sx = e.dx ?? 1, sy = e.dy ?? -1; b += `<path d="M${x + sx * d} ${y}V${y + sy * d}H${x}" fill="none" stroke="${K.ink}" stroke-width="1.2"/>`; }
    else b += e.raw;
  }
  return wrap(w, h, b, px);
}
const S = `stroke="${K.ink}" stroke-width="1.7"`;
/** Solid shapes used inside draw(): centre x, top y, radius/half-width, height. */
export const cyl = (cx: number, y: number, r: number, h: number, fill = K.fill): El => ({ raw: `<path d="M${cx - r} ${y}V${y + h}A${r} ${r * 0.28} 0 0 0 ${cx + r} ${y + h}V${y}" fill="${fill}" ${S}/><path d="M${cx - r} ${y + h}A${r} ${r * 0.28} 0 0 1 ${cx + r} ${y + h}" fill="none" ${S} stroke-dasharray="4 4"/><ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r * 0.28}" fill="#fff" ${S}/>` });
export const cone = (cx: number, y: number, r: number, h: number, fill = K.fill): El => ({ raw: `<path d="M${cx - r} ${y + h}L${cx} ${y}L${cx + r} ${y + h}A${r} ${r * 0.28} 0 0 1 ${cx - r} ${y + h}" fill="${fill}" ${S}/><path d="M${cx - r} ${y + h}A${r} ${r * 0.28} 0 0 1 ${cx + r} ${y + h}" fill="none" ${S} stroke-dasharray="4 4"/>` });
export const prism = (x: number, y: number, w: number, h: number, d: number, fill = K.fill): El => ({ raw: `<path d="M${x} ${y}L${x + d} ${y - d * 0.6}H${x + d + w}V${y - d * 0.6 + h}L${x + w} ${y + h}V${y}Z" fill="${fill}" ${S}/><path d="M${x + w} ${y}L${x + w + d} ${y - d * 0.6}" ${S}/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${S}/>` });
export const pyramid = (x: number, y: number, w: number, h: number, d: number, fill = K.fill): El => ({ raw: `<path d="M${x + (w + d) / 2} ${y}L${x} ${y + h}H${x + w}L${x + w + d} ${y + h - d * 0.6}Z" fill="${fill}" ${S}/><path d="M${x + (w + d) / 2} ${y}L${x + w} ${y + h}" ${S}/><path d="M${x} ${y + h}L${x + d} ${y + h - d * 0.6}H${x + w + d}M${x + d} ${y + h - d * 0.6}L${x + (w + d) / 2} ${y}" fill="none" ${S} stroke-dasharray="4 4"/>` });
