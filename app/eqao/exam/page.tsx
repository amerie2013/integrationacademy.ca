"use client";

// Simulated EQAO Grade 9 Assessment of Mathematics.
// Structure follows the EQAO Framework: Sessions A and B (about 60 minutes each),
// two stages per session, 54 questions (50 scored + 4 unscored field-test), a
// fixed number of questions per strand, and Stage 2 routed by Stage 1 results.
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import { SiteHeader } from "../../../components/SiteHeader";
import { EqaoFigure } from "../../../components/EqaoFigure";
import { EqaoFormulaSheet } from "../../../components/EqaoFormulaSheet";
import { CalculatorPad } from "../../../components/CalculatorPad";
import { EqaoAnswerInput, EqaoPrompt, EqaoReview, isAnswered } from "../../../components/EqaoQuestion";
import { itemTypeLabel, strandMeta, toQuestion, STRANDS } from "../../../lib/eqao";
import { ExamQuestion, Seen, estimateLevel, generateStage, markSeen, seenFromAttempts } from "../../../lib/eqaoGen";
import { gradeAttempt, isCorrect } from "../../../lib/quiz";

type Phase = "loading" | "intro" | "playing" | "between" | "results";
type Tool = null | "calc" | "graph" | "formula";
type Mode = "standard" | "challenge";
type Answers = Record<string, any>;
/** Everything needed to continue after a refresh or a lost connection. */
type Saved = { phase: "playing" | "between"; mode: Mode; minutes: number; sIdx: number; stage: 1 | 2; stageQs: ExamQuestion[]; allQs: ExamQuestion[]; answers: Answers; flags: string[]; at: number; left: number; spent: number };

const SESSIONS = ["A", "B"] as const;
const LEVEL_LABEL = ["Below Level 1", "Much below the provincial standard", "Approaching the provincial standard", "At the provincial standard", "Above the provincial standard"];
const usedIds = (qs: ExamQuestion[]) => new Set(qs.map((q) => q.templateId));

export default function EqaoExamPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("loading");
  const [userId, setUserId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("standard");
  const [minutes, setMinutes] = useState(60);
  const [saved, setSaved] = useState<Saved | null>(null);

  const [sIdx, setSIdx] = useState(0);
  const [stage, setStage] = useState<1 | 2>(1);
  const [stageQs, setStageQs] = useState<ExamQuestion[]>([]);
  const [allQs, setAllQs] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [flags, setFlags] = useState<string[]>([]);
  const [at, setAt] = useState(0); // index in the stage; stageQs.length = the review page
  const [left, setLeft] = useState(0);
  const [tool, setTool] = useState<Tool>(null);
  const [marker, setMarker] = useState<null | "highlight" | "line">(null);
  const [zoom, setZoom] = useState(1);
  const [saveError, setSaveError] = useState(false);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const seen = useRef<Seen>(new Map());
  const spent = useRef(0); // seconds used in finished sessions
  const deadline = useRef(0);
  const key = userId ? `eqao-exam-${userId}` : "";

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.push("/login");
      const uid = session.user.id;
      setUserId(uid);
      const { data } = await supabase.from("eqao_attempts").select("answers").eq("student_id", uid).order("created_at", { ascending: false }).limit(60);
      seen.current = seenFromAttempts((data ?? []).reverse());
      try { const raw = localStorage.getItem(`eqao-exam-${uid}`); if (raw) setSaved(JSON.parse(raw)); } catch { /* storage unavailable */ }
      setPhase("intro");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // countdown against a fixed end time, so it stays right in a background tab
  useEffect(() => {
    if (phase !== "playing") return;
    const t = setInterval(() => setLeft(Math.max(0, Math.round((deadline.current - Date.now()) / 1000))), 1000);
    return () => clearInterval(t);
  }, [phase, sIdx]);
  useEffect(() => {
    if (phase === "playing" && left === 0 && deadline.current && Date.now() >= deadline.current) finishSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, phase]);

  // keep the test on this device until it is finished
  useEffect(() => {
    if (!key || (phase !== "playing" && phase !== "between")) return;
    const s: Saved = { phase, mode, minutes, sIdx, stage, stageQs, allQs, answers, flags, at, left, spent: spent.current };
    try { localStorage.setItem(key, JSON.stringify(s)); } catch { /* storage unavailable */ }
  }, [key, phase, mode, minutes, sIdx, stage, stageQs, allQs, answers, flags, at, left]);

  function openStage(st: 1 | 2, before: ExamQuestion[], module: Parameters<typeof generateStage>[1]) {
    const qs = generateStage(st, module, usedIds(before), seen.current);
    setStage(st); setStageQs(qs); setAllQs([...before, ...qs]); setAt(0); setMarker(null);
    window.scrollTo({ top: 0 });
  }
  function beginSession(i: number, before: ExamQuestion[]) {
    setSIdx(i);
    deadline.current = Date.now() + minutes * 60000;
    setLeft(minutes * 60);
    openStage(1, before, mode === "challenge" ? "challenge" : "medium");
    setPhase("playing");
  }
  function startExam() {
    setAnswers({}); setFlags([]); setSaved(null); setSaveError(false); setOnlyWrong(false);
    spent.current = 0;
    beginSession(0, []);
  }
  function resume(s: Saved) {
    setMode(s.mode); setMinutes(s.minutes); setSIdx(s.sIdx); setStage(s.stage); setStageQs(s.stageQs); setAllQs(s.allQs);
    setAnswers(s.answers); setFlags(s.flags); setAt(s.at); setLeft(s.left);
    spent.current = s.spent;
    deadline.current = Date.now() + s.left * 1000;
    setSaved(null);
    setPhase(s.phase);
  }
  function submitStage() {
    if (stage === 2) return finishSession();
    const scored = stageQs.filter((q) => !q.field); // field-test questions never affect routing
    const g = gradeAttempt(scored.map(toQuestion), answers);
    openStage(2, allQs, mode === "challenge" ? "challenge" : g.percent >= 55 ? "higher" : "lower");
  }
  function finishSession() {
    spent.current += Math.max(0, minutes * 60 - Math.max(0, Math.round((deadline.current - Date.now()) / 1000)));
    deadline.current = 0;
    setTool(null); setMarker(null);
    window.scrollTo({ top: 0 });
    // time ran out in Stage 1: Stage 2 still counts, as unanswered questions
    const qs = stage === 1 ? [...allQs, ...generateStage(2, mode === "challenge" ? "challenge" : "lower", usedIds(allQs), seen.current)] : allQs;
    setAllQs(qs);
    if (sIdx === 0) setPhase("between");
    else { setPhase("results"); save(qs); }
  }
  async function save(qs = allQs) {
    if (!userId) return;
    const r = report(qs, answers);
    const full = Object.fromEntries(qs.map((q) => [q.id, answers[q.id] ?? null])); // every id, so unanswered questions also count as seen
    const { error } = await supabase.from("eqao_attempts").insert({
      student_id: userId, mode: mode === "challenge" ? "challenge" : "simulation", answers: full,
      score: r.score, max_score: r.max, percent: r.percent, level: r.level,
      time_spent_seconds: spent.current, submitted_at: new Date().toISOString(),
    });
    setSaveError(!!error);
    if (!error) { try { localStorage.removeItem(key); } catch { /* storage unavailable */ } markSeen(seen.current, qs.map((q) => q.templateId)); }
  }

  const q = stageQs[at];
  const open = stageQs.filter((x) => !isAnswered(x, answers[x.id]));
  const panelW = tool === "graph" ? 620 : tool ? 360 : 0;
  const r = phase === "results" ? report(allQs, answers) : null;

  return (
    <main style={{ minHeight: "100vh" }}>
      <style>{`::highlight(eqao){background:#fde047}@media(min-width:1000px){.eqao-main{margin-right:var(--eqao-panel)}}`}</style>
      {phase !== "playing" && <SiteHeader />}
      <div className="eqao-main" style={{ "--eqao-panel": `${panelW}px` } as React.CSSProperties}>
        {phase === "playing" && (
          <div style={toolbar}>
            <div style={{ fontSize: 14, color: "#cbd5e1" }}><strong style={{ color: "#fff" }}>Session {SESSIONS[sIdx]}</strong> · Stage {stage}{mode === "challenge" ? " · Challenge" : ""}</div>
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              <ToolBtn on={tool === "calc"} onClick={() => setTool(tool === "calc" ? null : "calc")}>Calculator</ToolBtn>
              <ToolBtn on={tool === "graph"} onClick={() => setTool(tool === "graph" ? null : "graph")}>Graphing</ToolBtn>
              <ToolBtn on={tool === "formula"} onClick={() => setTool(tool === "formula" ? null : "formula")}>Formula sheet</ToolBtn>
              <ToolBtn on={marker === "highlight"} onClick={() => setMarker(marker === "highlight" ? null : "highlight")}>Highlighter</ToolBtn>
              <ToolBtn on={marker === "line"} onClick={() => setMarker(marker === "line" ? null : "line")}>Draw line</ToolBtn>
              <ToolBtn label="Zoom out" onClick={() => setZoom(Math.max(0.8, zoom - 0.1))}>A−</ToolBtn>
              <ToolBtn label="Zoom in" onClick={() => setZoom(Math.min(1.6, zoom + 0.1))}>A+</ToolBtn>
              <span role="timer" style={{ background: left < 300 ? "#dc2626" : "#334155", color: "#fff", fontWeight: 700, padding: "8px 12px", borderRadius: 8, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>{fmt(left)}</span>
            </div>
          </div>
        )}

        <div style={{ maxWidth: 860, margin: "0 auto", padding: "24px 20px 60px", display: "flex", flexDirection: "column", gap: 16 }}>
          {phase === "loading" && <p style={{ color: "#64748b" }}>Loading…</p>}

          {phase === "intro" && (
            <>
              {saved && (
                <Card>
                  <strong style={{ fontSize: 17 }}>You have an unfinished test</strong>
                  <p style={{ color: "#475569", margin: "6px 0 14px" }}>
                    Session {SESSIONS[saved.sIdx]}{saved.phase === "playing" ? `, Stage ${saved.stage}, with ${fmt(saved.left)} left on the clock.` : " is finished. Session B is next."}
                  </p>
                  <button onClick={() => resume(saved)} style={primaryBtn}>Continue the test</button>
                </Card>
              )}
              <Card>
                <h1 style={h1}>EQAO Grade 9 Math: practice assessment</h1>
                <p style={{ color: "#475569", fontSize: 16, lineHeight: 1.6, margin: "0 0 10px" }}>This practice test has the same structure as the real one.</p>
                <ul style={{ color: "#334155", fontSize: 15, lineHeight: 1.8, margin: "0 0 18px", paddingLeft: 20, listStyle: "disc" }}>
                  <li>54 questions in two sessions, A and B. Each session has two stages.</li>
                  <li>50 questions count toward the result. Four are unscored trial questions, and you are not told which ones until the end.</li>
                  <li>Number 10, Algebra 18, Data 8, Geometry and Measurement 8, Financial Literacy 6.</li>
                  <li>You can move back and forth, change answers and flag questions within a stage. Once you submit a stage, you cannot go back to it.</li>
                  <li>Question types: single and multiple selection, drop-down menu, drag and drop, and typed answers.</li>
                </ul>
                <h2 style={h2}>Choose a test</h2>
                <div role="radiogroup" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
                  <Pick on={mode === "standard"} onClick={() => setMode("standard")} title="Standard">Like the real test. Stage 2 becomes easier or harder depending on how Stage 1 went.</Pick>
                  <Pick on={mode === "challenge"} onClick={() => setMode("challenge")} title="Challenge">Almost every question is at the hardest level. For students aiming for Level 4.</Pick>
                </div>
                <label style={{ display: "block", margin: "18px 0", fontSize: 15, color: "#334155", fontWeight: 600 }}>
                  Time per session{" "}
                  <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} style={{ marginLeft: 8, padding: "8px 10px", borderRadius: 8, border: "1px solid #94a3b8", fontSize: 15, fontFamily: "inherit" }}>
                    <option value={60}>60 minutes (as designed)</option>
                    <option value={90}>90 minutes (extra time)</option>
                    <option value={120}>120 minutes (double time)</option>
                  </select>
                </label>
                <button onClick={startExam} style={saved ? secondaryBtn : primaryBtn}>{saved ? "Start a new test instead" : "Begin Session A"}</button>
              </Card>
            </>
          )}

          {phase === "playing" && (
            <>
              <nav aria-label="Questions" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {stageQs.map((x, i) => {
                  const done = isAnswered(x, answers[x.id]), flag = flags.includes(x.id);
                  return (
                    <button key={x.id} onClick={() => setAt(i)} aria-current={i === at} aria-label={`Question ${i + 1}${done ? ", answered" : ", not answered"}${flag ? ", flagged" : ""}`}
                      style={{ position: "relative", width: 38, height: 38, borderRadius: 8, border: i === at ? "3px solid #0f172a" : "1px solid #94a3b8", background: done ? "#1b7a44" : "#fff", color: done ? "#fff" : "#0f172a", fontWeight: 700, fontSize: 14, fontFamily: "inherit", cursor: "pointer" }}>
                      {i + 1}{flag && <span aria-hidden style={{ position: "absolute", top: -5, right: -5, width: 14, height: 14, borderRadius: 99, background: "#f59e0b", border: "2px solid #fff" }} />}
                    </button>
                  );
                })}
                <button onClick={() => setAt(stageQs.length)} aria-current={at === stageQs.length} style={{ height: 38, padding: "0 14px", borderRadius: 8, border: at === stageQs.length ? "3px solid #0f172a" : "1px solid #94a3b8", background: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "inherit", cursor: "pointer", color: "#0f172a" }}>Review</button>
              </nav>

              {q ? (
                <>
                  <Card>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <strong style={{ fontSize: 16 }}>Question {at + 1} of {stageQs.length}</strong>
                      <button aria-pressed={flags.includes(q.id)} onClick={() => setFlags((f) => (f.includes(q.id) ? f.filter((x) => x !== q.id) : [...f, q.id]))} style={{ ...secondaryBtn, padding: "7px 12px", fontSize: 14, background: flags.includes(q.id) ? "#fef3c7" : "#fff" }}>{flags.includes(q.id) ? "Flagged" : "Flag for review"}</button>
                    </div>
                    <Markable key={q.id} tool={marker} zoom={zoom}>
                      <div style={{ fontSize: 17, lineHeight: 1.65, marginBottom: 14, color: "#0f172a" }}><EqaoPrompt prompt={q.prompt} /></div>
                      <EqaoFigure figure={q.figure} />
                      <EqaoAnswerInput q={q} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />
                    </Markable>
                  </Card>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <button disabled={at === 0} onClick={() => setAt(at - 1)} style={{ ...secondaryBtn, opacity: at === 0 ? 0.4 : 1 }}>← Back</button>
                    <button onClick={() => setAt(at + 1)} style={primaryBtn}>{at === stageQs.length - 1 ? "Review stage" : "Next →"}</button>
                  </div>
                </>
              ) : (
                <Card>
                  <h1 style={h1}>Review Stage {stage}</h1>
                  <p style={{ color: "#475569", fontSize: 16, margin: "0 0 8px" }}>
                    {open.length ? `${open.length} question${open.length > 1 ? "s are" : " is"} not fully answered: ${open.map((x) => stageQs.indexOf(x) + 1).join(", ")}.` : "Every question has an answer."}
                    {stageQs.some((x) => flags.includes(x.id)) && ` Flagged: ${stageQs.map((x, i) => (flags.includes(x.id) ? i + 1 : 0)).filter(Boolean).join(", ")}.`}
                  </p>
                  <p style={{ color: "#475569", fontSize: 15, margin: "0 0 18px" }}>After you submit, you cannot return to these questions.</p>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <button onClick={() => setAt(open.length ? stageQs.indexOf(open[0]) : 0)} style={secondaryBtn}>{open.length ? "Go to an unanswered question" : "Check my answers"}</button>
                    <button onClick={submitStage} style={primaryBtn}>{stage === 1 ? "Submit Stage 1" : `Submit and finish Session ${SESSIONS[sIdx]}`}</button>
                  </div>
                </Card>
              )}
            </>
          )}

          {phase === "between" && (
            <Card>
              <h1 style={h1}>Session A is complete</h1>
              <p style={{ color: "#475569", fontSize: 16, lineHeight: 1.6, margin: "0 0 18px" }}>Take a break if you need one. You can also close this page and do Session B later on this device. Session B has 27 questions and a new {minutes}-minute timer.</p>
              <button onClick={() => beginSession(1, allQs)} style={primaryBtn}>Begin Session B</button>
            </Card>
          )}

          {r && (
            <>
              {saveError && <Card><strong style={{ color: "#b91c1c" }}>Your result was not saved.</strong> Check your internet connection. <button onClick={() => save()} style={{ ...secondaryBtn, marginLeft: 10, padding: "8px 14px" }}>Try again</button></Card>}
              <Card>
                <div style={{ fontSize: 14, color: "#64748b", fontWeight: 600 }}>{mode === "challenge" ? "Challenge test" : "Standard test"} result</div>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: 46, fontWeight: 700, color: r.level >= 3 ? "#1b7a44" : "#b45309", margin: "4px 0" }}>{r.level ? `Level ${r.level}` : "Below Level 1"}</div>
                <div style={{ fontWeight: 600, color: "#334155" }}>{r.level ? LEVEL_LABEL[r.level] : "Much more practice is needed on the basics"}</div>
                <div style={{ display: "flex", gap: 4, margin: "18px 0 6px" }} aria-hidden>
                  {[1, 2, 3, 4].map((l) => (
                    <div key={l} style={{ flex: 1 }}>
                      <div style={{ position: "relative", height: 14, borderRadius: 4, background: l >= 3 ? "#bfe3cd" : "#e2e8f0" }}>
                        {r.level === l && <span style={{ position: "absolute", top: -4, left: `calc(${r.within * 92}% - 3px)`, width: 22, height: 22, borderRadius: 99, background: "#0f172a", border: "3px solid #fff", boxSizing: "border-box" }} />}
                      </div>
                      <div style={{ fontSize: 13, color: "#475569", marginTop: 8, textAlign: "center" }}>Level {l}</div>
                    </div>
                  ))}
                </div>
                <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.6, margin: "14px 0 0" }}>
                  {r.score} of {r.max} scored questions correct ({r.percent}%). The level is an estimate: it gives more credit for harder questions, as EQAO does, but EQAO&apos;s exact cut-offs are not public.
                </p>
                <h2 style={h2}>By strand</h2>
                {r.strands.map((s) => (
                  <div key={s.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 4 }}><span style={{ fontWeight: 600, color: "#334155" }}>{s.label}</span><span style={{ color: "#475569" }}>{s.correct} of {s.total}</span></div>
                    <div style={{ background: "#e2e8f0", borderRadius: 4, height: 8, overflow: "hidden" }}><div style={{ width: `${(100 * s.correct) / s.total}%`, height: "100%", background: "#1b7a44" }} /></div>
                  </div>
                ))}
                <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
                  <button onClick={() => { setPhase("intro"); window.scrollTo({ top: 0 }); }} style={primaryBtn}>Take another test</button>
                  <button onClick={() => router.push("/eqao")} style={secondaryBtn}>Back to EQAO prep</button>
                </div>
              </Card>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <h2 style={{ ...h2, margin: 0 }}>Solutions</h2>
                <label style={{ fontSize: 15, color: "#334155" }}><input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} /> Show only the ones I missed</label>
              </div>
              {allQs.map((x, i) => {
                const ok = isCorrect(toQuestion(x, i), answers[x.id]);
                if (onlyWrong && ok) return null;
                return (
                  <Card key={x.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 8, fontSize: 14 }}>
                      <span><strong>Question {i + 1}</strong><span style={{ color: "#64748b" }}> · {strandMeta(x.strand)?.label} · {itemTypeLabel(x)} · {x.difficulty}{x.field ? " · trial question, not scored" : ""}</span></span>
                      <strong style={{ color: ok ? "#047857" : "#b91c1c" }}>{ok ? "Correct" : "Incorrect"}</strong>
                    </div>
                    <div style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 10 }}><EqaoPrompt prompt={x.prompt} /></div>
                    <EqaoFigure figure={x.figure} />
                    {(x.kind === "multiple_choice" || x.kind === "multiple_select") && <ol style={{ listStyle: "upper-alpha", margin: "0 0 12px", paddingLeft: 26, lineHeight: 1.9, color: "#334155" }}>{x.choices.map((c: any) => <li key={c.id}><EqaoPrompt prompt={c.text} /></li>)}</ol>}
                    <EqaoReview q={x} value={answers[x.id]} correct={ok} />
                  </Card>
                );
              })}
            </>
          )}
        </div>
      </div>

      {tool && phase === "playing" && (
        <div style={{ ...panel, width: `min(${panelW}px, 100vw)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <strong>{tool === "calc" ? "Calculator" : tool === "graph" ? "Graphing calculator" : "Formula sheet"}</strong>
            <button aria-label="Close" onClick={() => setTool(null)} style={{ ...secondaryBtn, padding: "4px 10px" }}>✕</button>
          </div>
          {tool === "calc" && <CalculatorPad />}
          {tool === "graph" && <iframe title="Graphing calculator" src="/tools/graph?embed=1&panel=1" style={{ width: "100%", height: "calc(100% - 44px)", border: "1px solid #e2e8f0", borderRadius: 12 }} />}
          {tool === "formula" && <div style={{ overflowY: "auto", height: "calc(100% - 44px)" }}><EqaoFormulaSheet /></div>}
        </div>
      )}
    </main>
  );
}

function report(qs: ExamQuestion[], answers: Answers) {
  const scored = qs.filter((q) => !q.field);
  const g = gradeAttempt(scored.map(toQuestion), answers);
  const ok = (q: ExamQuestion) => !!g.perQuestion[q.id]?.correct;
  const est = estimateLevel(scored.map((q) => ({ difficulty: q.difficulty, correct: ok(q) })));
  return {
    score: g.score, max: g.maxScore, percent: g.percent, level: est.level, within: est.within,
    strands: STRANDS.map((s) => { const x = scored.filter((q) => q.strand === s.id); return { id: s.id, label: s.label, total: x.length, correct: x.filter(ok).length }; }).filter((s) => s.total),
  };
}

/** Question area with the highlighter (select text) and the line tool (drag). Marks belong to one question. */
function Markable({ tool, zoom, children }: { tool: null | "highlight" | "line"; zoom: number; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const ranges = useRef<Range[]>([]);
  const [lines, setLines] = useState<number[][]>([]);
  const [cur, setCur] = useState<number[] | null>(null);
  const paint = useCallback(() => {
    const css = CSS as any, H = (window as any).Highlight;
    if (H && css.highlights) css.highlights.set("eqao", new H(...ranges.current));
  }, []);
  useEffect(() => () => { (CSS as any).highlights?.delete("eqao"); }, []);
  const pos = (e: React.PointerEvent) => { const b = box.current!.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const marked = lines.length > 0 || tool != null;
  return (
    <>
      {marked && (
        <div style={{ fontSize: 13, color: "#475569", marginBottom: 8 }}>
          {tool === "highlight" ? "Select text to highlight it. " : tool === "line" ? "Drag to draw a line. Turn the tool off to answer. " : ""}
          <button onClick={() => { ranges.current = []; setLines([]); paint(); }} style={{ background: "none", border: "none", color: "#1b7a44", fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "inherit", textDecoration: "underline" }}>Clear marks</button>
        </div>
      )}
      <div ref={box} style={{ position: "relative" }} onPointerUp={() => {
        if (tool !== "highlight") return;
        const s = window.getSelection();
        if (s && !s.isCollapsed && box.current?.contains(s.anchorNode) && box.current.contains(s.focusNode)) { ranges.current.push(s.getRangeAt(0).cloneRange()); s.removeAllRanges(); paint(); }
      }}>
        <div style={{ zoom }}>{children}</div>
        <svg aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: tool === "line" ? "auto" : "none", touchAction: "none", cursor: "crosshair" }}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); const p = pos(e); setCur([...p, ...p]); }}
          onPointerMove={(e) => { if (cur) setCur([cur[0], cur[1], ...pos(e)]); }}
          onPointerUp={() => { if (cur && Math.hypot(cur[2] - cur[0], cur[3] - cur[1]) > 5) setLines([...lines, cur]); setCur(null); }}>
          {[...lines, ...(cur ? [cur] : [])].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="#dc2626" strokeWidth={2.5} />)}
        </svg>
      </div>
    </>
  );
}

function Pick({ on, onClick, title, children }: { on: boolean; onClick: () => void; title: string; children: React.ReactNode }) {
  return (
    <button role="radio" aria-checked={on} onClick={onClick} style={{ textAlign: "left", background: on ? "#e7f6ec" : "#fff", border: `2px solid ${on ? "#1b7a44" : "#cbd5e1"}`, borderRadius: 12, padding: 16, cursor: "pointer", fontFamily: "inherit", color: "#0f172a" }}>
      <strong style={{ fontSize: 17, display: "block", marginBottom: 4 }}>{title}</strong>
      <span style={{ fontSize: 14, lineHeight: 1.5, color: "#475569" }}>{children}</span>
    </button>
  );
}
function ToolBtn({ on = false, onClick, label, children }: { on?: boolean; onClick: () => void; label?: string; children: React.ReactNode }) {
  return <button onClick={onClick} aria-label={label} aria-pressed={on} style={{ background: on ? "#fff" : "transparent", color: on ? "#0f172a" : "#fff", border: "1px solid #64748b", borderRadius: 8, padding: "7px 10px", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>{children}</button>;
}
function Card({ children }: { children: React.ReactNode }) {
  return <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 22 }}>{children}</div>;
}
function fmt(s: number) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
const toolbar: React.CSSProperties = { position: "sticky", top: 0, zIndex: 30, background: "#0f172a", padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 };
const panel: React.CSSProperties = { position: "fixed", top: 0, right: 0, height: "100vh", boxSizing: "border-box", background: "#fff", borderLeft: "1px solid #e2e8f0", boxShadow: "-12px 0 40px rgba(15,23,42,0.12)", padding: 18, zIndex: 60, overflow: "hidden" };
const h1: React.CSSProperties = { fontFamily: "Fraunces, serif", fontSize: 28, fontWeight: 700, margin: "0 0 8px" };
const h2: React.CSSProperties = { fontFamily: "Fraunces, serif", fontSize: 20, fontWeight: 700, margin: "22px 0 12px" };
const primaryBtn: React.CSSProperties = { background: "#1b7a44", color: "#fff", border: "1px solid #1b7a44", borderRadius: 10, padding: "12px 22px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" };
const secondaryBtn: React.CSSProperties = { background: "#fff", color: "#0f172a", border: "1px solid #94a3b8", borderRadius: 10, padding: "12px 22px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" };
