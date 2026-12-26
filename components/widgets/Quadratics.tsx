"use client";

// MPM2D chapter 4 (quadratic relations) explorers: finite differences, fitting a parabola to data, key features
// from y = ax² + bx + c, transformations and vertex form, graphing with the step pattern, factored form,
// completing the square, and comparing y = x² with y = 2ˣ (zero and negative exponents).

import { useState, type ReactNode } from "react";
import { useT } from "@/lib/lang";
import { C, MathText, Readout, Row, Segmented, Slider, WidgetCard, btn } from "./kit";
import { Plane, fr, r2, type View } from "./Systems";

export const sgn = (v: number, first = false) => (v < 0 ? `-${r2(-v)}` : first ? r2(v) : `+${r2(v)}`);
/** y = ax² + bx + c as LaTeX (decimals allowed) */
export function stdForm(a: number, b: number, c: number) {
  const t: string[] = [];
  const add = (k: number, s: string) => { if (k === 0) return; const mag = Math.abs(k) === 1 && s ? "" : r2(Math.abs(k)); t.push(`${k < 0 ? "-" : t.length ? "+" : ""}${mag}${s}`); };
  add(a, "x^2"); add(b, "x"); add(c, "");
  return t.join("") || "0";
}
/** a(x − h)² + k as LaTeX */
export function vertexForm(a: number, h: number, k: number) {
  const A = a === 1 ? "" : a === -1 ? "-" : r2(a);
  const inner = h === 0 ? "x" : `x${h > 0 ? "-" : "+"}${r2(Math.abs(h))}`;
  return `${A}(${inner})^2${k === 0 ? "" : sgn(k)}`;
}
export function Curves({ view, label, step, stepY, fs, children }: { view: View; label: string; step: number; stepY?: number; fs: { f: (x: number) => number; color: string; width?: number; dash?: string }[]; children?: (X: (x: number) => number, Y: (y: number) => number) => ReactNode }) {
  return (
    <Plane view={view} label={label} step={step} stepY={stepY}>
      {(X, Y) => (
        <>
          {fs.map((c, i) => {
            let d = "", pen = false;
            for (let j = 0; j <= 240; j++) {
              const x = view.xmin + ((view.xmax - view.xmin) * j) / 240, y = c.f(x);
              if (!Number.isFinite(y) || y > view.ymax + (view.ymax - view.ymin) || y < view.ymin - (view.ymax - view.ymin)) { pen = false; continue; }
              d += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)} `; pen = true;
            }
            return <path key={i} d={d} fill="none" stroke={c.color} strokeWidth={c.width ?? 3} strokeDasharray={c.dash} />;
          })}
          {children?.(X, Y)}
        </>
      )}
    </Plane>
  );
}
export const dot = (X: (x: number) => number, Y: (y: number) => number, x: number, y: number, color: string, label?: string, key?: string | number) => (
  <g key={key}><circle cx={X(x)} cy={Y(y)} r={6} fill={color} stroke="#fff" strokeWidth={2} />{label && <text x={X(x) + 8} y={Y(y) - 8} fontSize={13} fontWeight={700} fill={color} stroke="#fff" strokeWidth={3} paintOrder="stroke">{label}</text>}</g>
);
const V10: View = { xmin: -10, xmax: 10, ymin: -10, ymax: 10 };
const cell: React.CSSProperties = { padding: "4px 10px", textAlign: "center", borderBottom: `1px solid ${C.line}` };

/* ---------------------------------------------------------------- 4.1 finite differences */

export function DiffTable({ init = [1, 0, 0] }: { init?: [number, number, number] }) {
  const [mode, setMode] = useState<"poly" | "exp">("poly");
  const [a, setA] = useState(init[0]), [b, setB] = useState(init[1]), [c, setC] = useState(init[2]);
  const t = useT();
  const f = (x: number) => (mode === "exp" ? 2 ** x : a * x * x + b * x + c);
  const xs = [0, 1, 2, 3, 4, 5, 6], ys = xs.map(f);
  const d1 = ys.slice(1).map((y, i) => y - ys[i]), d2 = d1.slice(1).map((d, i) => d - d1[i]);
  const verdict = mode === "exp" ? t("exponential: the differences are not constant, but each y-value is 2 times the one before (constant ratio).", "exponentielle : les différences ne sont pas constantes, mais chaque valeur de y est 2 fois la précédente (rapport constant).")
    : a === 0 ? (b === 0 ? t("constant: every y-value is the same.", "constante : toutes les valeurs de y sont égales.") : t(`linear: the first differences are all ${r2(d1[0])}.`, `linéaire : les premières différences sont toutes ${r2(d1[0])}.`))
      : t(`quadratic: the second differences are all ${r2(d2[0])} = 2a.`, `du second degré : les deuxièmes différences sont toutes ${r2(d2[0])} = 2a.`);
  const lo = Math.min(...ys, 0), hi = Math.max(...ys, 1), pad = (hi - lo) * 0.1 + 1;
  return (
    <WidgetCard title={t("Finite differences", "Les différences finies")} subtitle={t("constant first differences → linear; constant second differences → quadratic", "premières différences constantes → linéaire; deuxièmes différences constantes → second degré")}>
      <Segmented options={[{ value: "poly", label: "y = ax² + bx + c" }, { value: "exp", label: "y = 2ˣ" }]} value={mode} onChange={setMode} />
      {mode === "poly" && (
        <Row gap={10}>
          <Slider label="a" value={a} min={-3} max={3} step={0.5} onChange={setA} color={C.blue} />
          <Slider label="b" value={b} min={-6} max={6} onChange={setB} color={C.red} />
          <Slider label="c" value={c} min={-6} max={6} onChange={setC} color={C.green} />
        </Row>
      )}
      <div style={{ textAlign: "center", fontSize: 18, margin: "6px 0" }}><MathText html={`\\(y=${mode === "exp" ? "2^x" : stdForm(a, b, c)}\\)`} /></div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", margin: "0 auto", fontSize: 15 }}>
          <tbody>
            <tr><th style={cell}>x</th>{xs.map((x) => <td key={x} style={cell}>{x}</td>)}</tr>
            <tr><th style={cell}>y</th>{ys.map((y, i) => <td key={i} style={{ ...cell, fontWeight: 700 }}>{r2(y)}</td>)}</tr>
            <tr><th style={{ ...cell, color: C.red }}>{t("1st diff", "1res diff.")}</th><td style={cell} />{d1.map((d, i) => <td key={i} style={{ ...cell, color: C.red }}>{r2(d)}</td>)}</tr>
            <tr><th style={{ ...cell, color: C.violet }}>{t("2nd diff", "2es diff.")}</th><td style={cell} /><td style={cell} />{d2.map((d, i) => <td key={i} style={{ ...cell, color: C.violet }}>{r2(d)}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <Curves view={{ xmin: -1, xmax: 7, ymin: lo - pad, ymax: hi + pad }} label={t("Graph of the table", "Graphique de la table")} step={Math.max(1, Math.round((hi - lo) / 8))} fs={[{ f, color: C.violet }]}>
        {(X, Y) => xs.map((x, i) => dot(X, Y, x, ys[i], C.blue, undefined, i))}
      </Curves>
      <Readout tone="green">{t("The relation is", "La relation est")} <strong>{verdict}</strong></Readout>
    </WidgetCard>
  );
}

/* ---------------------------------------------------------------- 4.1 fitting a curve to data */

const BALL: [number, number][] = [[0, 1.5], [0.5, 7.6], [1, 11.2], [1.5, 12.4], [2, 11.1], [2.5, 7.4], [3, 1.3]];
export function QuadFit() {
  const tr = useT();
  const [a, setA] = useState(-3), [h, setH] = useState(1.2), [k, setK] = useState(10);
  const f = (t: number) => a * (t - h) ** 2 + k;
  const rms = Math.sqrt(BALL.reduce((s, [t, y]) => s + (y - f(t)) ** 2, 0) / BALL.length);
  const land = h + Math.sqrt(-k / a);
  return (
    <WidgetCard title={tr("Fit a parabola to data", "Ajuster une parabole à des données")} subtitle={tr("the height of a tossed ball, measured every half second", "la hauteur d'une balle lancée, mesurée chaque demi-seconde")}>
      <Row gap={10}>
        <Slider label="a" value={a} min={-8} max={-1} step={0.1} onChange={setA} color={C.blue} />
        <Slider label={tr("h (time of max)", "h (temps du max.)")} value={h} min={0.5} max={2.5} step={0.05} onChange={setH} color={C.red} />
        <Slider label={tr("k (max height)", "k (hauteur max.)")} value={k} min={8} max={16} step={0.1} onChange={setK} color={C.green} />
      </Row>
      <Curves view={{ xmin: -0.2, xmax: 3.6, ymin: -1, ymax: 16 }} label={tr("Ball height data", "Hauteur de la balle")} step={1} fs={[{ f, color: C.violet }]}>
        {(X, Y) => BALL.map(([t, y], i) => dot(X, Y, t, y, C.blue, undefined, i))}
      </Curves>
      <Readout tone={rms < 0.4 ? "green" : rms < 1.2 ? "blue" : "amber"}>
        <MathText block html={tr(`Model: \\(h=${vertexForm(Math.round(a * 10) / 10, h, k).replace(/x/g, "t")}\\). Average distance from the data: <strong>${r2(rms)} m</strong>${rms < 0.4 ? " — a very good fit." : " — keep adjusting."}`, `Modèle : \\(h=${vertexForm(Math.round(a * 10) / 10, h, k).replace(/x/g, "t")}\\). Distance moyenne aux données : <strong>${r2(rms)} m</strong>${rms < 0.4 ? " — un très bon ajustement." : " — continue d'ajuster."}`)} />
        <MathText block html={tr(`With this model the ball is highest (${r2(k)} m) at \\(t=${r2(h)}\\) s and lands at about \\(t=${r2(land)}\\) s. The data has constant second differences of about \\(-2.45\\) (for half-second steps), a sign it is quadratic.`, `Selon ce modèle, la balle est à son plus haut (${r2(k)} m) à \\(t=${r2(h)}\\) s et touche le sol à environ \\(t=${r2(land)}\\) s. Les données ont des deuxièmes différences à peu près constantes (environ \\(-2.45\\)), un signe que la relation est du second degré.`)} />
      </Readout>
    </WidgetCard>
  );
}

/* ---------------------------------------------------------------- 4.2 key features */

export function ParabolaFeatures({ init = [1, -4, -5] }: { init?: [number, number, number] }) {
  const tr = useT();
  const [a, setA] = useState(init[0]), [b, setB] = useState(init[1]), [c, setC] = useState(init[2]);
  const A = a === 0 ? 0.5 : a, h = -b / (2 * A), k = A * h * h + b * h + c, D = b * b - 4 * A * c;
  const zeros = D < 0 ? [] : D === 0 ? [h] : [(-b - Math.sqrt(D)) / (2 * A), (-b + Math.sqrt(D)) / (2 * A)].sort((p, q) => p - q);
  const f = (x: number) => A * x * x + b * x + c;
  const ymin = Math.min(k, c, 0) - 3, ymax = Math.max(k, c, 0) + 3;
  const view: View = { xmin: Math.floor(h - 7), xmax: Math.ceil(h + 7), ymin: Math.max(ymin, -30), ymax: Math.min(ymax, 30) };
  return (
    <WidgetCard title={tr("Key features of a parabola", "Caractéristiques d'une parabole")} subtitle={tr("vertex, axis of symmetry, zeros, y-intercept, maximum or minimum", "sommet, axe de symétrie, zéros, ordonnée à l'origine, maximum ou minimum")}>
      <Row gap={10}>
        <Slider label="a" value={a} min={-3} max={3} step={0.5} onChange={(v) => setA(v === 0 ? 0.5 : v)} color={C.blue} />
        <Slider label="b" value={b} min={-10} max={10} onChange={setB} color={C.red} />
        <Slider label="c" value={c} min={-10} max={10} onChange={setC} color={C.green} />
      </Row>
      <div style={{ textAlign: "center", fontSize: 18 }}><MathText html={`\\(y=${stdForm(A, b, c)}\\)`} /></div>
      <Curves view={view} label={tr("Parabola features", "Caractéristiques de la parabole")} step={view.ymax - view.ymin > 24 ? 5 : view.ymax - view.ymin > 12 ? 2 : 1} fs={[{ f, color: C.violet }, { f: () => NaN, color: "none" }]}>
        {(X, Y) => (
          <>
            <line x1={X(h)} y1={Y(view.ymin)} x2={X(h)} y2={Y(view.ymax)} stroke={C.faint} strokeDasharray="6 5" strokeWidth={2} />
            {zeros.map((z, i) => dot(X, Y, z, 0, C.red, `(${r2(z)}, 0)`, i))}
            {dot(X, Y, 0, c, C.green, `(0, ${r2(c)})`, "y")}
            {dot(X, Y, h, k, C.blue, `${tr("V", "S")}(${r2(h)}, ${r2(k)})`, "v")}
          </>
        )}
      </Curves>
      <Readout tone="green">
        <MathText block html={tr(`Axis of symmetry: \\(x=-\\dfrac{b}{2a}=-\\dfrac{${b}}{2(${r2(A)})}=${r2(h)}\\). Vertex \\((${r2(h)},\\ ${r2(k)})\\) — a <strong>${A > 0 ? "minimum" : "maximum"}</strong> because the parabola opens ${A > 0 ? "up (a &gt; 0)" : "down (a &lt; 0)"}.`, `Axe de symétrie : \\(x=-\\dfrac{b}{2a}=-\\dfrac{${b}}{2(${r2(A)})}=${r2(h)}\\). Sommet \\((${r2(h)},\\ ${r2(k)})\\) — un <strong>${A > 0 ? "minimum" : "maximum"}</strong>, car la parabole s'ouvre vers le ${A > 0 ? "haut (a &gt; 0)" : "bas (a &lt; 0)"}.`)} />
        <MathText block html={tr(`Zeros: ${zeros.length === 0 ? "none — the parabola does not cross the x-axis" : zeros.map((z) => `\\(x=${r2(z)}\\)`).join(" and ")}. y-intercept \\(${r2(c)}\\). Domain: all real numbers. Range: \\(y${A > 0 ? "\\ge" : "\\le"}${r2(k)}\\).`, `Zéros : ${zeros.length === 0 ? "aucun — la parabole ne coupe pas l'axe des x" : zeros.map((z) => `\\(x=${r2(z)}\\)`).join(" et ")}. Ordonnée à l'origine : \\(${r2(c)}\\). Domaine : tous les nombres réels. Image : \\(y${A > 0 ? "\\ge" : "\\le"}${r2(k)}\\).`)} />
      </Readout>
    </WidgetCard>
  );
}

/* ---------------------------------------------------------------- 4.3 transformations */

export function TransformLab({ init = [2, 3, -4] }: { init?: [number, number, number] }) {
  const tr = useT();
  const [a, setA] = useState(init[0]), [h, setH] = useState(init[1]), [k, setK] = useState(init[2]);
  const A = a === 0 ? 0.25 : a;
  const base: [number, number][] = [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]];
  const words: string[] = [];
  if (A < 0) words.push(tr("a reflection in the x-axis", "une réflexion par rapport à l'axe des x"));
  if (Math.abs(A) > 1) words.push(tr(`a vertical stretch by a factor of ${r2(Math.abs(A))}`, `un étirement vertical de facteur ${r2(Math.abs(A))}`));
  if (Math.abs(A) < 1) words.push(tr(`a vertical compression by a factor of ${r2(Math.abs(A))}`, `une compression verticale de facteur ${r2(Math.abs(A))}`));
  if (h) words.push(tr(`a translation ${Math.abs(h)} unit${Math.abs(h) === 1 ? "" : "s"} ${h > 0 ? "right" : "left"}`, `une translation de ${Math.abs(h)} unité${Math.abs(h) === 1 ? "" : "s"} vers la ${h > 0 ? "droite" : "gauche"}`));
  if (k) words.push(tr(`a translation ${Math.abs(k)} unit${Math.abs(k) === 1 ? "" : "s"} ${k > 0 ? "up" : "down"}`, `une translation de ${Math.abs(k)} unité${Math.abs(k) === 1 ? "" : "s"} vers le ${k > 0 ? "haut" : "bas"}`));
  return (
    <WidgetCard title={tr("Transformations of y = x²", "Transformations de y = x²")} subtitle={tr("y = a(x − h)² + k: stretch or reflect with a, shift with h and k", "y = a(x − h)² + k : a étire ou réfléchit, h et k déplacent")}>
      <Row gap={10}>
        <Slider label="a" value={a} min={-3} max={3} step={0.25} onChange={(v) => setA(v === 0 ? 0.25 : v)} color={C.blue} />
        <Slider label="h" value={h} min={-6} max={6} onChange={setH} color={C.red} />
        <Slider label="k" value={k} min={-8} max={8} onChange={setK} color={C.green} />
      </Row>
      <div style={{ textAlign: "center", fontSize: 18 }}><MathText html={`\\(y=${vertexForm(A, h, k)}\\)`} /></div>
      <Curves view={V10} label={tr("Transformed parabola", "Parabole transformée")} step={1} fs={[{ f: (x) => x * x, color: C.faint, dash: "6 5", width: 2 }, { f: (x) => A * (x - h) ** 2 + k, color: C.violet }]}>
        {(X, Y) => base.map(([x, y], i) => dot(X, Y, x + h, A * y + k, C.blue, undefined, i))}
      </Curves>
      <Readout tone="green">
        <MathText block html={tr(`From \\(y=x^2\\) (dashed): ${words.length ? words.join(", then ") : "no change"}. Vertex \\((${h},\\ ${k})\\); axis of symmetry \\(x=${h}\\); ${A > 0 ? "minimum" : "maximum"} value \\(${k}\\).`, `À partir de \\(y=x^2\\) (en pointillé) : ${words.length ? words.join(", puis ") : "aucun changement"}. Sommet \\((${h},\\ ${k})\\); axe de symétrie \\(x=${h}\\); valeur ${A > 0 ? "minimale" : "maximale"} \\(${k}\\).`)} />
        <MathText block html={tr(`Each point \\((x,\\ y)\\) of \\(y=x^2\\) moves to \\((x${h ? sgn(h) : ""},\\ ${r2(A) === "1" ? "" : `${r2(A)}`}y${k ? sgn(k) : ""})\\): for example \\((2,4)\\to(${2 + h},\\ ${r2(4 * A + k)})\\).`, `Chaque point \\((x,\\ y)\\) de \\(y=x^2\\) devient \\((x${h ? sgn(h) : ""},\\ ${r2(A) === "1" ? "" : `${r2(A)}`}y${k ? sgn(k) : ""})\\) : par exemple \\((2,4)\\to(${2 + h},\\ ${r2(4 * A + k)})\\).`)} />
      </Readout>
    </WidgetCard>
  );
}

/* ---------------------------------------------------------------- 4.4 graphing with the step pattern */

export function StepGraph({ init = [2, -1, -6] }: { init?: [number, number, number] }) {
  const [a, setA] = useState(init[0]), [h, setH] = useState(init[1]), [k, setK] = useState(init[2]);
  const [n, setN] = useState(4);
  const A = a === 0 ? 0.5 : a;
  const t = useT();
  const pts: [number, number, string][] = [[h, k, t("vertex", "sommet")]];
  for (const s of [1, 2, 3]) { pts.push([h + s, k + A * s * s, ""]); pts.push([h - s, k + A * s * s, ""]); }
  const shown = pts.slice(0, n === 1 ? 1 : n === 2 ? 3 : n === 3 ? 5 : 7);
  const dir = A > 0 ? t("up", "on monte de") : t("down", "on descend de");
  const steps = [t("Plot the vertex \\((h,k)\\).", "Place le sommet \\((h,k)\\)."), `${t("From the vertex: over 1,", "À partir du sommet : de 1 sur le côté,")} ${dir} \\(${r2(Math.abs(A))}\\times1=${r2(Math.abs(A))}\\) ${t("(both sides).", "(des deux côtés).")}`, `${t("Over 2,", "De 2 sur le côté,")} ${dir} \\(${r2(Math.abs(A))}\\times4=${r2(Math.abs(4 * A))}\\).`, `${t("Over 3,", "De 3 sur le côté,")} ${dir} \\(${r2(Math.abs(A))}\\times9=${r2(Math.abs(9 * A))}\\); ${t("join with a smooth curve.", "relie les points par une courbe lisse.")}`];
  return (
    <WidgetCard title={t("Graphing from vertex form", "Tracer à partir de la forme canonique")} subtitle={t("vertex first, then the step pattern 1, 4, 9 times a", "le sommet d'abord, puis les pas 1, 4, 9 multipliés par a")}>
      <Row gap={10}>
        <Slider label="a" value={a} min={-3} max={3} step={0.5} onChange={(v) => setA(v === 0 ? 0.5 : v)} color={C.blue} />
        <Slider label="h" value={h} min={-5} max={5} onChange={setH} color={C.red} />
        <Slider label="k" value={k} min={-8} max={8} onChange={setK} color={C.green} />
      </Row>
      <div style={{ textAlign: "center", fontSize: 18 }}><MathText html={`\\(y=${vertexForm(A, h, k)}\\)`} /></div>
      <ol style={{ margin: "6px 0 6px 20px", lineHeight: 1.8 }}>{steps.slice(0, n).map((x, i) => <li key={i}><MathText html={x} /></li>)}</ol>
      <Row>
        <button type="button" style={btn()} onClick={() => setN(Math.max(1, n - 1))} disabled={n === 1}>{t("Back", "Retour")}</button>
        <button type="button" style={btn(true)} onClick={() => setN(Math.min(4, n + 1))} disabled={n === 4}>{t("Next step", "Étape suivante")}</button>
      </Row>
      <Curves view={{ xmin: h - 7, xmax: h + 7, ymin: Math.min(k, k + 9 * A) - 3, ymax: Math.max(k, k + 9 * A) + 3 }} label={t("Step pattern", "Suite de pas")} step={Math.abs(9 * A) > 20 ? 5 : 2} fs={n === 4 ? [{ f: (x) => A * (x - h) ** 2 + k, color: C.violet }] : []}>
        {(X, Y) => shown.map(([x, y, l], i) => dot(X, Y, x, y, i === 0 ? C.red : C.blue, l || `(${x}, ${r2(y)})`, i))}
      </Curves>
    </WidgetCard>
  );
}

/* ---------------------------------------------------------------- 4.5 factored form */

export function FactoredForm({ init = [1, -2, 4] }: { init?: [number, number, number] }) {
  const [a, setA] = useState(init[0]), [r, setR] = useState(init[1]), [s, setS] = useState(init[2]);
  const A = a === 0 ? 0.5 : a, h = (r + s) / 2, k = A * (h - r) * (h - s), yint = A * r * s;
  const t = useT();
  const br = (z: number) => (z === 0 ? "x" : `(x${z > 0 ? "-" : "+"}${Math.abs(z)})`);
  const lo = Math.min(k, yint, 0) - 3, hi = Math.max(k, yint, 0) + 3;
  return (
    <WidgetCard title={t("Factored form and the zeros", "La forme factorisée et les zéros")} subtitle={t("y = a(x − r)(x − s): zeros r and s, axis halfway between", "y = a(x − r)(x − s) : les zéros r et s, et l'axe à mi-chemin")}>
      <Row gap={10}>
        <Slider label="a" value={a} min={-3} max={3} step={0.5} onChange={(v) => setA(v === 0 ? 0.5 : v)} color={C.blue} />
        <Slider label="r" value={r} min={-8} max={8} onChange={setR} color={C.red} />
        <Slider label="s" value={s} min={-8} max={8} onChange={setS} color={C.red} />
      </Row>
      <div style={{ textAlign: "center", fontSize: 18 }}><MathText html={`\\(y=${A === 1 ? "" : A === -1 ? "-" : r2(A)}${br(r)}${br(s)}\\)`} /></div>
      <Curves view={{ xmin: Math.min(r, s) - 4, xmax: Math.max(r, s) + 4, ymin: Math.max(lo, -40), ymax: Math.min(hi, 40) }} label={t("Factored form", "Forme factorisée")} step={hi - lo > 30 ? 5 : 2} fs={[{ f: (x) => A * (x - r) * (x - s), color: C.violet }]}>
        {(X, Y) => (
          <>
            {dot(X, Y, r, 0, C.red, `(${r}, 0)`, "r")}
            {s !== r && dot(X, Y, s, 0, C.red, `(${s}, 0)`, "s")}
            {dot(X, Y, h, k, C.blue, `V(${r2(h)}, ${r2(k)})`, "v")}
            {dot(X, Y, 0, yint, C.green, undefined, "y")}
          </>
        )}
      </Curves>
      <Readout tone="green">
        <MathText block html={`${t("Zeros:", "Zéros :")} \\(x=${r}\\) ${t("and", "et")} \\(x=${s}\\) ${t("(each makes a bracket zero). Axis of symmetry halfway between:", "(chacun annule une parenthèse). L'axe de symétrie est à mi-chemin :")} \\(x=\\dfrac{${r}+${s < 0 ? `(${s})` : s}}{2}=${r2(h)}\\).`} />
        <MathText block html={`${t("Vertex: substitute", "Sommet : on remplace")} \\(x=${r2(h)}\\): \\(y=${r2(k)}\\). ${t("y-intercept:", "Ordonnée à l'origine :")} \\(a\\cdot r\\cdot s=${r2(yint)}\\). ${r === s ? t("Equal zeros: the vertex is on the x-axis.", "Zéros égaux : le sommet est sur l'axe des x.") : ""}`} />
      </Readout>
    </WidgetCard>
  );
}

/* ---------------------------------------------------------------- 4.6 completing the square */

export function CompleteSquare({ init = [1, -3, 4] }: { init?: [number, number, number] }) {
  const tr = useT();
  const [a, setA] = useState(init[0]), [p, setP] = useState(init[1]), [c, setC] = useState(init[2]);
  const b = 2 * a * p, k = c - a * p * p;
  const P = Math.abs(p), S = 200, u = S / (5 + P);
  const pTex = p < 0 ? `-${P}` : `+${P}`;
  const steps = [
    a !== 1 ? tr(`Factor \\(${a}\\) from the first two terms: \\(y=${a}(x^2${2 * p < 0 ? "" : "+"}${2 * p}x)${sgn(c)}\\).`, `Mets \\(${a}\\) en évidence dans les deux premiers termes : \\(y=${a}(x^2${2 * p < 0 ? "" : "+"}${2 * p}x)${sgn(c)}\\).`) : tr(`Group the first two terms: \\(y=(x^2${2 * p < 0 ? "" : "+"}${2 * p}x)${sgn(c)}\\).`, `Groupe les deux premiers termes : \\(y=(x^2${2 * p < 0 ? "" : "+"}${2 * p}x)${sgn(c)}\\).`),
    tr(`Half of \\(${2 * p}\\) is \\(${p}\\); add and subtract \\(${p < 0 ? `(${p})` : p}^2=${p * p}\\) inside: \\(y=${a === 1 ? "" : a}(x^2${2 * p < 0 ? "" : "+"}${2 * p}x+${p * p}-${p * p})${sgn(c)}\\).`, `La moitié de \\(${2 * p}\\) est \\(${p}\\); ajoute et soustrais \\(${p < 0 ? `(${p})` : p}^2=${p * p}\\) à l'intérieur : \\(y=${a === 1 ? "" : a}(x^2${2 * p < 0 ? "" : "+"}${2 * p}x+${p * p}-${p * p})${sgn(c)}\\).`),
    tr(`The first three terms are a perfect square: \\(y=${a === 1 ? "" : a}(x${pTex})^2-${a === 1 ? "" : `${a}\\times`}${p * p}${sgn(c)}\\).`, `Les trois premiers termes forment un trinôme carré parfait : \\(y=${a === 1 ? "" : a}(x${pTex})^2-${a === 1 ? "" : `${a}\\times`}${p * p}${sgn(c)}\\).`),
    tr(`Simplify: \\(y=${vertexForm(a, -p, k)}\\). Vertex \\((${-p},\\ ${k})\\).`, `Simplifie : \\(y=${vertexForm(a, -p, k)}\\). Sommet \\((${-p},\\ ${k})\\).`),
  ];
  return (
    <WidgetCard title={tr("Completing the square", "Compléter le carré")} subtitle={tr("from standard form to vertex form, with no fractions", "de la forme développée à la forme canonique, sans fractions")}>
      <Row gap={10}>
        <Slider label="a" value={a} min={1} max={3} onChange={setA} color={C.blue} />
        <Slider label={tr("half of b ÷ a", "moitié de b ÷ a")} value={p} min={-5} max={5} onChange={setP} color={C.red} />
        <Slider label="c" value={c} min={-10} max={10} onChange={setC} color={C.green} />
      </Row>
      <div style={{ textAlign: "center", fontSize: 18 }}><MathText html={`\\(y=${stdForm(a, b, c)}\\)`} /></div>
      {P > 0 && (
        <svg viewBox={`-30 -24 ${S + 70} ${S + 44}`} style={{ width: "100%", maxWidth: 300, display: "block", margin: "6px auto" }} role="img" aria-label={tr("Completing the square diagram", "Schéma pour compléter le carré")}>
          <rect x={0} y={0} width={5 * u} height={5 * u} fill={C.blueSoft} stroke={C.blue} strokeWidth={2} />
          <rect x={5 * u} y={0} width={P * u} height={5 * u} fill={C.violetSoft} stroke={C.violet} strokeWidth={2} />
          <rect x={0} y={5 * u} width={5 * u} height={P * u} fill={C.violetSoft} stroke={C.violet} strokeWidth={2} />
          <rect x={5 * u} y={5 * u} width={P * u} height={P * u} fill={C.amberSoft} stroke={C.amber} strokeWidth={2} strokeDasharray="5 4" />
          <text x={2.5 * u} y={2.5 * u + 5} fontSize={15} textAnchor="middle">x²</text>
          <text x={5 * u + (P * u) / 2} y={2.5 * u + 5} fontSize={13} textAnchor="middle">{P}x</text>
          <text x={2.5 * u} y={5 * u + (P * u) / 2 + 5} fontSize={13} textAnchor="middle">{P}x</text>
          <text x={5 * u + (P * u) / 2} y={5 * u + (P * u) / 2 + 5} fontSize={12} textAnchor="middle" fill={C.amber}>{P * P}</text>
          <text x={2.5 * u} y={-8} fontSize={13} textAnchor="middle" fill={C.blue}>x</text>
          <text x={5 * u + (P * u) / 2} y={-8} fontSize={13} textAnchor="middle" fill={C.violet}>{P}</text>
        </svg>
      )}
      <ol style={{ margin: "6px 0 6px 20px", lineHeight: 1.9 }}>{steps.map((t, i) => <li key={i}><MathText html={t} /></li>)}</ol>
      <Readout tone="green"><MathText html={tr(`The amber corner \\(${p * p}\\) is the piece that completes the square \\((x${pTex})^2\\). Both forms describe the same parabola: check by expanding \\(${vertexForm(a, -p, k)}\\).`, `Le coin ambre \\(${p * p}\\) est le morceau qui complète le carré \\((x${pTex})^2\\). Les deux formes décrivent la même parabole : vérifie en développant \\(${vertexForm(a, -p, k)}\\).`)} /></Readout>
    </WidgetCard>
  );
}

/* ---------------------------------------------------------------- 4.7 y = x² vs y = bˣ, zero and negative exponents */

export function ExpCompare({ init = 2 }: { init?: number }) {
  const tr = useT();
  const [base, setBase] = useState(init);
  const xs = [-3, -2, -1, 0, 1, 2, 3, 4, 5];
  const pw = (n: number) => (n >= 0 ? String(base ** n) : fr(1, base ** -n));
  return (
    <WidgetCard title={tr("Comparing y = x² and y = bˣ", "Comparer y = x² et y = bˣ")} subtitle={tr("where the exponent is the variable, growth eventually wins — and b⁰ = 1, b⁻ⁿ = 1/bⁿ", "quand la variable est l'exposant, la croissance finit par l'emporter — et b⁰ = 1, b⁻ⁿ = 1/bⁿ")}>
      <Slider label="base b" value={base} min={2} max={5} onChange={setBase} color={C.red} />
      <Curves view={{ xmin: -4, xmax: 6, ymin: -2, ymax: 34 }} label={tr("Quadratic and exponential", "Fonction du second degré et fonction exponentielle")} step={2} fs={[{ f: (x) => x * x, color: C.blue }, { f: (x) => base ** x, color: C.red }]}>
        {(X, Y) => (
          <>
            {dot(X, Y, 0, 1, C.red, "(0, 1)", "a")}
            {dot(X, Y, 0, 0, C.blue, undefined, "b")}
          </>
        )}
      </Curves>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", margin: "0 auto", fontSize: 15 }}>
          <tbody>
            <tr><th style={cell}>x</th>{xs.map((x) => <td key={x} style={cell}>{x}</td>)}</tr>
            <tr><th style={{ ...cell, color: C.blue }}>x²</th>{xs.map((x) => <td key={x} style={{ ...cell, color: C.blue }}>{x * x}</td>)}</tr>
            <tr><th style={{ ...cell, color: C.red }}>{base}ˣ</th>{xs.map((x) => <td key={x} style={{ ...cell, color: C.red }}><MathText html={`\\(${pw(x)}\\)`} /></td>)}</tr>
          </tbody>
        </table>
      </div>
      <Readout tone="green">
        <MathText block html={tr(`Reading the \\(${base}^x\\) row from right to left, each value is divided by \\(${base}\\). That forces \\(${base}^0=1\\), \\(${base}^{-1}=\\tfrac{1}{${base}}\\), \\(${base}^{-2}=\\tfrac{1}{${base * base}}\\): a negative exponent means a reciprocal.`, `En lisant la ligne \\(${base}^x\\) de droite à gauche, on divise chaque valeur par \\(${base}\\). On obtient donc \\(${base}^0=1\\), \\(${base}^{-1}=\\tfrac{1}{${base}}\\), \\(${base}^{-2}=\\tfrac{1}{${base * base}}\\) : un exposant négatif signifie un inverse.`)} />
        <MathText block html={tr(`\\(y=x^2\\) is symmetric and has constant second differences; \\(y=${base}^x\\) is never negative, never zero, passes through \\((0,1)\\), and is multiplied by \\(${base}\\) at every step — so it eventually passes any quadratic.`, `\\(y=x^2\\) est symétrique et a des deuxièmes différences constantes; \\(y=${base}^x\\) n'est jamais négative ni nulle, passe par \\((0,1)\\) et est multipliée par \\(${base}\\) à chaque pas — elle finit donc par dépasser toute fonction du second degré.`)} />
      </Readout>
    </WidgetCard>
  );
}
