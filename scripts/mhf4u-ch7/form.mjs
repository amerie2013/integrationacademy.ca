// "Put it in the form" opener for chapter 7 worked solutions (owner's handwritten style, 2026-12-05):
// before Step 1, name the standard form the problem is turned into and show its general shape.
// A step string that starts with FORM is rendered as that opener (lessons: lib.mjs, worksheets: ws/build.mjs)
// and is not numbered; the remaining steps are numbered from 1.
export const FORM = "\u0001FORM\u0001";
export const form = (s) => FORM + s;
export const isForm = (s) => typeof s === "string" && s.startsWith(FORM);
export const splitForm = (steps) => ({ head: steps.filter(isForm).map((s) => s.slice(FORM.length)), rest: steps.filter((s) => !isForm(s)) });
