// MPM2D chapter 5 — same self-study lesson format as MTH1W (5 examples · 5 checked practice · Q&A · explorers).
// Re-exports the MTH1W helpers; intro() is labelled with the MPM2D course code.
import { intro as baseIntro } from "../mth1w-ch2/lib.mjs";
export * from "../mth1w-ch2/lib.mjs";
export const intro = (o) => baseIntro({ course: "MPM2D", ...o });
/** answer that must be typed fully factored, e.g. fexpr("2(x+1)(x+3)") */
export const fexpr = (value) => ({ kind: "expr", value, factored: true });
/** every root of an equation, any order: roots(-3, 5); roots() = no real roots */
export const roots = (...value) => ({ kind: "roots", value });
/** rounded roots, accepted within tol: rootsT(0.01, 1.41, -1.41) */
export const rootsT = (tol, ...value) => ({ kind: "roots", value, tol });

/** Hard level (as in MHF4U): 2 worked challenges [title, question, steps[], conclusion, figure?] + 3 checked hard questions. */
export { hard } from "../mhf4u-ch1/lib.mjs";
