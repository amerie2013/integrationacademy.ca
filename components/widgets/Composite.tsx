"use client";

// MFM2P unit 4 explorer: composite solids. A solid is built from two simple parts; pull them apart, change the
// sizes, and see each part's share of the volume or of the outside surface.

import { useState, type ReactNode } from "react";
import { useT } from "@/lib/lang";
import { C, MathText, Readout, Row, Segmented, Slider, WidgetCard } from "./kit";
import { r2 } from "./Systems";

type Kind = "silo" | "tower" | "cone" | "house" | "pipe";
type P = [number, number];
type Part = { name: string; tex: string; v: number; color: string; minus?: boolean };
const W = 460, H = 330;
/** oblique projection used by the box-shaped solids */
const ob = (x: number, y: number, z: number): P => [x + z * 0.45, y + z * 0.32];

function Drawing({ kind, r, h, t, w, gap, label }: { kind: Kind; r: number; h: number; t: number; w: number; gap: number; label: string }) {
  const round = kind !== "house", k = 0.3;
  const top = kind === "silo" ? r : kind === "tower" ? t : kind === "cone" ? r : kind === "house" ? t : 0;
  const x0 = round ? -r : 0, x1 = round ? r : r + w * 0.45;
  const y0 = kind === "cone" ? 0 : round ? -r * k : 0, y1 = h + gap + top + (kind === "house" ? w * 0.32 : kind === "pipe" ? r * k : 0);
  const s = Math.min((W - 170) / (x1 - x0), (H - 60) / (y1 - y0));
  const X = (x: number) => W / 2 + (x - (x0 + x1) / 2) * s, Y = (y: number) => H - 32 - (y - y0) * s;
  const pt = (ps: P[]) => ps.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(" ");
  const txt = (x: number, y: number, c: string, b: string, anchor: "start" | "middle" | "end" = "middle") => <text x={x} y={y} fontSize={14} fontWeight={700} fill={b} textAnchor={anchor} stroke="#fff" strokeWidth={3} paintOrder="stroke">{c}</text>;
  const ring = (R: number, y: number, fill: string, stroke: string, dashBack = false): ReactNode => dashBack
    ? <><path d={`M${X(-R)},${Y(y)} A${R * s},${R * k * s} 0 0 0 ${X(R)},${Y(y)}`} fill="none" stroke={stroke} strokeWidth={2} /><path d={`M${X(-R)},${Y(y)} A${R * s},${R * k * s} 0 0 1 ${X(R)},${Y(y)}`} fill="none" stroke={stroke} strokeDasharray="5 4" /></>
    : <ellipse cx={X(0)} cy={Y(y)} rx={R * s} ry={R * k * s} fill={fill} stroke={stroke} strokeWidth={2} />;
  const g = h + gap;
  let body: ReactNode;
  if (kind === "house") {
    const l = r, V = ob;
    body = <>
      <polygon points={pt([V(l, 0, 0), V(l, 0, w), V(l, h, w), V(l, h, 0)])} fill="#bfdbfe" stroke={C.blue} strokeWidth={2} />
      {gap > 0 && <polygon points={pt([V(0, h, 0), V(l, h, 0), V(l, h, w), V(0, h, w)])} fill="#eff6ff" stroke={C.blue} strokeWidth={2} />}
      <polygon points={pt([V(0, 0, 0), V(l, 0, 0), V(l, h, 0), V(0, h, 0)])} fill={C.blueSoft} stroke={C.blue} strokeWidth={2} />
      <polygon points={pt([V(l, g, 0), V(l, g, w), V(l / 2, g + t, w), V(l / 2, g + t, 0)])} fill="#fde68a" stroke={C.amber} strokeWidth={2} />
      <polygon points={pt([V(0, g, 0), V(l, g, 0), V(l / 2, g + t, 0)])} fill={C.amberSoft} stroke={C.amber} strokeWidth={2} />
      <line x1={X(l / 2)} y1={Y(g)} x2={X(l / 2)} y2={Y(g + t)} stroke={C.red} strokeWidth={1.8} strokeDasharray="5 4" />
      {txt(X(l / 2), Y(0) + 20, `l = ${l}`, C.blue)}{txt(X(l + w * 0.225) + 8, Y(w * 0.16) + 14, `w = ${w}`, C.blue, "start")}{txt(X(0) - 8, Y(h / 2), `h = ${h}`, C.blue, "end")}{txt(X(l / 2) + 5, Y(g + t * 0.35), `t = ${t}`, C.red, "start")}
    </>;
  } else if (kind === "cone") {
    body = <>
      <polygon points={pt([[-r, h], [0, 0], [r, h]])} fill={C.amberSoft} stroke={C.amber} strokeWidth={2} />
      {gap > 0 ? ring(r, h, "#fffbeb", C.amber) : null}
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(h)} stroke={C.muted} strokeDasharray="5 4" />
      <path d={`M${X(-r)},${Y(g)} A${r * s},${r * s} 0 0 1 ${X(r)},${Y(g)}`} fill={C.redSoft} stroke={C.red} strokeWidth={2} /><path d={`M${X(-r)},${Y(g)} A${r * s},${r * k * s} 0 0 0 ${X(r)},${Y(g)} Z`} fill={C.redSoft} stroke="none" />{ring(r, g, "", C.red, true)}
      <line x1={X(0)} y1={Y(g)} x2={X(r)} y2={Y(g)} stroke={C.red} strokeWidth={2} />{txt(X(r / 2), Y(g) - 8, `r = ${r}`, C.red)}{txt(X(0) + 6, Y(h * 0.62), `h = ${h}`, C.muted, "start")}
    </>;
  } else {
    const inner = kind === "pipe" ? t : 0;
    body = <>
      <path d={`M${X(-r)},${Y(0)} A${r * s},${r * k * s} 0 0 0 ${X(r)},${Y(0)} L${X(r)},${Y(h)} L${X(-r)},${Y(h)} Z`} fill={C.blueSoft} />
      {ring(r, 0, "", C.blue, true)}<line x1={X(-r)} y1={Y(0)} x2={X(-r)} y2={Y(h)} stroke={C.blue} strokeWidth={2} /><line x1={X(r)} y1={Y(0)} x2={X(r)} y2={Y(h)} stroke={C.blue} strokeWidth={2} />
      {(gap > 0 || kind === "pipe") && ring(r, h, "#eff6ff", C.blue)}
      {kind === "pipe" && <>{ring(inner, h, "#fff", C.red)}{ring(inner, 0, "", C.red, true)}<line x1={X(-inner)} y1={Y(0)} x2={X(-inner)} y2={Y(h)} stroke={C.red} strokeDasharray="5 4" /><line x1={X(inner)} y1={Y(0)} x2={X(inner)} y2={Y(h)} stroke={C.red} strokeDasharray="5 4" />
        <line x1={X(0)} y1={Y(h)} x2={X(inner)} y2={Y(h)} stroke={C.red} strokeWidth={2} />{txt(X(0), Y(h + r * k) - 8, `R = ${r}, r = ${inner}`, C.red)}</>}
      {kind === "silo" && <><path d={`M${X(-r)},${Y(g)} A${r * s},${r * s} 0 0 1 ${X(r)},${Y(g)}`} fill={C.greenSoft} stroke={C.green} strokeWidth={2} /><path d={`M${X(-r)},${Y(g)} A${r * s},${r * k * s} 0 0 0 ${X(r)},${Y(g)} Z`} fill={C.greenSoft} />{ring(r, g, "", C.green, true)}</>}
      {kind === "tower" && <><polygon points={pt([[-r, g], [0, g + t], [r, g]])} fill={C.amberSoft} /><path d={`M${X(-r)},${Y(g)} A${r * s},${r * k * s} 0 0 0 ${X(r)},${Y(g)} Z`} fill={C.amberSoft} /><polyline points={pt([[-r, g], [0, g + t], [r, g]])} fill="none" stroke={C.amber} strokeWidth={2} />{ring(r, g, "", C.amber, true)}<line x1={X(0)} y1={Y(g)} x2={X(0)} y2={Y(g + t)} stroke={C.muted} strokeDasharray="5 4" />{txt(X(0) + 6, Y(g + t * 0.45), `t = ${t}`, C.muted, "start")}</>}
      {kind !== "pipe" && <><line x1={X(0)} y1={Y(g)} x2={X(r)} y2={Y(g)} stroke={C.red} strokeWidth={2} />{txt(X(r) + 8, Y(g) + 5, `r = ${r}`, C.red, "start")}</>}
      {txt(X(-r) - 8, Y(h / 2), `h = ${h}`, C.blue, "end")}
    </>;
  }
  return <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: 500, display: "block", margin: "6px auto" }} role="img" aria-label={label}><rect width={W} height={H} fill="#fff" />{body}</svg>;
}

export function CompositeSolid({ init = "silo" as Kind }: { init?: Kind }) {
  const tr = useT();
  const [kind, setKind] = useState<Kind>(init);
  const [mode, setMode] = useState<"V" | "SA">("V");
  const [r, setR] = useState(4), [h, setH] = useState(8), [t0, setT] = useState(3), [w, setW] = useState(6);
  const [apart, setApart] = useState(false);
  const pi = Math.PI, t = kind === "pipe" ? Math.min(t0, r - 1) : t0;
  const s = kind === "tower" ? Math.hypot(r, t) : kind === "cone" ? Math.hypot(r, h) : Math.hypot(r / 2, t);
  const n = { cyl: tr("cylinder", "cylindre"), half: tr("half sphere", "demi-sphère"), cone: tr("cone", "cône"), box: tr("box", "boîte"), roof: tr("roof (triangular prism)", "toit (prisme triangulaire)"), out: tr("outer cylinder", "cylindre extérieur"), hole: tr("hole", "trou"), side: tr("curved side", "surface latérale"), bottom: tr("bottom circle", "disque du bas"), slant: tr("cone's curved side", "surface latérale du cône") };
  const parts: Part[] = mode === "V" ? {
    silo: [{ name: n.cyl, tex: `\\pi r^2h=\\pi(${r})^2(${h})`, v: pi * r * r * h, color: C.blue }, { name: n.half, tex: `\\tfrac12\\times\\tfrac43\\pi r^3=\\tfrac23\\pi(${r})^3`, v: (2 / 3) * pi * r ** 3, color: C.green }],
    tower: [{ name: n.cyl, tex: `\\pi r^2h=\\pi(${r})^2(${h})`, v: pi * r * r * h, color: C.blue }, { name: n.cone, tex: `\\tfrac13\\pi r^2t=\\tfrac13\\pi(${r})^2(${t})`, v: (pi * r * r * t) / 3, color: C.amber }],
    cone: [{ name: n.cone, tex: `\\tfrac13\\pi r^2h=\\tfrac13\\pi(${r})^2(${h})`, v: (pi * r * r * h) / 3, color: C.amber }, { name: n.half, tex: `\\tfrac23\\pi r^3=\\tfrac23\\pi(${r})^3`, v: (2 / 3) * pi * r ** 3, color: C.red }],
    house: [{ name: n.box, tex: `lwh=${r}\\times${w}\\times${h}`, v: r * w * h, color: C.blue }, { name: n.roof, tex: `\\tfrac12lt\\times w=\\tfrac12(${r})(${t})(${w})`, v: (r * t * w) / 2, color: C.amber }],
    pipe: [{ name: n.out, tex: `\\pi R^2h=\\pi(${r})^2(${h})`, v: pi * r * r * h, color: C.blue }, { name: n.hole, tex: `\\pi r^2h=\\pi(${t})^2(${h})`, v: pi * t * t * h, color: C.red, minus: true }],
  }[kind] : {
    silo: [{ name: n.bottom, tex: `\\pi r^2=\\pi(${r})^2`, v: pi * r * r, color: C.violet }, { name: n.side, tex: `2\\pi rh=2\\pi(${r})(${h})`, v: 2 * pi * r * h, color: C.blue }, { name: n.half, tex: `2\\pi r^2=2\\pi(${r})^2`, v: 2 * pi * r * r, color: C.green }],
    tower: [{ name: n.bottom, tex: `\\pi r^2=\\pi(${r})^2`, v: pi * r * r, color: C.violet }, { name: n.side, tex: `2\\pi rh=2\\pi(${r})(${h})`, v: 2 * pi * r * h, color: C.blue }, { name: n.slant, tex: `\\pi rs=\\pi(${r})(${r2(s)})`, v: pi * r * s, color: C.amber }],
    cone: [{ name: n.slant, tex: `\\pi rs=\\pi(${r})(${r2(s)})`, v: pi * r * s, color: C.amber }, { name: n.half, tex: `2\\pi r^2=2\\pi(${r})^2`, v: 2 * pi * r * r, color: C.red }],
    house: [{ name: tr("floor", "plancher"), tex: `lw=${r}\\times${w}`, v: r * w, color: C.violet }, { name: tr("four walls", "quatre murs"), tex: `2lh+2wh=2(${r})(${h})+2(${w})(${h})`, v: 2 * h * (r + w), color: C.blue }, { name: tr("two triangles", "deux triangles"), tex: `2\\times\\tfrac12lt=${r}\\times${t}`, v: r * t, color: C.amber }, { name: tr("two roof rectangles", "deux rectangles du toit"), tex: `2ws=2(${w})(${r2(s)})`, v: 2 * w * s, color: C.red }],
    pipe: [{ name: tr("outside", "extérieur"), tex: `2\\pi Rh=2\\pi(${r})(${h})`, v: 2 * pi * r * h, color: C.blue }, { name: tr("inside", "intérieur"), tex: `2\\pi rh=2\\pi(${t})(${h})`, v: 2 * pi * t * h, color: C.red }, { name: tr("two rings", "deux couronnes"), tex: `2\\pi(R^2-r^2)=2\\pi(${r}^2-${t}^2)`, v: 2 * pi * (r * r - t * t), color: C.violet }],
  }[kind];
  const total = parts.reduce((a, p) => a + (p.minus ? -p.v : p.v), 0), big = Math.max(...parts.map((p) => p.v));
  const kinds: [Kind, string][] = [["silo", tr("silo", "silo")], ["tower", tr("tower", "tour")], ["cone", tr("ice-cream cone", "cornet")], ["house", tr("house", "maison")], ["pipe", tr("pipe", "tuyau")]];
  const unit = mode === "V" ? tr("cubic units", "unités cubes") : tr("square units", "unités carrées");
  return (
    <WidgetCard title={tr("Composite solids", "Solides composés")} subtitle={tr("cut the solid into simple parts, work on each part, then add or subtract", "décompose le solide en parties simples, travaille sur chacune, puis additionne ou soustrais")}>
      <Segmented options={kinds.map(([value, label]) => ({ value, label }))} value={kind} onChange={setKind} />
      <Row gap={10} style={{ marginTop: 8 }}>
        <Slider label={kind === "house" ? tr("length l", "longueur l") : kind === "pipe" ? tr("outer radius R", "rayon extérieur R") : tr("radius r", "rayon r")} value={r} min={2} max={8} onChange={setR} color={C.red} />
        {kind === "house" && <Slider label={tr("width w", "largeur w")} value={w} min={2} max={10} onChange={setW} color={C.blue} />}
        <Slider label={tr("height h", "hauteur h")} value={h} min={2} max={12} onChange={setH} color={C.blue} />
        {(kind === "tower" || kind === "house") && <Slider label={tr("top height t", "hauteur du haut t")} value={t0} min={1} max={8} onChange={setT} color={C.amber} />}
        {kind === "pipe" && <Slider label={tr("inner radius r", "rayon intérieur r")} value={t} min={1} max={r - 1} onChange={setT} color={C.violet} />}
      </Row>
      <Row gap={14} style={{ marginTop: 10 }}>
        <Segmented options={[{ value: "V", label: tr("volume", "volume") }, { value: "SA", label: tr("surface area", "aire totale") }]} value={mode} onChange={setMode} />
        {kind !== "pipe" && <label style={{ fontSize: 14, color: C.muted, fontWeight: 650 }}><input type="checkbox" checked={apart} onChange={(e) => setApart(e.target.checked)} /> {tr("pull the parts apart", "séparer les parties")}</label>}
      </Row>
      <Drawing kind={kind} r={r} h={h} t={t} w={w} gap={apart && kind !== "pipe" ? Math.max(1.2, (h + r) * 0.16) : 0} label={tr("Drawing of the composite solid", "Dessin du solide composé")} />
      <div style={{ display: "grid", gap: 6, margin: "4px 0 10px" }}>
        {parts.map((p) => (
          <div key={p.name} style={{ fontSize: 15 }}>
            <span style={{ fontWeight: 700, color: p.color }}>{p.minus ? "− " : ""}{p.name}</span>: <MathText html={`\\(${p.tex}${Number.isInteger(p.v) ? "=" : "\\approx"}${r2(p.v, 2)}\\)`} />
            <div style={{ height: 9, borderRadius: 5, background: p.color, opacity: p.minus ? 0.4 : 0.85, width: `${Math.max(1.5, (p.v / big) * 100)}%` }} />
          </div>
        ))}
      </div>
      <Readout tone="green">
        <MathText block html={`<strong>${tr("Total", "Total")}</strong>: \\(${parts.map((p, i) => `${i ? (p.minus ? "-" : "+") : ""}${r2(p.v, 2)}`).join("")}${Number.isInteger(total) ? "=" : "\\approx"}${r2(total, 1)}\\) ${unit}.`} />
        {mode === "SA"
          ? tr(kind === "pipe" ? "The hole adds an inside surface and removes a circle from each end." : "The face where the two parts meet is inside the solid, so it is not counted.", kind === "pipe" ? "Le trou ajoute une surface intérieure et enlève un disque à chaque bout." : "La face où les deux parties se touchent est à l'intérieur du solide : on ne la compte pas.")
          : tr(kind === "pipe" ? "The hole is empty, so its volume is subtracted." : "The parts do not overlap, so their volumes are added.", kind === "pipe" ? "Le trou est vide : on soustrait son volume." : "Les parties ne se chevauchent pas : on additionne leurs volumes.")}
      </Readout>
    </WidgetCard>
  );
}
