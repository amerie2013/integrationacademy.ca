// MCF3M-FR — format des leçons (même que scripts/mcf3m/lib.mjs) avec tous les libellés fixes en français.
import { html, widget } from "../mth1w-ch2/lib.mjs";
import { intro as frIntro, hard as frHard } from "../mcr3u-fr/chrome.mjs";
export * from "../mcf3m/lib.mjs";
export { ex, pr, qa, watchOut, section, keyIdea, examples, practice, wrapUp } from "../mcr3u-fr/chrome.mjs";

export const intro = (o) => { const b = frIntro(o); return { ...b, html: b.html.replace("MCR3U (Ontario)", "MCF3M (Ontario)") }; };

/** Niveau difficile (MCF3M) : 2 défis résolus et 5 questions vérifiées. */
export function hard(items, qs) {
  if (qs.length !== 5) throw new Error(`hard(): need 5 hard practice questions, got ${qs.length}`);
  const [h, w] = frHard(items, qs.slice(0, 3));
  return [h, { ...w, props: { ...w.props, questions: qs } }];
}
