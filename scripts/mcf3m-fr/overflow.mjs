// MCF3M-FR: figure labels that stick out of the drawing in French but not in English (estimated text widths).
//   node scripts/mcf3m-fr/overflow.mjs
import fs from "fs"; import path from "path"; import { pathToFileURL } from "url";
const R = path.resolve("scripts"), imp = (r, f) => import(pathToFileURL(path.join(R, r, f)).href);
const wid = (t) => [...t].reduce((s, c) => s + (/[ilj.,;:'!|()]/.test(c) ? 0.3 : /[mwMW—]/.test(c) ? 0.85 : /[A-Z]/.test(c) ? 0.68 : 0.54), 0);
const strs = (o, a = []) => { if (typeof o === "string") a.push(o); else if (o && typeof o === "object") Object.values(o).forEach((v) => strs(v, a)); return a; };
const out = (svg) => { const vb = svg.match(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/)?.slice(1).map(Number); if (!vb) return []; const r = [];
  for (const m of svg.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) { const g = (k, d) => m[1].match(new RegExp(`\\b${k}="([^"]*)"`))?.[1] ?? d; if (/transform/.test(m[1])) { r.push(0); continue; }
    const x = +g("x", 0), fs = parseFloat(g("font-size", svg.match(/font-size="([\d.]+)"/)?.[1] ?? 12)), t = m[2].replace(/<[^>]+>/g, "").replace(/&\w+;/g, "x"), w = wid(t) * fs, an = g("text-anchor", "start");
    const a = an === "middle" ? x - w / 2 : an === "end" ? x - w : x; r.push({ t, over: Math.max(vb[0] - a, a + w - vb[0] - vb[2]) }); } return r; };
let n = 0, tot = 0; const seen = new Set();
const cmp = (e, f, tag) => { const A = strs(e), B = strs(f); A.forEach((s, i) => { const x = s.match(/<svg[\s\S]*?<\/svg>/g) ?? [], y = (B[i] ?? "").match?.(/<svg[\s\S]*?<\/svg>/g) ?? []; x.forEach((v, k) => { if (!y[k]) return; tot++; const p = out(v), q = out(y[k]); q.forEach((l, j) => { if (l && l.over > 2 && l.over > (p[j]?.over ?? 0) + 3) { const key = tag + l.t; if (seen.has(key)) return; seen.add(key); n++; console.log(tag, `"${l.t}"`, "+" + l.over.toFixed(0), "| EN", p[j]?.t); } }); }); }); };
const dir = (r) => path.join(R, r, "ws", "tmp");
for (const c of "12345678") for (const [d, re, k] of [["", /^l\d_\d+\.mjs$/], ["", /^(asg|written)\.mjs$/], ["bank", /^(em|h)\d_\d+\.mjs$/]]) for (const f of fs.readdirSync(path.join(R, "mcf3m", `ch${c}`, d)).filter((x) => re.test(x))) {
  const p = `ch${c}/${d ? d + "/" : ""}${f}`, [e, r] = await Promise.all([imp("mcf3m", p), imp("mcf3m-fr", p)]);
  cmp(e.blocks ? e.blocks() : { ...e }, r.blocks ? r.blocks() : { ...r }, p); }
const { PENDING } = await imp("mcf3m", "ws/figT.mjs"), names = (o) => JSON.stringify(o).match(/f[0-9a-f]{12}\.png/g) ?? [];
const svgOf = (n) => { const v = PENDING.get ? PENDING.get(n) ?? PENDING.get(n.slice(0, -4)) : PENDING[n]; return typeof v === "string" ? v : v?.svg ?? ""; };
for (const c of "12345678") for (const f of fs.readdirSync(path.join(R, "mcf3m", `ch${c}/ws`)).filter((x) => /^w\d_\d+\.mjs$/.test(x))) { const p = `ch${c}/ws/${f}`, [e, r] = await Promise.all([imp("mcf3m", p), imp("mcf3m-fr", p)]); cmp(names(e.WS).map(svgOf), names(r.WS).map(svgOf), p); }
console.log(tot, "figures,", n, "label(s) sticking out");
