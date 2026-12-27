// MAP4C figures. Every helper returns a standalone SVG string; build.mjs wraps it for lessons (HTML),
// worksheets (PNG), assignments and bank (uploaded SVG). Labels are fitted by ../mcf3m/fit.mjs.
import { planeDoc } from "../mth1w-ch4/figs4.mjs";
import { figDoc, polygon, rightTri, rect, prism, triPrism, cylinder, cone, pyramid, sphere, prismNet, cylinderNet } from "../mth1w-ch5/figs5.mjs";
export { areaBox } from "../mcf3m/figs.mjs";
import { fitSvg } from "../mcf3m/fit.mjs";
export { polygon, rightTri, rect, prism, triPrism, cylinder, cone, pyramid, sphere, prismNet, cylinderNet };
export { mc as C, ms as S, num as N, fill as B, tf as T, mx as X } from "../mhf4u-ch7/bank/kit.mjs";
export const R = String.raw;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/(^|[\s(×=÷])-(?=[\d.a-z(])/g, "$1−").replace(/ - /g, " − ");
const doc = (w, h, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Arial, sans-serif"><rect width="${w}" height="${h}" fill="#fff"/>${s}</svg>`;
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s ?? 15}" font-weight="${o.w ?? 700}" text-anchor="${o.a ?? "middle"}" fill="${o.c ?? "#0f172a"}">${esc(t)}</text>`;
const tw = (t, s = 15) => String(t).length * s * 0.6;
export const r2 = (v) => Math.round(v * 100) / 100;

/** coordinate plane: P([xmin,xmax,ymin,ymax], {lines,curves,points,…}). Lines may be [m,b,color,label]; a labelled line is drawn as a
 *  curve so its label is placed clear of everything else. Point labels go to the corner that touches the least. */
export function P(v, o = {}) {
  const L = (o.lines ?? []).map((l) => Array.isArray(l) ? { m: l[0], b: l[1], color: l[2] ?? "blue", label: l[3] } : l);
  const curves = [...(o.curves ?? []), ...L.filter((l) => l.label && !l.dash).map((l) => ({ f: (x) => l.m * x + l.b, color: l.color, label: l.label }))], lines = L.filter((l) => !l.label || l.dash);
  const W = o.width ?? 340, H = o.height ?? (Math.abs(v[3] - v[2] - (v[1] - v[0])) < 1e-9 ? W : Math.round(W * 0.68)), X = (x) => 34 + ((x - v[0]) / (v[1] - v[0])) * W, Y = (y) => 10 + H - ((y - v[2]) / (v[3] - v[2])) * H;
  // two or more lines: put each name where its own line is far from the others
  const all = [...curves, ...lines.map((l) => ({ f: (x) => l.m * x + l.b }))];
  if (all.length > 1) for (const c of curves) if (c.label && c.lx === undefined && L.length > 1) { let best = null; for (let i = 6; i <= 90; i++) { const x = v[0] + ((v[1] - v[0]) * i) / 100, y = Y(c.f(x)); if (y < 26 || y > H - 6) continue; const gap = Math.min(70, ...all.filter((d) => d !== c).map((d) => Math.abs(Y(d.f(x)) - y))) - (o.points ?? []).filter((p) => Math.hypot(X(p.x ?? p[0]) - X(x), Y(p.y ?? p[1]) - y) < 45).length * 25 - Math.abs(i - 60) * 0.1; if (!best || gap > best.gap) best = { gap, x }; } if (best) c.lx = best.x; }
  const obs = []; for (const f of [...curves, ...lines.map((l) => ({ f: (x) => l.m * x + l.b }))]) for (let i = 0; i <= 400; i++) { const a = f.a ?? v[0], b = f.b ?? v[1], x = a + ((b - a) * i) / 400; obs.push([X(x), Y(f.f(x))]); }
  for (const g of o.segs ?? []) for (let k = 1; k < g.pts.length; k++) for (let i = 0; i <= 80; i++) obs.push([X(g.pts[k - 1][0] + ((g.pts[k][0] - g.pts[k - 1][0]) * i) / 80), Y(g.pts[k - 1][1] + ((g.pts[k][1] - g.pts[k - 1][1]) * i) / 80)]);
  for (const l of o.vlines ?? []) for (let i = 0; i <= 80; i++) obs.push([X(l.x), 10 + (H * i) / 80]);
  const ax = X(Math.max(v[0], Math.min(v[1], 0))), ay = Y(Math.max(v[2], Math.min(v[3], 0))), done = [];
  const points = (o.points ?? []).map((p) => Array.isArray(p) ? { x: p[0], y: p[1], label: p[2] === undefined ? `(${p[0]}, ${p[1]})` : p[2] || undefined, color: p[3] ?? "red" } : { ...p }).map((p) => {
    if (!p.label || p.lp) return p; const w = String(p.label).length * 7.2; let best;
    [[8, -8], [8, 18], [-8, -8, "end"], [-8, 18, "end"], [0, -13, "middle"], [0, 23, "middle"]].forEach((lp, k) => { const x0 = X(p.x) + lp[0] - (lp[2] === "end" ? w : lp[2] ? w / 2 : 0), x1 = x0 + w, y0 = Y(p.y) + lp[1] - 11, y1 = y0 + 14; let c = k * 0.4;
      for (const [a, b] of obs) if (a > x0 - 1 && a < x1 + 1 && b > y0 && b < y1) c += 1; if (x0 < 36) c += 40; if (x1 > 34 + W) c += 40; if (y0 < 10) c += 30; if (y1 > 10 + H) c += 30;
      if (ay > y0 - 1 && ay < y1 + 1) c += 12; if (y1 > ay && y0 < ay + 17) c += 8; if (ax > x0 - 1 && ax < x1 + 1) c += 12; if (x0 < ax && x1 > ax - 22) c += 6; if (x0 < ax + 24 && x1 > ax && y0 < 26) c += 12;
      for (const d of done) if (d[0] < x1 && d[1] > x0 && d[2] < y1 && d[3] > y0) c += 40; for (const q of o.points) { const a = X(q.x ?? q[0]), b = Y(q.y ?? q[1]); if (a > x0 - 5 && a < x1 + 5 && b > y0 - 5 && b < y1 + 5) c += 20; }
      if (!best || c < best.c) best = { c, lp, r: [x0, x1, y0, y1] }; });
    done.push(best.r); return { ...p, lp: best.lp };
  });
  let out = planeDoc({ ...o, width: W, view: { xmin: v[0], xmax: v[1], ymin: v[2], ymax: v[3] }, lines, curves, points, step: o.step && Array.isArray(o.step) ? { x: o.step[0], y: o.step[1] } : o.step });
  // a named x-axis along the bottom edge: write the name under the tick numbers, clear of the curve
  if (o.xlabel && v[2] >= 0) { const y = Y(Math.max(v[2], 0)) - 6; out = out.replace(new RegExp(`(<text x="[\\d.]+" y=")${String(y).replace(".", "\\.")}("[^>]*text-anchor="end"[^>]*>)`), (_, p, q) => p + (10 + H + 31) + q).replace(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="[\d.]+" height="[\d.]+"/, (_, w, h) => `viewBox="0 0 ${w} ${+h + 10}" width="${w}" height="${+h + 10}"`).replace(/<rect width="([\d.]+)" height="([\d.]+)" fill="#fff"\/>/, (_, w, h) => `<rect width="${w}" height="${+h + 10}" fill="#fff"/>`); }
  return out;
}
/** parabola curve y = a(x−h)²+k */
export const para = (a, h, k, color = "violet", label) => ({ f: (x) => a * (x - h) ** 2 + k, color, label });
/** geometry scene */
export const G = (items, w = 270) => {
  const it = items.flat(), pts = it.flatMap((i) => [...(i.poly ?? []), ...(i.seg ?? []), ...(i.circle ? [[i.circle[0] - i.circle[2], i.circle[1]], [i.circle[0] + i.circle[2], i.circle[1]]] : [])]), xs = pts.map((p) => p[0]), span = Math.max(...xs) - Math.min(...xs), mid = (Math.max(...xs) + Math.min(...xs)) / 2, res = [0, 0]; for (const i of it) if (i.dim && i.off === undefined) { const [[a, b], [c, d]] = i.dim; if (Math.abs(d - b) > Math.abs(c - a)) { const k = (a + c) / 2 < mid ? 0 : 1; res[k] = Math.max(res[k], String(i.label).length * 7.8 + 12); } }
  const sc = Math.max(w * 0.3, w - 30 - res[0] - res[1]) / (span || 1);
  return figDoc({ w, items: it.map((i) => { if (!i.dim || i.off !== undefined) return i; const [[a, b], [c, d]] = i.dim, L = Math.hypot(c - a, d - b) || 1, nx = Math.abs(d - b) / L, ny = Math.abs(c - a) / L; return { ...i, off: -(nx * String(i.label).length * 3.9 + ny * 8 + 6) / sc }; }) });
};
/** shift scene items by (dx, dy) */
export const at = (dx, dy, items) => { const q = (p) => [p[0] + dx, p[1] + dy]; return items.map((i) => { const o = { ...i }; for (const k of ["poly", "seg", "right", "arc", "dim"]) if (o[k]) o[k] = o[k].map(q); for (const k of ["at", "dot"]) if (o[k]) o[k] = q(o[k]); for (const k of ["circle", "ellipse"]) if (o[k]) o[k] = [o[k][0] + dx, o[k][1] + dy, ...o[k].slice(2)]; return o; }); };
/** triangle from three points: sides [AB, BC, CA] labels, names, angles [[i,label]], right index */
export const tri = (pts, sides = [], names = [], o = {}) => polygon(pts, { sides, names, rightAt: o.right === undefined ? [] : [o.right], angles: o.angles ?? [], fill: o.fill ?? "blue", color: o.color ?? "blue" });
/** right triangle with legs drawn a (base) × b (height), right angle at the lower right; labels base, height, hyp; angle label at lower left */
export const rt = (a, b, la, lb, lc, ang, names = []) => tri([[0, 0], [a, 0], [a, b]], [la, lb, lc], names, { right: 1, angles: ang ? [[0, ang]] : [] });

/** balance scale: sides {x: n, k: number, t: custom text}; note written under the pivot */
export function bal(l, r, note = "", v = "x") {
  const blocks = (o) => { const bl = []; for (let i = 0; i < Math.abs(o.x ?? 0); i++) bl.push([(o.x < 0 ? "−" : "") + v, "#ede9fe", "#6d28d9"]); if (o.t) bl.push([o.t, "#ede9fe", "#6d28d9"]);
    if (o.k) bl.push([(o.k > 0 ? (bl.length ? "+" : "") : "−") + Math.abs(o.k), o.k < 0 ? "#ffe4e6" : "#dcfce7", o.k < 0 ? "#be123c" : "#15803d"]); if (!bl.length) bl.push(["0", "#f1f5f9", "#475569"]); return bl.map((b) => [...b, Math.max(28, tw(b[0]) + 12)]); };
  const A = blocks(l), Bk = blocks(r), len = (b) => b.reduce((s, x) => s + x[3] + 3, -3), half = Math.max(len(A), len(Bk), 110) + 26, W = 2 * half + 30, m = W / 2, y = 52;
  let s = `<line x1="${m - half}" y1="${y}" x2="${m + half}" y2="${y}" stroke="#334155" stroke-width="5" stroke-linecap="round"/><polygon points="${m},${y} ${m - 20},${y + 36} ${m + 20},${y + 36}" fill="#475569"/><line x1="${m - 50}" y1="${y + 36}" x2="${m + 50}" y2="${y + 36}" stroke="#334155" stroke-width="4"/>` + T(m, y - 12, "=", { s: 22 });
  const put = (b, cx) => { let x = cx - len(b) / 2; for (const [t, f, c, w] of b) { s += `<rect x="${x}" y="${y - 35}" width="${w}" height="32" rx="4" fill="${f}" stroke="${c}" stroke-width="1.8"/>` + T(x + w / 2, y - 14, t, { c }); x += w + 3; } };
  put(A, m - half / 2 - 8); put(Bk, m + half / 2 + 8);
  if (note) s += T(m, y + 58, note, { s: 14, c: "#b45309" });
  return doc(W, note ? 122 : 100, s);
}
/** number line a..b with jumps [[from,to,label]] and marked points [[x,label]] */
export function nl(a, b, jumps = [], marks = [], step = 1) {
  const W = 430, big = [...jumps].sort((p, q) => Math.abs(p[1] - p[0]) - Math.abs(q[1] - q[0])), y = jumps.length ? 26 + 34 * 0.86 + (jumps.length - 1) * 24 + 6 : 24, X = (v) => 26 + ((v - a) / (b - a)) * (W - 52); let s = `<defs><marker id="nah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#6d28d9"/></marker></defs><line x1="12" y1="${y}" x2="${W - 12}" y2="${y}" stroke="#0f172a" stroke-width="2"/>`;
  for (let v = a; v <= b + 1e-9; v += step) s += `<line x1="${X(v)}" y1="${y - 6}" x2="${X(v)}" y2="${y + 6}" stroke="#0f172a" stroke-width="1.5"/>` + T(X(v), y + 22, String(r2(v)).replace("-", "−"), { s: 12, w: 400 });
  jumps.forEach(([p, q, t], i) => { const h = 34 + big.indexOf(jumps[i]) * 28, m = (X(p) + X(q)) / 2; s += `<path d="M${X(p)},${y - 8} Q${m},${y - 8 - h * 1.5} ${X(q)},${y - 10}" fill="none" stroke="#6d28d9" stroke-width="2.2" marker-end="url(#nah)"/>` + T(m, jumps.some((o) => o !== jumps[i] && Math.abs(o[1] - o[0]) > Math.abs(q - p) && Math.min(X(o[0]), X(o[1])) < m && Math.max(X(o[0]), X(o[1])) > m) && Math.abs(X(q) - X(p)) > 90 ? y - 8 - h * 0.75 + 17 : y - 12 - h * 0.86, t, { s: 13, c: "#6d28d9" }); });
  marks.forEach(([v, t]) => { s += `<circle cx="${X(v)}" cy="${y}" r="5.5" fill="#be123c"/>` + (t ? T(X(v), y + 40, t, { s: 13, c: "#be123c" }) : ""); });
  return doc(W, y + (marks.some((m) => m[1]) ? 48 : 32), s);
}
/** tape (bar) diagram: rows [label, [[units, text], …], total?] */
export function tape(rows, w = 420) {
  const PAL = [["#dbeafe", "#1e40af"], ["#dcfce7", "#15803d"], ["#fef3c7", "#b45309"], ["#ede9fe", "#6d28d9"], ["#ffe4e6", "#be123c"]];
  const L = Math.max(...rows.map((r) => tw(r[0], 13))) + 16, max = Math.max(...rows.map((r) => r[1].reduce((a, p) => a + p[0], 0))), k = (w - L - 14) / max; let s = "", y = 14;
  const seen = {}; const colOf = (t, c, i) => (c !== undefined ? (seen[t] = c) : seen[t] ?? (seen[t] = Object.keys(seen).length % PAL.length)); // same letter, same colour
  for (const [lab, parts, tot] of rows) {
    if (tot) y += 24;
    let x = L; const x0 = L; s += T(L - 8, y + 23, lab, { s: 13, a: "end" });
    parts.forEach(([u, t, c], i) => { const [f, cc] = PAL[colOf(t, c, i)]; s += `<rect x="${x.toFixed(1)}" y="${y}" width="${(u * k).toFixed(1)}" height="36" fill="${f}" stroke="${cc}" stroke-width="1.8"/>` + T((x + (u * k) / 2).toFixed(1), y + 23, t, { s: 14, c: cc }); x += u * k; });
    if (tot) s += `<path d="M${x0},${y - 4} v-6 h${(x - x0).toFixed(1)} v6" fill="none" stroke="#475569" stroke-width="1.6"/>` + T((x0 + x) / 2, y - 14, tot, { s: 13, c: "#475569" });
    y += 50;
  }
  return doc(w, y, s);
}
/** operation chain: boxes joined by arrows; ops above (forward), back below (undo, right to left) */
export function chain(nodes, ops, back = []) {
  const ws = nodes.map((n) => Math.max(46, tw(n, 16) + 18)), gaps = ops.map((o, i) => Math.max(50, tw(o, 13) + 16, tw(back[i] ?? "", 13) + 16)); let x = 12, s = `<defs><marker id="ca" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1e40af"/></marker><marker id="cb" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#be123c"/></marker></defs>`;
  const y = 34, h = 40, b = back.length > 0;
  nodes.forEach((n, i) => {
    s += `<rect x="${x}" y="${y}" width="${ws[i]}" height="${h}" rx="7" fill="${i % 2 ? "#dcfce7" : "#dbeafe"}" stroke="${i % 2 ? "#15803d" : "#1e40af"}" stroke-width="1.8"/>` + T(x + ws[i] / 2, y + 26, n, { s: 16 }); x += ws[i];
    if (i < ops.length) { const g = gaps[i], y1 = b ? y + 11 : y + 20; s += `<line x1="${x + 5}" y1="${y1}" x2="${x + g - 5}" y2="${y1}" stroke="#1e40af" stroke-width="2" marker-end="url(#ca)"/>` + T(x + g / 2, b ? y - 6 : y - 6, ops[i], { s: 13, c: "#1e40af" }); if (b) s += `<line x1="${x + g - 5}" y1="${y + 29}" x2="${x + 5}" y2="${y + 29}" stroke="#be123c" stroke-width="2" marker-end="url(#cb)"/>` + T(x + g / 2, y + h + 16, back[i], { s: 13, c: "#be123c" }); x += g; }
  });
  return doc(x + 12, b ? 104 : 88, s);
}
/** table: rows of cells, first row is the header; d = differences written beside the last column between data rows */
export function tab(rows, d = [], hl = []) {
  const n = rows[0].length, cw = rows[0].map((_, j) => Math.max(58, ...rows.map((r) => tw(r[j], 14) + 20))), W = cw.reduce((a, b) => a + b, 0) + 24 + (d.length ? Math.max(...d.map((t) => tw(t, 13))) + 34 : 0); let s = "";
  rows.forEach((r, i) => { let x = 12; r.forEach((c, j) => { const on = hl.some(([a, b]) => a === i && b === j); s += `<rect x="${x}" y="${10 + i * 32}" width="${cw[j]}" height="32" fill="${i ? (on ? "#fef3c7" : "#fff") : "#1e3a8a"}" stroke="#94a3b8"/>` + T(x + cw[j] / 2, 31 + i * 32, c, { s: 14, w: i ? (on ? 700 : 400) : 700, c: i ? "#0f172a" : "#fff" }); x += cw[j]; }); });
  const xr = 12 + cw.reduce((a, b) => a + b, 0);
  d.forEach((t, i) => { const y = 10 + (i + 1) * 32 + 16; s += `<path d="M${xr + 3},${y} q16,16 0,32" fill="none" stroke="#6d28d9" stroke-width="1.8"/>` + T(xr + 18, y + 21, t, { s: 13, c: "#6d28d9", a: "start" }); });
  return doc(W, rows.length * 32 + 20, s);
}
/** side-by-side figures (SVG strings), each fitted first */
export function duo(a, b, gap = 16) {
  const p = [a, b].map((s, i) => { s = fitSvg(s); const [x, y, w, h] = s.match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/).slice(1).map(Number); return { x, y, w, h, in: s.slice(s.indexOf(">") + 1, s.lastIndexOf("</svg>")).replace(/id="(\w+)"/g, `id="$1d${i}"`).replace(/url\(#(\w+)\)/g, `url(#$1d${i})`) }; });
  const H = Math.max(p[0].h, p[1].h), g = (q, X) => `<g transform="translate(${X - q.x},${(H - q.h) / 2 - q.y})">${q.in}</g>`;
  return doc(p[0].w + gap + p[1].w, H, g(p[0], 0) + g(p[1], p[0].w + gap));
}
/** line y = mx + b with labelled points, unit grid around them; label drawn beside the line */
export function line(m, b, pts = [], o = {}) {
  const xs = [0, ...pts.map((p) => p[0])], ys = [0, b, ...pts.map((p) => p[1])], v = o.v ?? [Math.min(...xs) - 1.5, Math.max(...xs, 3) + 1.5, Math.min(...ys) - 1.5, Math.max(...ys, 3) + 1.5].map((x, i) => (i % 2 ? Math.ceil(x) : Math.floor(x)));
  return P(v, { step: [Math.max(1, Math.round((v[1] - v[0]) / 10)), Math.max(1, Math.round((v[3] - v[2]) / 10))], ...o, lines: [[m, b, "blue", o.label], ...(o.lines ?? [])], points: pts });
}
/** two lines meeting at pts */
export const two = (l1, l2, pts, v, o = {}) => P(v, { step: [Math.max(1, Math.round((v[1] - v[0]) / 10)), Math.max(1, Math.round((v[3] - v[2]) / 10))], ...o, lines: [[l1[0], l1[1], "blue", l1[2]], [l2[0], l2[1], "green", l2[2]]], points: pts });
/** solids: thin wrappers with short names; every function returns a finished SVG */
const V3 = (x, y, z) => [x + z * 0.45, y + z * 0.32];
export const box = (l, w, h, o = {}, W = 250) => G(prism(l, w, h, o), W);
export const cyl = (r, h, o = {}, W = 210) => G(cylinder(r, h, o), W);
export const con = (r, h, o = {}, W = 220) => G(cone(r, h, o), W);
export const pyr = (b, h, o = {}, W = 230) => G(pyramid(b, h, o), W);
export const sph = (r, o = {}, W = 200) => G(sphere(r, o), W);
export const tpr = (b, t, L, o = {}, W = 260) => G(triPrism(b, t, L, o).map((i) => (o.ax && i.anchor === "end" ? { ...i, at: [o.ax + 0.03 * Math.max(b, t, L), t * 0.36], anchor: "start", size: 12.5 } : i)), W);
/** dome (half sphere) sitting on height y; up = false turns it over */
export const dome = (r, y = 0, { up = true, fill = "green", color = "green" } = {}) => { const p = []; for (let i = 0; i <= 40; i++) { const a = (Math.PI * i) / 40; p.push([r * Math.cos(a), y + (up ? 1 : -1) * r * Math.sin(a)]); } return [{ poly: p, fill, color: "none", width: 0 }, { poly: p, open: true, color }, { ellipse: [0, y, r, r * 0.32], half: "bottom", color, width: 1.6 }, { ellipse: [0, y, r, r * 0.32], half: "top", color, dash: true, width: 1.3 }]; };
const lab = (t, x, y, o = {}) => ({ text: t, at: [x, y], bold: true, ...o });
export const hemi = (r, o = {}, W = 210) => G([...dome(r, 0, o), { seg: [[0, 0], [r, 0]], color: "red", width: 1.8 }, { dot: [0, 0], color: "red", r: 3 }, lab(o.lr ?? `r = ${r}`, r / 2, r * 0.16, { color: "red", size: 12.5 })], W);
/** cylinder (r, h) with a dome or a cone of height t on top */
export const silo = (r, h, t, o = {}, W = 210) => { const s = Math.max(2 * r, h + (t || r)); return G([...cylinder(r, h, { lr: "", lh: o.lh ?? `${h}` }).filter((i) => !i.dot && i.color !== "red"), ...(t ? [{ poly: [[-r, h], [0, h + t], [r, h]], fill: "amber", color: "none", width: 0 }, { seg: [[-r, h], [0, h + t]], color: "amber" }, { seg: [[r, h], [0, h + t]], color: "amber" }, { ellipse: [0, h, r, r * 0.32], half: "bottom", color: "violet" }, { seg: [[0, h], [0, h + t]], color: "gray", dash: true, width: 1.4 }, lab(o.lt ?? `${t}`, 0.03 * s, h + t * 0.42, { color: "gray", anchor: "start", size: 12.5 })] : dome(r, h)), { seg: [[0, 0], [r, 0]], color: "red", width: 1.8 }, { dot: [0, 0], color: "red", r: 3 }, lab(o.lr ?? `r = ${r}`, 0, -r * 0.32 - 0.07 * s, { color: "red", size: 12.5 })], W); };
/** cone standing on its tip (r, h) with a half-sphere scoop */
export const scoop = (r, h, o = {}, W = 190) => { const s = h + r; return G([{ poly: [[-r, h], [0, 0], [r, h]], fill: "amber", color: "amber" }, ...dome(r, h, { fill: "red", color: "red" }), { seg: [[0, 0], [0, h]], color: "gray", dash: true, width: 1.4 }, lab(o.lh ?? `${h}`, 0.03 * s, h * 0.6, { color: "gray", anchor: "start", size: 12.5 }), { seg: [[0, h], [r, h]], color: "blue", width: 1.8 }, lab(o.lr ?? `r = ${r}`, r + 0.04 * s, h, { color: "blue", anchor: "start", size: 12.5 })], W); };
/** house: box l × w × h with a roof (triangle base l, height t) */
export const house = (l, w, h, t, o = {}, W = 260) => { const s = Math.max(l, w, h + t); return G([...prism(l, w, h, { ll: o.ll, lw: o.lw, lh: o.lh }), { poly: [V3(0, h, 0), V3(0, h, w), V3(l / 2, h + t, w), V3(l / 2, h + t, 0)], fill: "#fef9c3", color: "amber" }, { poly: [V3(0, h, 0), V3(l, h, 0), V3(l / 2, h + t, 0)], fill: "amber", color: "amber" }, { poly: [V3(l, h, 0), V3(l, h, w), V3(l / 2, h + t, w), V3(l / 2, h + t, 0)], fill: "#fde68a", color: "amber" }, { seg: [V3(l / 2, h, 0), V3(l / 2, h + t, 0)], color: "gray", dash: true, width: 1.4 }, lab(o.lt ?? `${t}`, l / 2 + 0.03 * s, h + t * 0.4, { color: "gray", anchor: "start", size: 12.5 })], W); };
/** box b × b × h with a pyramid of height t on it */
export const boxPyr = (b, h, t, o = {}, W = 230) => { const s = Math.max(b, h + t), T0 = V3(b / 2, h + t, b / 2), O = V3(b / 2, h, b / 2); return G([...prism(b, b, h, { ll: o.ll, lw: o.lw, lh: o.lh }), { poly: [V3(0, h, 0), V3(b, h, 0), T0], fill: "amber", color: "amber" }, { poly: [V3(b, h, 0), V3(b, h, b), T0], fill: "#fde68a", color: "amber" }, { seg: [O, T0], color: "gray", dash: true, width: 1.4 }, lab(o.lt ?? `${t}`, O[0] + 0.03 * s, (O[1] + T0[1]) / 2, { color: "gray", anchor: "start", size: 12.5 })], W); };
/** pipe or washer: outer radius a, hole radius b, height h (upright) */
export const pipe = (a, b, h, o = {}, W = 230) => { const s = Math.max(2 * a, h); return G([...cylinder(a, h, { lr: "", lh: o.lh ?? `${h}` }).filter((i) => !i.dot && i.color !== "red"), { ellipse: [0, h, b, b * 0.32], fill: "#fff", color: "violet" }, { seg: [[0, h], [b, h]], color: "red", width: 1.8 }, { dot: [0, h], color: "red", r: 3 }, { seg: [[0, h], [-a * 0.94, h + a * 0.11]], color: "blue", width: 1.8 }, lab(o.lr ?? `r = ${b}`, b * 0.95, h + a * 0.32 + 0.07 * s, { color: "red", size: 12.5 }), lab(o.lR ?? `R = ${a}`, -a * 0.7, h + a * 0.32 + 0.07 * s, { color: "blue", size: 12.5 })], W); };
/** box with a round (or square) hole through its height */
export const holeBox = (l, w, h, r, o = {}, W = 260) => { const c = V3(l / 2, h, w / 2); return G([...prism(l, w, h, { ll: o.ll, lw: o.lw, lh: o.lh }), o.sq ? { poly: [V3(l / 2 - r, h, w / 2 - r), V3(l / 2 + r, h, w / 2 - r), V3(l / 2 + r, h, w / 2 + r), V3(l / 2 - r, h, w / 2 + r)], fill: "#475569", color: "ink" } : { ellipse: [c[0], c[1], r, r * 0.34], fill: "#475569", color: "ink" }, lab(o.lr ?? `r = ${r}`, c[0], c[1] + 0.32 * w * 0.5 + 0.12 * Math.max(l, h), { color: "red", size: 12.5 })], W); };
/** two matching scales: dbl("in", [0,1,2], "cm", ["0","2.54","5.08"], highlighted index) */
export function dbl(la, a, lb, b, hl = -1, W = 420) { const L = Math.max(tw(la, 13), tw(lb, 13)) + 18, X = (i) => L + 14 + (i * (W - L - 44)) / (a.length - 1); let s = ""; [[la, a, 34, "#1e40af", -14], [lb, b, 84, "#15803d", 26]].forEach(([t, v, y, c, d]) => { s += `<line x1="${L}" y1="${y}" x2="${W - 14}" y2="${y}" stroke="${c}" stroke-width="2.4"/>` + T(L - 10, y + 5, t, { s: 13, a: "end", c }); v.forEach((q, i) => { s += `<line x1="${X(i)}" y1="${y - 6}" x2="${X(i)}" y2="${y + 6}" stroke="${c}" stroke-width="2"/>` + (q === "" ? "" : T(X(i), y + d, String(q), { s: 13, w: i === hl ? 700 : 400, c: i === hl ? "#be123c" : c })); }); }); if (hl >= 0) s += `<line x1="${X(hl)}" y1="42" x2="${X(hl)}" y2="76" stroke="#be123c" stroke-width="2" stroke-dasharray="4 3"/>`; return doc(W, 122, s); }

// ---------------------------------------------------------------- MAP4C additions
const PALC = [["#dbeafe", "#1e40af"], ["#dcfce7", "#15803d"], ["#fef3c7", "#b45309"], ["#ede9fe", "#6d28d9"], ["#ffe4e6", "#be123c"], ["#e2e8f0", "#475569"]];
const nice = (m) => { const p = 10 ** Math.floor(Math.log10(m / 5)), s = [1, 2, 2.5, 5, 10].map((k) => k * p).find((k) => k >= m / 5.5); return s; };
/** exponential curve a·bˣ (+ more curves) in window v; o: pts, more, label, k (dashed target line), step, w, xl, yl, dom */
export const E = (a, b, v, o = {}) => P(v, { curves: [{ f: (x) => a * b ** x, color: o.color ?? "violet", label: o.label, ...(o.dom ? { a: o.dom[0], b: o.dom[1] } : {}) }, ...(o.more ?? [])], lines: o.k === undefined ? [] : [{ m: 0, b: o.k, color: "red", dash: true }], points: o.pts ?? [], step: o.step ?? [1, 1], width: o.w ?? 320, height: o.h, xlabel: o.xl, ylabel: o.yl });
/** broken-line graph through points (time stories, trends) */
export const L = (pts, v, o = {}) => P(v, { segs: [{ pts, color: o.color ?? "blue" }, ...(o.more ?? []).map(([p, c]) => ({ pts: p, color: c }))], points: o.pts ?? [], step: o.step ?? [1, 1], width: o.w ?? 330, height: o.h, xlabel: o.xl, ylabel: o.yl });
/** scatter plot; o.line [m, b, label] */
export const sc = (pts, v, o = {}) => P(v, { points: [...pts.map(([x, y]) => [x, y, "", o.color ?? "blue"]), ...(o.pts ?? [])], curves: o.line ? [{ f: (x) => o.line[0] * x + o.line[1], color: "red", label: o.line[2] }] : o.curves ?? [], step: o.step ?? [1, 1], width: o.w ?? 330, height: o.h, xlabel: o.xl, ylabel: o.yl });
/** bar chart, or histogram with o.hist (then labels has one more entry than vals: the class limits) */
export function bars(labels, vals, o = {}) {
  const t0 = o.yl && o.show ? 44 : 26, W = o.w ?? 380, H = o.h ?? 190, y0 = o.from ?? 0, st = o.step ?? nice(Math.max(...vals) - y0), top = o.top ?? y0 + Math.ceil((Math.max(...vals) - y0) / st - 1e-9) * st, L0 = 24 + tw(String(top), 12) + (o.yl ? 16 : 0), n = vals.length, bw = (W - L0 - 12) / n, Y = (v) => t0 + H - ((v - y0) / (top - y0)) * H; let s = "";
  for (let v = y0; v <= top + 1e-9; v += st) s += `<line x1="${L0}" y1="${Y(v)}" x2="${W - 12}" y2="${Y(v)}" stroke="#e2e8f0"/>` + T(L0 - 6, Y(v) + 4, r2(v), { s: 12, w: 400, a: "end" });
  vals.forEach((v, i) => { const g = o.hist ? 0 : bw * 0.16, c = o.hist ? PALC[0] : PALC[(o.same ? 0 : i) % 6]; s += `<rect x="${L0 + i * bw + g}" y="${Y(v)}" width="${bw - 2 * g}" height="${Math.max(0, Y(y0) - Y(v))}" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.8"/>`; if (o.show) s += T(L0 + (i + 0.5) * bw, Y(v) - 6, o.show === true ? v : o.show[i], { s: 12, c: c[1] }); if (!o.hist) s += T(L0 + (i + 0.5) * bw, t0 + H + 17, labels[i], { s: 12 }); });
  if (o.hist) labels.forEach((t, i) => { s += T(L0 + i * bw, t0 + H + 17, t, { s: 12, w: 400 }); });
  s += `<line x1="${L0}" y1="${Y(y0)}" x2="${W - 12}" y2="${Y(y0)}" stroke="#0f172a" stroke-width="1.6"/><line x1="${L0}" y1="${t0 - 4}" x2="${L0}" y2="${Y(y0)}" stroke="#0f172a" stroke-width="1.6"/>`;
  if (o.yl) s += T(L0 - 4, 14, o.yl, { s: 12, a: "start" }); if (o.xl) s += T((L0 + W - 12) / 2, t0 + H + 36, o.xl, { s: 12 });
  return doc(W, t0 + H + (o.xl ? 44 : 26), s);
}
/** box plots on one scale: rows [name, min, q1, median, q3, max] */
export function boxp(rows, a, b, step, o = {}) {
  const Lb = Math.max(0, ...rows.map((r) => tw(r[0], 13))) + 14, W = o.w ?? 420, X = (v) => Lb + 10 + ((v - a) / (b - a)) * (W - Lb - 30), rh = 52, y1 = 14 + rows.length * rh; let s = "";
  rows.forEach(([n, mn, q1, md, q3, mx], i) => { const y = 34 + i * rh, c = PALC[i % 6]; s += T(Lb - 4, y + 5, n, { s: 13, a: "end" }) + `<line x1="${X(mn)}" y1="${y}" x2="${X(q1)}" y2="${y}" stroke="${c[1]}" stroke-width="2"/><line x1="${X(q3)}" y1="${y}" x2="${X(mx)}" y2="${y}" stroke="${c[1]}" stroke-width="2"/><rect x="${X(q1)}" y="${y - 14}" width="${X(q3) - X(q1)}" height="28" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/><line x1="${X(md)}" y1="${y - 14}" x2="${X(md)}" y2="${y + 14}" stroke="#be123c" stroke-width="3"/>` + [mn, mx].map((v) => `<line x1="${X(v)}" y1="${y - 8}" x2="${X(v)}" y2="${y + 8}" stroke="${c[1]}" stroke-width="2"/>`).join(""); });
  s += `<line x1="${X(a)}" y1="${y1}" x2="${X(b)}" y2="${y1}" stroke="#0f172a" stroke-width="1.6"/>`; for (let v = a; v <= b + 1e-9; v += step) s += `<line x1="${X(v)}" y1="${y1 - 4}" x2="${X(v)}" y2="${y1 + 4}" stroke="#0f172a"/>` + T(X(v), y1 + 18, r2(v), { s: 12, w: 400 });
  return doc(W, y1 + (o.xl ? 44 : 26), s + (o.xl ? T((X(a) + X(b)) / 2, y1 + 37, o.xl, { s: 12 }) : ""));
}
/** pie chart with a legend: parts [name, value, text] */
export function pie(parts, o = {}) {
  const R0 = o.r ?? 78, cx = R0 + 12, cy = R0 + 12, tot = parts.reduce((a, p) => a + p[1], 0); let a = -Math.PI / 2, s = ""; const lx = 2 * R0 + 40, y0 = cy - (parts.length * 24) / 2 + 12;
  parts.forEach(([n, v, t], i) => { const b = a + (v / tot) * 2 * Math.PI, c = PALC[i % 6], p = (q) => `${(cx + R0 * Math.cos(q)).toFixed(1)},${(cy + R0 * Math.sin(q)).toFixed(1)}`; s += `<path d="M${cx},${cy} L${p(a)} A${R0},${R0} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)} Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.8"/>`; const m = (a + b) / 2; if (t !== undefined) s += T((cx + R0 * 0.64 * Math.cos(m)).toFixed(1), (cy + R0 * 0.64 * Math.sin(m) + 5).toFixed(1), t, { s: 12, c: c[1] }); s += `<rect x="${lx}" y="${y0 + i * 24 - 11}" width="14" height="14" fill="${c[0]}" stroke="${c[1]}"/>` + T(lx + 20, y0 + i * 24 + 1, n, { s: 13, a: "start", w: 400 }); a = b; });
  return doc(lx + 34 + Math.max(...parts.map((p) => tw(p[0], 13))), 2 * R0 + 24, s);
}
/** payment timeline: labels under the ticks, amounts above; o.to "end" (future value) or "start" (present value) draws arrows to that end */
export function time(ticks, amts, o = {}) {
  const W = o.w ?? 440, n = ticks.length - 1, X = (i) => 34 + (i * (W - 68)) / n, y = 84; let s = `<defs><marker id="tla" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#6d28d9"/></marker></defs><line x1="${X(0)}" y1="${y}" x2="${X(n)}" y2="${y}" stroke="#0f172a" stroke-width="2.2"/>`;
  ticks.forEach((t, i) => { s += `<line x1="${X(i)}" y1="${y - 6}" x2="${X(i)}" y2="${y + 6}" stroke="#0f172a" stroke-width="2"/>` + T(X(i), y + 22, t, { s: 12, w: 400 }) + (amts[i] ? T(X(i), y - 14, amts[i], { s: 13, c: "#15803d" }) : ""); });
  const e = o.to === "start" ? 0 : n; if (o.to) amts.forEach((q, i) => { if (q && i !== e) { const d = 14 + 5 * Math.abs(i - e); s += `<path d="M${X(i)},${y - 30} Q${(X(i) + X(e)) / 2},${y - 32 - d} ${X(e) + (e ? -4 : 4)},${y - 31}" fill="none" stroke="#6d28d9" stroke-width="1.6" marker-end="url(#tla)"/>`; } });
  return doc(W, o.note ? 134 : 116, s + (o.note ? T(W / 2, y + 42, o.note, { s: 13, c: "#6d28d9" }) : ""));
}
/** two-stage probability tree: first [[name, p, [[name, p, result], …]], …] */
export function tree(first, o = {}) {
  const leaves = first.flatMap((f) => f[2]), rh = 40, H = leaves.length * rh + 14, W = o.w ?? 400, x0 = 16, x1 = 130, x2 = 262; let s = "", k = 0; const ym = H / 2;
  const br = (xa, ya, xb, yb, p) => `<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" stroke="#475569" stroke-width="1.8"/>` + `<rect x="${(xa + xb) / 2 - tw(p, 12) / 2 - 2}" y="${(ya + yb) / 2 - 9}" width="${tw(p, 12) + 4}" height="17" fill="#fff"/>` + T((xa + xb) / 2, (ya + yb) / 2 + 4, p, { s: 12, c: "#6d28d9" });
  for (const [n, p, kids] of first) { const ys = kids.map((_, i) => 7 + (k + i + 0.5) * rh), yy = (ys[0] + ys.at(-1)) / 2; s += br(x0, ym, x1 - tw(n, 13) / 2 - 6, yy, p) + T(x1, yy + 5, n, { s: 13, c: "#1e40af" }); kids.forEach(([m, q, r], i) => { s += br(x1 + tw(n, 13) / 2 + 6, yy, x2 - tw(m, 13) / 2 - 6, ys[i], q) + T(x2, ys[i] + 5, m, { s: 13, c: "#15803d" }) + (r ? T(x2 + tw(m, 13) / 2 + 14, ys[i] + 5, r, { s: 12, a: "start", w: 400 }) : ""); }); k += kids.length; }
  return doc(W, H, s);
}
