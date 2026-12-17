// Shared whiteboard types + canvas rendering, used by both the editor
// (components/Whiteboard) and the read-only live viewer (app/whiteboard/[id]).
//
// Shapes live in "world" coordinates. A View maps world → screen
// (screen = world * z + (x, y)), which is what gives the board zoom and pan;
// at the identity view world and screen pixels coincide, so boards saved
// before zoom existed render exactly as they did.

export type Pt = { x: number; y: number };
export type Rect = { x: number; y: number; w: number; h: number };
export type View = { x: number; y: number; z: number };
export const IDENTITY: View = { x: 0, y: 0, z: 1 };
export const GRID = 28; // world px per grid cell

export type Shape =
  | { t: "pen"; pts: Pt[]; c: string; w: number }
  | { t: "hl"; pts: Pt[]; c: string; w: number } // highlighter: thick + translucent
  | { t: "line" | "arrow"; a: Pt; b: Pt; c: string; w: number; dash?: boolean; fill?: string }
  // rect / ellipse / shape may carry `rot`: radians, clockwise, about the centre of the a–b box
  | { t: "ellipse"; a: Pt; b: Pt; c: string; w: number; dash?: boolean; fill?: string; rot?: number }
  | { t: "rect"; a: Pt; b: Pt; c: string; w: number; dash?: boolean; fill?: string; r?: number; rot?: number } // r: corner radius (world px)
  // A 2D polygon or 3D solid drawn inside the a–b box. `pts` (2D polygons
  // only) are the vertices as fractions of that box, so moving and resizing
  // keep working off a/b; they're set once a corner has been dragged.
  // `d` is a 3D solid's depth as a fraction of the box (default 0.3).
  // `arc` (kind "arc" only) is the [start, end] angle in radians, measured
  // clockwise from 3 o'clock on the circle that fills the box; end > start.
  | { t: "shape"; kind: ShapeKind; a: Pt; b: Pt; c: string; w: number; dash?: boolean; fill?: string; r?: number; pts?: [number, number][]; d?: number; rot?: number; arc?: [number, number] }
  | { t: "text"; x: number; y: number; s: string; c: string; size: number; font?: string }
  | { t: "math"; x: number; y: number; latex: string; c: string; size: number }
  | { t: "image"; x: number; y: number; w: number; h: number; src: string; rot?: number }
  | { t: "axes"; x: number; y: number; w: number; h: number; range?: AxesRange } // coordinate plane to graph on

  | { t: "erase"; pts: Pt[]; w: number };
export type Bg = "blank" | "grid" | "graph" | "dots" | "lined";
/** "q1": -1..10 on both axes (first quadrant); "full": -10..10 on both axes. */
export type AxesRange = "q1" | "full";

// ---- 2D polygons and 3D solids ----
export type ShapeKind =
  | "arc" | "triangle" | "rtriangle" | "quad" | "parallelogram" | "trapezoid" | "rhombus" | "kite"
  | "pentagon" | "hexagon" | "octagon" | "star" | "circleR" | "semicircle"
  | "cube" | "prism" | "triprism" | "pyramid" | "tetra" | "cylinder" | "cone" | "sphere" | "hemisphere";

export const SHAPES_2D: { kind: ShapeKind; label: string }[] = [
  { kind: "arc", label: "Arc" }, { kind: "triangle", label: "Triangle" }, { kind: "rtriangle", label: "Right triangle" }, { kind: "quad", label: "Quadrilateral" },
  { kind: "parallelogram", label: "Parallelogram" }, { kind: "trapezoid", label: "Trapezoid" }, { kind: "rhombus", label: "Rhombus" },
  { kind: "kite", label: "Kite" }, { kind: "pentagon", label: "Pentagon" }, { kind: "hexagon", label: "Hexagon" },
  { kind: "octagon", label: "Octagon" }, { kind: "star", label: "Star" }, { kind: "circleR", label: "Circle with radius" },
  { kind: "semicircle", label: "Semicircle" },
];
export const SHAPES_3D: { kind: ShapeKind; label: string }[] = [
  { kind: "cube", label: "Cube" }, { kind: "prism", label: "Rectangular prism" }, { kind: "triprism", label: "Triangular prism" },
  { kind: "pyramid", label: "Square pyramid" }, { kind: "tetra", label: "Triangular pyramid" }, { kind: "cylinder", label: "Cylinder" },
  { kind: "cone", label: "Cone" }, { kind: "sphere", label: "Sphere" }, { kind: "hemisphere", label: "Hemisphere" },
];
export const is3D = (k: ShapeKind) => SHAPES_3D.some((s) => s.kind === k);
export const shapeLabel = (k: ShapeKind) => [...SHAPES_2D, ...SHAPES_3D].find((s) => s.kind === k)?.label ?? "Shape";

type UV = [number, number];
/** Regular n-gon (or star when `inner` is set), stretched to fill the unit box exactly. */
function regular(n: number, inner?: number): UV[] {
  const raw: UV[] = [];
  const m = inner ? n * 2 : n;
  for (let i = 0; i < m; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / m, r = inner && i % 2 ? inner : 1;
    raw.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const xs = raw.map((p) => p[0]), ys = raw.map((p) => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  return raw.map(([x, y]) => [(x - x0) / w, (y - y0) / h]);
}
/** Default vertices (unit box) of the corner-editable 2D polygons; null for curved/3D kinds. */
export function defaultPts(k: ShapeKind): UV[] | null {
  switch (k) {
    case "triangle": return [[0.5, 0], [1, 1], [0, 1]];
    case "rtriangle": return [[0, 0], [1, 1], [0, 1]];
    case "quad": return [[0.08, 0.1], [1, 0], [0.86, 1], [0, 0.78]];
    case "parallelogram": return [[0.28, 0], [1, 0], [0.72, 1], [0, 1]];
    case "trapezoid": return [[0.25, 0], [0.75, 0], [1, 1], [0, 1]];
    case "rhombus": return [[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]];
    case "kite": return [[0.5, 0], [1, 0.32], [0.5, 1], [0, 0.32]];
    case "pentagon": return regular(5);
    case "hexagon": return regular(6);
    case "octagon": return regular(8);
    case "star": return regular(5, 0.42);
    default: return null;
  }
}

/** A drawing primitive in the unit box. `hidden` edges are dashed (behind the
 * solid); `face` primitives are only filled, never stroked ("top"/"side" get
 * a little shading so solids read as 3D). */
export type Prim =
  | { k: "poly"; p: UV[]; closed?: boolean; hidden?: boolean; face?: "front" | "top" | "side" }
  | { k: "ell"; cx: number; cy: number; rx: number; ry: number; a0?: number; a1?: number; hidden?: boolean; face?: "front" | "top" | "side" }
  | { k: "dot"; x: number; y: number };

const PI = Math.PI;
/** A new arc covers 252° of its circle (open at the bottom). */
export const ARC_DEFAULT: [number, number] = [0.8 * PI, 2.2 * PI];
export function arcOf(s: { arc?: [number, number] }): [number, number] { return s.arc ?? ARC_DEFAULT; }
/** World positions of an arc's two ends (rotation applied). */
export function arcEnds(s: Extract<Shape, { t: "shape" }>): Pt[] {
  const b = boxOf(s), c = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  return arcOf(s).map((t) => rotPt({ x: c.x + Math.cos(t) * b.w / 2, y: c.y + Math.sin(t) * b.h / 2 }, c, s.rot || 0));
}
/** Primitives for the curved 2D kinds and all 3D solids. `d` = depth (0.1–0.6). */
export function kindPrims(k: ShapeKind, d = 0.3): Prim[] {
  const e = Math.max(0.05, d / 2); // ellipse half-height for round solids
  switch (k) {
    case "arc": return [{ k: "ell", cx: 0.5, cy: 0.5, rx: 0.5, ry: 0.5, a0: ARC_DEFAULT[0], a1: ARC_DEFAULT[1] }];
    case "circleR": return [
      { k: "ell", cx: 0.5, cy: 0.5, rx: 0.5, ry: 0.5, face: "front" }, { k: "ell", cx: 0.5, cy: 0.5, rx: 0.5, ry: 0.5 },
      { k: "poly", p: [[0.5, 0.5], [1, 0.5]] }, { k: "dot", x: 0.5, y: 0.5 },
    ];
    case "semicircle": return [
      { k: "ell", cx: 0.5, cy: 1, rx: 0.5, ry: 1, a0: PI, a1: 2 * PI, face: "front" },
      { k: "ell", cx: 0.5, cy: 1, rx: 0.5, ry: 1, a0: PI, a1: 2 * PI }, { k: "poly", p: [[0, 1], [1, 1]] },
    ];
    case "cube": case "prism": {
      const F: UV[] = [[0, d], [1 - d, d], [1 - d, 1], [0, 1]];          // front face TL TR BR BL
      const B: UV[] = F.map(([x, y]) => [x + d, y - d]);                   // back face
      return [
        { k: "poly", p: F, closed: true, face: "front" },
        { k: "poly", p: [F[0], B[0], B[1], F[1]], closed: true, face: "top" },
        { k: "poly", p: [F[1], B[1], B[2], F[2]], closed: true, face: "side" },
        { k: "poly", p: [B[3], B[0]], hidden: true }, { k: "poly", p: [B[3], B[2]], hidden: true }, { k: "poly", p: [B[3], F[3]], hidden: true },
        { k: "poly", p: F, closed: true }, { k: "poly", p: [F[0], B[0], B[1], B[2], F[2]] }, { k: "poly", p: [F[1], B[1]] },
      ];
    }
    case "triprism": {
      const A: UV = [0, 1], Bv: UV = [1 - d, 1], C: UV = [(1 - d) / 2, d];
      const A2: UV = [A[0] + d, A[1] - d], B2: UV = [Bv[0] + d, Bv[1] - d], C2: UV = [C[0] + d, C[1] - d];
      return [
        { k: "poly", p: [A, C, Bv], closed: true, face: "front" },
        { k: "poly", p: [A, A2, C2, C], closed: true, face: "top" },
        { k: "poly", p: [C, C2, B2, Bv], closed: true, face: "side" },
        { k: "poly", p: [A2, B2], hidden: true },
        { k: "poly", p: [A, C, Bv], closed: true }, { k: "poly", p: [A, A2, C2, B2, Bv] }, { k: "poly", p: [C, C2] },
      ];
    }
    case "pyramid": {
      const FL: UV = [0, 1], FR: UV = [1 - d, 1], BR: UV = [1, 1 - d], BL: UV = [d, 1 - d], T: UV = [0.5, 0];
      return [
        { k: "poly", p: [T, FR, FL], closed: true, face: "front" }, { k: "poly", p: [T, BR, FR], closed: true, face: "side" },
        { k: "poly", p: [BL, BR], hidden: true }, { k: "poly", p: [BL, FL], hidden: true }, { k: "poly", p: [BL, T], hidden: true },
        { k: "poly", p: [FL, FR, BR] }, { k: "poly", p: [FL, T, FR] }, { k: "poly", p: [T, BR] },
      ];
    }
    case "tetra": {
      const A: UV = [0, 1 - d * 0.55], B: UV = [0.62, 1], C: UV = [1, 1 - d], T: UV = [0.42, 0];
      return [
        { k: "poly", p: [T, B, A], closed: true, face: "front" }, { k: "poly", p: [T, C, B], closed: true, face: "side" },
        { k: "poly", p: [A, C], hidden: true },
        { k: "poly", p: [A, B, C] }, { k: "poly", p: [A, T, B] }, { k: "poly", p: [T, C] },
      ];
    }
    case "cylinder": return [
      { k: "poly", p: [[0, e], [1, e], [1, 1 - e], [0, 1 - e]], closed: true, face: "front" },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: 0, a1: PI, face: "front" },
      { k: "ell", cx: 0.5, cy: e, rx: 0.5, ry: e, face: "top" },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: PI, a1: 2 * PI, hidden: true },
      { k: "ell", cx: 0.5, cy: e, rx: 0.5, ry: e }, { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: 0, a1: PI },
      { k: "poly", p: [[0, e], [0, 1 - e]] }, { k: "poly", p: [[1, e], [1, 1 - e]] },
    ];
    case "cone": return [
      { k: "poly", p: [[0.5, 0], [1, 1 - e], [0, 1 - e]], closed: true, face: "front" },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: 0, a1: PI, face: "front" },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: PI, a1: 2 * PI, hidden: true },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: 0, a1: PI },
      { k: "poly", p: [[0, 1 - e], [0.5, 0], [1, 1 - e]] },
    ];
    case "sphere": return [
      { k: "ell", cx: 0.5, cy: 0.5, rx: 0.5, ry: 0.5, face: "front" },
      { k: "ell", cx: 0.5, cy: 0.5, rx: 0.5, ry: e, a0: PI, a1: 2 * PI, hidden: true },
      { k: "ell", cx: 0.5, cy: 0.5, rx: 0.5, ry: 0.5 }, { k: "ell", cx: 0.5, cy: 0.5, rx: 0.5, ry: e, a0: 0, a1: PI },
    ];
    case "hemisphere": return [
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: 1 - e, a0: PI, a1: 2 * PI, face: "front" },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: 0, a1: PI, face: "front" },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: PI, a1: 2 * PI, hidden: true },
      { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: 1 - e, a0: PI, a1: 2 * PI }, { k: "ell", cx: 0.5, cy: 1 - e, rx: 0.5, ry: e, a0: 0, a1: PI },
    ];
    default: { const p = defaultPts(k); return p ? [{ k: "poly", p, closed: true, face: "front" }, { k: "poly", p, closed: true }] : []; }
  }
}

type BoxShape = { a: Pt; b: Pt };
function boxOf(s: BoxShape) { return { x: Math.min(s.a.x, s.b.x), y: Math.min(s.a.y, s.b.y), w: Math.abs(s.b.x - s.a.x), h: Math.abs(s.b.y - s.a.y) }; }
/** World-space corners of a corner-editable shape (a rectangle or a 2D polygon kind), else null. */
export function cornerPts(s: Shape): Pt[] | null {
  if (s.t !== "rect" && s.t !== "shape") return null;
  const uv = s.t === "rect" ? ([[0, 0], [1, 0], [1, 1], [0, 1]] as UV[]) : (s.pts ?? defaultPts(s.kind));
  if (!uv) return null;
  const b = boxOf(s);
  return uv.map(([u, v]) => ({ x: b.x + u * b.w, y: b.y + v * b.h }));
}
/** Shapes drawn inside an a–b box that can be rotated about its centre. */
export type BoxRotShape = Extract<Shape, { t: "rect" | "ellipse" | "shape" }>;
export const isBoxRot = (s: Shape): s is BoxRotShape => s.t === "rect" || s.t === "ellipse" || s.t === "shape";
export function boxCenter(s: BoxShape): Pt { return { x: (s.a.x + s.b.x) / 2, y: (s.a.y + s.b.y) / 2 }; }
/** Rotate p about c by `ang` radians (clockwise on screen, like canvas rotate). */
export function rotPt(p: Pt, c: Pt, ang: number): Pt {
  if (!ang) return p;
  const cs = Math.cos(ang), sn = Math.sin(ang), dx = p.x - c.x, dy = p.y - c.y;
  return { x: c.x + dx * cs - dy * sn, y: c.y + dx * sn + dy * cs };
}
/** Corners as they appear on the board, i.e. with the shape's rotation applied. */
export function worldCorners(s: Shape): Pt[] | null {
  const cs = cornerPts(s); if (!cs || !isBoxRot(s) || !s.rot) return cs;
  const c = boxCenter(s); return cs.map((p) => rotPt(p, c, s.rot!));
}
/** Rebuild a/b + normalised pts from world-space vertices. */
export function fromCorners(pts: Pt[]): { a: Pt; b: Pt; pts: UV[] } {
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys);
  const w = x1 - x0 || 1, h = y1 - y0 || 1;
  return { a: { x: x0, y: y0 }, b: { x: x1, y: y1 }, pts: pts.map((p) => [(p.x - x0) / w, (p.y - y0) / h]) };
}

/** Closed polygon path with each corner rounded by up to `r` (clamped so arcs fit the edges). */
function roundedPoly(ctx: CanvasRenderingContext2D, pts: Pt[], r = 0) {
  const n = pts.length;
  if (!r || n < 3) { pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath(); return; }
  const rad = pts.map((p, i) => {
    const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
    const l1 = Math.hypot(a.x - p.x, a.y - p.y), l2 = Math.hypot(b.x - p.x, b.y - p.y);
    if (!l1 || !l2) return 0;
    const cos = ((a.x - p.x) * (b.x - p.x) + (a.y - p.y) * (b.y - p.y)) / (l1 * l2);
    const th = Math.acos(Math.max(-1, Math.min(1, cos)));               // interior angle
    return Math.max(0, Math.min(r, 0.5 * Math.min(l1, l2) * Math.tan(th / 2)));
  });
  const m0 = { x: (pts[n - 1].x + pts[0].x) / 2, y: (pts[n - 1].y + pts[0].y) / 2 };
  ctx.moveTo(m0.x, m0.y);
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; ctx.arcTo(p.x, p.y, q.x, q.y, rad[i]); }
  ctx.closePath();
}

function addPrim(path: CanvasRenderingContext2D, pr: Prim, b: { x: number; y: number; w: number; h: number }) {
  const X = (u: number) => b.x + u * b.w, Y = (v: number) => b.y + v * b.h;
  if (pr.k === "poly") {
    pr.p.forEach(([u, v], i) => (i ? path.lineTo(X(u), Y(v)) : path.moveTo(X(u), Y(v))));
    if (pr.closed) path.closePath();
  } else if (pr.k === "ell") {
    const a0 = pr.a0 ?? 0, a1 = pr.a1 ?? 2 * PI, rx = pr.rx * b.w, ry = pr.ry * b.h;
    path.moveTo(X(pr.cx) + Math.cos(a0) * rx, Y(pr.cy) + Math.sin(a0) * ry);
    path.ellipse(X(pr.cx), Y(pr.cy), Math.max(0, rx), Math.max(0, ry), 0, a0, a1);
  }
}

/** Little square at the (near-)right angle of a right triangle. */
function rightAngleMark(ctx: CanvasRenderingContext2D, pts: Pt[], w: number) {
  let best = -1, bestErr = 1e9;
  pts.forEach((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    const ang = Math.abs(Math.atan2((a.x - p.x) * (b.y - p.y) - (a.y - p.y) * (b.x - p.x), (a.x - p.x) * (b.x - p.x) + (a.y - p.y) * (b.y - p.y)));
    const err = Math.abs(ang - PI / 2); if (err < bestErr) { bestErr = err; best = i; }
  });
  if (best < 0 || bestErr > 0.035) return;
  const p = pts[best], a = pts[(best + pts.length - 1) % pts.length], b = pts[(best + 1) % pts.length];
  const la = Math.hypot(a.x - p.x, a.y - p.y), lb = Math.hypot(b.x - p.x, b.y - p.y);
  const s = Math.max(6, Math.min(18, 0.14 * Math.min(la, lb)));
  const ua = { x: (a.x - p.x) / la * s, y: (a.y - p.y) / la * s }, ub = { x: (b.x - p.x) / lb * s, y: (b.y - p.y) / lb * s };
  ctx.save(); ctx.setLineDash([]); ctx.lineWidth = Math.max(1, w * 0.6);
  ctx.beginPath(); ctx.moveTo(p.x + ua.x, p.y + ua.y); ctx.lineTo(p.x + ua.x + ub.x, p.y + ua.y + ub.y); ctx.lineTo(p.x + ub.x, p.y + ub.y); ctx.stroke();
  ctx.restore();
}

function drawKind(ctx: CanvasRenderingContext2D, s: Extract<Shape, { t: "shape" | "rect" }>) {
  const corners = cornerPts(s);
  if (corners) {
    ctx.beginPath(); roundedPoly(ctx, corners, s.r);
    if (s.fill) { ctx.fillStyle = s.fill; ctx.fill(); }
    ctx.stroke();
    if (s.t === "shape" && s.kind === "rtriangle") rightAngleMark(ctx, corners, s.w);
    return;
  }
  if (s.t !== "shape") return;
  if (s.kind === "arc") {
    const b = boxOf(s), [a0, a1] = arcOf(s);
    ctx.beginPath(); ctx.ellipse(b.x + b.w / 2, b.y + b.h / 2, b.w / 2, b.h / 2, 0, a0, a1); ctx.stroke();
    return;
  }
  const b = boxOf(s), prims = kindPrims(s.kind, s.d ?? 0.3);
  if (s.fill) {
    ctx.beginPath();
    for (const pr of prims) if (pr.k !== "dot" && pr.face) addPrim(ctx, pr, b);
    ctx.fillStyle = s.fill; ctx.fill();
    // a touch of light on top faces and shade on side faces
    for (const [face, col] of [["top", "rgba(255,255,255,.28)"], ["side", "rgba(15,23,42,.10)"]] as const) {
      const list = prims.filter((pr) => pr.k !== "dot" && pr.face === face); if (!list.length) continue;
      ctx.beginPath(); for (const pr of list) addPrim(ctx, pr, b); ctx.fillStyle = col; ctx.fill();
    }
  }
  const solid = (pr: Prim) => pr.k !== "dot" && !pr.face && !pr.hidden;
  ctx.beginPath(); for (const pr of prims) if (solid(pr)) addPrim(ctx, pr, b); ctx.stroke();
  const hidden = prims.filter((pr) => pr.k !== "dot" && pr.hidden);
  if (hidden.length) {
    ctx.save(); ctx.setLineDash([s.w * 2 + 4, s.w * 2 + 4]); ctx.globalAlpha = 0.75; ctx.lineWidth = Math.max(1, s.w * 0.8);
    ctx.beginPath(); for (const pr of hidden) addPrim(ctx, pr, b); ctx.stroke(); ctx.restore();
  }
  for (const pr of prims) if (pr.k === "dot") {
    ctx.beginPath(); ctx.arc(b.x + pr.x * b.w, b.y + pr.y * b.h, Math.max(2.5, s.w * 1.1), 0, 2 * PI); ctx.fillStyle = s.c; ctx.fill();
  }
}

/**
 * A saved board: an array of pages, plus which page is active (for live follow).
 * `view` is the world rectangle the owner currently has on screen, so live
 * viewers can follow the teacher's zoom/pan.
 */
export type BoardData = { pages: Shape[][]; active: number; bg: Bg; view?: Rect };

/** The view that fits world rect `r` inside a w×h screen with `pad` px of margin, zoom capped at `maxZ`. */
export function fitView(r: Rect, w: number, h: number, pad = 24, maxZ = 1): View {
  const z = Math.max(0.05, Math.min(maxZ, (w - pad * 2) / Math.max(1, r.w), (h - pad * 2) / Math.max(1, r.h)));
  return { z, x: w / 2 - (r.x + r.w / 2) * z, y: h / 2 - (r.y + r.h / 2) * z };
}

/** Text font for a text shape. Older boards may carry the retired Comic Sans "Marker" font; those render in Inter. */
export function textFont(font?: string): string {
  if (!font) return "Georgia, 'Times New Roman', serif";
  if (/comic/i.test(font)) return "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";
  return font;
}

export function drawBg(ctx: CanvasRenderingContext2D, bg: Bg, w: number, h: number, v: View = IDENTITY) {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  if (bg === "blank") return;
  const z = v.z;
  // visible world rectangle
  const wx0 = -v.x / z, wy0 = -v.y / z, wx1 = (w - v.x) / z, wy1 = (h - v.y) / z;
  const sx = (x: number) => Math.round(x * z + v.x) + 0.5; // crisp 1px lines
  const sy = (y: number) => Math.round(y * z + v.y) + 0.5;
  // Coarsen the grid when zoomed far out so lines never crowd into a grey wash.
  let step = GRID;
  while (step * z < 9) step *= 5;

  if (bg === "grid" || bg === "graph") {
    const minor = new Path2D(), major = new Path2D();
    for (let k = Math.floor(wx0 / step); k * step <= wx1; k++) {
      const p = (((k % 5) + 5) % 5 === 0) ? major : minor, x = sx(k * step);
      p.moveTo(x, 0); p.lineTo(x, h);
    }
    for (let k = Math.floor(wy0 / step); k * step <= wy1; k++) {
      const p = (((k % 5) + 5) % 5 === 0) ? major : minor, y = sy(k * step);
      p.moveTo(0, y); p.lineTo(w, y);
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#edf1f6"; ctx.stroke(minor);
    ctx.strokeStyle = "#dce4ee"; ctx.stroke(major);
    if (bg === "graph") {
      // axes sit at the (world) centre of the board's home screen, as they always have
      const cx = sx(Math.round(w / 2 / GRID) * GRID), cy = sy(Math.round(h / 2 / GRID) * GRID);
      ctx.lineWidth = 1.5; ctx.strokeStyle = "#94a3b8";
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
    }
  } else if (bg === "dots") {
    ctx.fillStyle = "#c3ccd8";
    const r = Math.max(0.8, Math.min(1.6, 1.3 * z));
    const dots = new Path2D();
    for (let i = Math.floor(wx0 / step); i * step <= wx1; i++) for (let j = Math.floor(wy0 / step); j * step <= wy1; j++) {
      const x = i * step * z + v.x, y = j * step * z + v.y;
      dots.moveTo(x + r, y); dots.arc(x, y, r, 0, 7);
    }
    ctx.fill(dots);
  } else if (bg === "lined") {
    const gap = GRID * 1.4;
    if (gap * z < 5) return;
    ctx.lineWidth = 1; ctx.strokeStyle = "#e3e9f1"; ctx.beginPath();
    for (let k = Math.max(1, Math.floor(wy0 / gap)); k * gap <= wy1; k++) { const y = sy(k * gap); ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
  }
}

const _imgCache = new Map<string, HTMLImageElement>();
let _onImg: (() => void) | null = null;

/** A coordinate plane to graph on by hand, drawn inside [x,y,w,h]: x/y axes
 * with arrows, a tick per unit, numbers and x/y labels.
 *  - "q1" (default): -1..10 on each axis, the origin 1/11 of the way in from
 *    the low end so the first quadrant gets the room.
 *  - "full": -10..10 on each axis, origin centred, arrows at both ends, faint
 *    unit grid, every second tick numbered so the labels don't crowd. */
export function drawAxes(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, range: AxesRange = "q1") {
  const full = range === "full";
  const MIN = full ? -10 : -1, MAX = 10, SPAN = MAX - MIN;
  const toX = (v: number) => x + ((v - MIN) / SPAN) * w;
  const toY = (v: number) => y + h - ((v - MIN) / SPAN) * h;
  const cx = Math.round(toX(0)), cy = Math.round(toY(0));
  const labelEvery = full ? 2 : 1;
  ctx.save();
  if (full) {
    // faint unit grid so points can be plotted accurately
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let v = MIN; v <= MAX; v++) {
      if (v === 0) continue;
      const px = Math.round(toX(v)) + 0.5, py = Math.round(toY(v)) + 0.5;
      ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.moveTo(x, py); ctx.lineTo(x + w, py);
    }
    ctx.stroke();
  }
  // the two axis lines
  ctx.strokeStyle = "#334155"; ctx.fillStyle = "#334155"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x + w, cy); ctx.moveTo(cx, y + h); ctx.lineTo(cx, y); ctx.stroke();
  // arrowheads: +x (right), +y (up) — and -x, -y too on the full plane
  const a = 6;
  ctx.beginPath();
  ctx.moveTo(x + w, cy); ctx.lineTo(x + w - a, cy - a * 0.7); ctx.moveTo(x + w, cy); ctx.lineTo(x + w - a, cy + a * 0.7);
  ctx.moveTo(cx, y); ctx.lineTo(cx - a * 0.7, y + a); ctx.moveTo(cx, y); ctx.lineTo(cx + a * 0.7, y + a);
  if (full) {
    ctx.moveTo(x, cy); ctx.lineTo(x + a, cy - a * 0.7); ctx.moveTo(x, cy); ctx.lineTo(x + a, cy + a * 0.7);
    ctx.moveTo(cx, y + h); ctx.lineTo(cx - a * 0.7, y + h - a); ctx.moveTo(cx, y + h); ctx.lineTo(cx + a * 0.7, y + h - a);
  }
  ctx.stroke();

  // tick marks, one per unit (none at the ends, where the arrowheads are)
  ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let v = MIN; v <= MAX; v++) {
    if (v === 0 || (full && (v === MIN || v === MAX))) continue; // the origin itself — no tick needed, just the "0" label below
    const px = Math.round(toX(v)); ctx.moveTo(px, cy - 4); ctx.lineTo(px, cy + 4);
    const py = Math.round(toY(v)); ctx.moveTo(cx - 4, py); ctx.lineTo(cx + 4, py);
  }
  ctx.stroke();
  // tick numbers
  const show = (v: number) => v !== 0 && v % labelEvery === 0 && !(full && (v === MIN || v === MAX));
  ctx.font = "11px Inter, system-ui, sans-serif"; ctx.fillStyle = "#64748b";
  ctx.textAlign = "center"; ctx.textBaseline = "top";
  for (let v = MIN; v <= MAX; v++) { if (show(v)) ctx.fillText(String(v), toX(v), cy + 6); }
  ctx.textAlign = "right"; ctx.textBaseline = "middle";
  for (let v = MIN; v <= MAX; v++) { if (show(v)) ctx.fillText(String(v), cx - 6, toY(v)); }
  ctx.textAlign = "right"; ctx.textBaseline = "top";
  ctx.fillText("0", cx - 6, cy + 6);

  // axis letter labels — "x" sits above its arrow (not below, where the last
  // tick number is) to avoid overlapping it.
  ctx.font = "italic 13px Georgia, serif"; ctx.fillStyle = "#475569";
  ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  ctx.fillText("x", x + w - 14, cy - 8);
  ctx.fillText("y", cx + 8, y + 12);
  ctx.restore();
}

/** Freehand path smoothed with quadratic curves through segment midpoints. */
function strokePts(ctx: CanvasRenderingContext2D, pts: Pt[]) {
  ctx.beginPath();
  if (!pts.length) return;
  ctx.moveTo(pts[0].x, pts[0].y);
  if (pts.length < 3) { for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y); }
  else {
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    const last = pts[pts.length - 1]; ctx.lineTo(last.x, last.y);
  }
  ctx.stroke();
}

export function drawShape(ctx: CanvasRenderingContext2D, s: Shape) {
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (s.t === "image") {
    let im = _imgCache.get(s.src);
    if (!im) { im = new Image(); im.onload = () => { if (_onImg) _onImg(); }; im.src = s.src; _imgCache.set(s.src, im); }
    if (im.complete && im.naturalWidth) {
      const rot = s.rot || 0;
      if (rot) {
        ctx.save();
        ctx.translate(s.x + s.w / 2, s.y + s.h / 2); ctx.rotate(rot);
        ctx.drawImage(im, -s.w / 2, -s.h / 2, s.w, s.h);
        ctx.restore();
      } else ctx.drawImage(im, s.x, s.y, s.w, s.h);
    }
    return;
  }
  if (s.t === "axes") { drawAxes(ctx, s.x, s.y, s.w, s.h, s.range); return; }
  if (s.t === "text") {
    ctx.fillStyle = s.c;
    ctx.font = `${s.size}px ${textFont(s.font)}`;
    ctx.textBaseline = "top";
    s.s.split("\n").forEach((ln, i) => ctx.fillText(ln, s.x, s.y + i * s.size * 1.25));
    return;
  }
  if (s.t === "math") return; // math is rendered as a KaTeX overlay, not on the canvas
  if (s.t === "erase") return; // erasing is handled by renderAll's compositing layer
  if (s.t === "hl") {
    // Translucent so ink/text underneath stays readable. Plain alpha (not
    // "multiply") so it looks identical on the canvas and on the erase layer.
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = s.c; ctx.lineWidth = s.w;
    strokePts(ctx, s.pts);
    ctx.restore();
    return;
  }
  ctx.strokeStyle = s.c; ctx.lineWidth = s.w;
  if (s.t === "pen") { strokePts(ctx, s.pts); return; }

  ctx.save();
  if (s.dash) ctx.setLineDash([s.w * 3 + 4, s.w * 2 + 5]);
  if (s.t === "line" || s.t === "arrow") {
    const ang = Math.atan2(s.b.y - s.a.y, s.b.x - s.a.x);
    const len = Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y);
    const L = Math.min(9 + s.w * 2.4, len * 0.6); // arrowhead length
    // stop the shaft short of the tip so the round cap doesn't poke through the head
    const end = s.t === "arrow" ? { x: s.b.x - Math.cos(ang) * L * 0.6, y: s.b.y - Math.sin(ang) * L * 0.6 } : s.b;
    ctx.beginPath(); ctx.moveTo(s.a.x, s.a.y); ctx.lineTo(end.x, end.y); ctx.stroke();
    if (s.t === "arrow" && len > 1) {
      ctx.setLineDash([]);
      ctx.fillStyle = s.c; ctx.lineWidth = Math.max(1, s.w * 0.6);
      ctx.beginPath();
      ctx.moveTo(s.b.x, s.b.y);
      ctx.lineTo(s.b.x - L * Math.cos(ang - 0.42), s.b.y - L * Math.sin(ang - 0.42));
      ctx.lineTo(s.b.x - L * Math.cos(ang + 0.42), s.b.y - L * Math.sin(ang + 0.42));
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (s.t === "rect" || s.t === "shape" || s.t === "ellipse") {
    if (s.rot) { const c = boxCenter(s); ctx.translate(c.x, c.y); ctx.rotate(s.rot); ctx.translate(-c.x, -c.y); }
    if (s.t !== "ellipse") drawKind(ctx, s);
    else {
      const x = Math.min(s.a.x, s.b.x), y = Math.min(s.a.y, s.b.y), w = Math.abs(s.b.x - s.a.x), h = Math.abs(s.b.y - s.a.y);
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      if (s.fill) { ctx.fillStyle = s.fill; ctx.fill(); }
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function renderAll(ctx: CanvasRenderingContext2D, shapes: Shape[], bg: Bg, w: number, h: number, onImg?: () => void, v: View = IDENTITY) {
  _onImg = onImg ?? null;
  drawBg(ctx, bg, w, h, v);
  // No area-erasers? draw straight onto the canvas.
  if (!shapes.some((s) => s.t === "erase")) {
    ctx.save(); ctx.translate(v.x, v.y); ctx.scale(v.z, v.z);
    for (const s of shapes) drawShape(ctx, s);
    ctx.restore();
    return;
  }
  // Area-erasers present: draw ink on a separate layer so erasing removes ink
  // but leaves the grid/background intact, then composite the layer on top.
  const scale = ctx.canvas.width / w; // device pixels per CSS pixel
  const layer = document.createElement("canvas");
  layer.width = ctx.canvas.width; layer.height = ctx.canvas.height;
  const l = layer.getContext("2d")!;
  l.setTransform(scale * v.z, 0, 0, scale * v.z, scale * v.x, scale * v.y);
  for (const s of shapes) {
    if (s.t === "erase") {
      l.save();
      l.globalCompositeOperation = "destination-out";
      l.lineCap = "round"; l.lineJoin = "round"; l.strokeStyle = "rgba(0,0,0,1)"; l.lineWidth = s.w;
      strokePts(l, s.pts);
      l.restore();
    } else drawShape(l, s);
  }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(layer, 0, 0); ctx.restore();
}
