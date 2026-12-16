// MFM2P Hard level: shared helpers. The live MFM2P lessons are single HTML blocks from the old seed
// (scripts/seed-mfm2p.mjs + mfm2p-lessons.mjs, which must NOT be re-run: a full seed deletes lessons).
// The Hard level is therefore added as two extra blocks by scripts/mfm2p-hard/publish.mjs:
//   1. the "🔴 Hard level" HTML block (2 worked challenges with figures, folded solutions)
//   2. a practice widget titled "Hard-level practice" (3 auto-checked questions)
export { hard } from "../mhf4u-ch1/lib.mjs";
export { q, num, frac, expr, choice } from "../mth1w-ch2/lib.mjs";
export { plane } from "../mth1w-ch4/figs4.mjs";
export { fig, polygon, rightTri, rect, prism, triPrism, cylinder, cone, pyramid, sphere } from "../mth1w-ch5/figs5.mjs";
export const S = String.raw;
/** round to 2 decimals, as a string without trailing zeros */
export const r2 = (v) => String(Math.round(v * 100) / 100);
/** money: always 2 decimals */
export const m2 = (v) => (Math.round(v * 100) / 100).toFixed(2);
/** factored-form expression answer */
export const factored = (value) => ({ kind: "expr", value, factored: true });
