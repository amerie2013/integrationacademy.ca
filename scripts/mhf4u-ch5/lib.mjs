// MHF4U chapter 5 — same self-study lesson format as chapters 1-3 (5 examples · 5 checked practice · Q&A · explorers),
// plus a required hard-level part in every lesson: 2 hard worked problems (solutions folded) and a 3-question hard
// practice set. Shares chapter 7's lesson helpers: a step made with form() is shown as the "put it in the form" opener.
export * from "../mhf4u-ch7/lib.mjs";
/** curve pieces of a rational function, split at its vertical asymptotes so no false vertical joins appear */
export const rat = (f, poles, view, color = "violet") => {
  const cuts = [view.xmin, ...poles.filter((p) => p > view.xmin && p < view.xmax).sort((a, b) => a - b), view.xmax];
  return cuts.slice(0, -1).map((a, i) => ({ f, a: i === 0 ? a : a + 0.004, b: i === cuts.length - 2 ? cuts[i + 1] : cuts[i + 1] - 0.004, color }));
};
