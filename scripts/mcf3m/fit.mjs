// MCF3M (English and French): widen a figure's viewBox so no label (axis numbers, end-point coordinates…) is cut at the edge.
const wid = (t) => [...t].reduce((s, c) => s + (/[ilj.,;:'!|()\s]/.test(c) ? 0.32 : /[mwMW—]/.test(c) ? 0.87 : /[A-Z]/.test(c) ? 0.7 : 0.57), 0);
export function fitSvg(svg) {
  const vb = svg.match(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/); if (!vb) return svg;
  const [x0, y0, w, h] = vb.slice(1).map(Number); let L = 0, R = 0;
  for (const m of svg.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) {
    if (/transform/.test(m[1])) continue;
    const g = (k, d) => m[1].match(new RegExp(`\\b${k}="([^"]*)"`))?.[1] ?? d;
    const x = +g("x", 0), fs = parseFloat(g("font-size", 12)), t = m[2].replace(/<[^>]+>/g, "").replace(/&#?\w+;/g, "x"), W = wid(t) * fs * (/bold|[6-9]00/.test(g("font-weight", "")) ? 1.06 : 1), an = g("text-anchor", "start");
    const a = an === "middle" ? x - W / 2 : an === "end" ? x - W : x;
    L = Math.max(L, x0 - a); R = Math.max(R, a + W - x0 - w);
  }
  if (L < 0.5 && R < 0.5) return svg;
  L = L < 0.5 ? 0 : Math.ceil(L + 5); R = R < 0.5 ? 0 : Math.ceil(R + 5);
  const end = svg.indexOf(">", svg.indexOf("<svg")), W2 = w + L + R;
  const head = svg.slice(0, end + 1).replace(vb[0], `viewBox="${x0 - L} ${y0} ${W2} ${h}"`).replace(/(\swidth=")([\d.]+)"/, (_, k, v) => `${k}${Math.round((v * W2) / w)}"`);
  return `${head}<rect x="${x0 - L}" y="${y0}" width="${W2}" height="${h}" fill="#fff"/>${svg.slice(end + 1)}`;
}
/** same data with every <svg>…</svg> fitted */
export const fitAll = (o) => typeof o === "string" ? (o.includes("<svg") ? o.replace(/<svg[\s\S]*?<\/svg>/g, fitSvg) : o) : Array.isArray(o) ? o.map(fitAll) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fitAll(v)])) : o;
