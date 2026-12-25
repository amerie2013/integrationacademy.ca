"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "../../../../lib/supabase";
import { SiteHeader } from "../../../../components/SiteHeader";
import { EqaoFigure } from "../../../../components/EqaoFigure";
import { EqaoFormulaSheet } from "../../../../components/EqaoFormulaSheet";
import { CalculatorPad } from "../../../../components/CalculatorPad";
import { EqaoAnswerInput, EqaoPrompt, EqaoReview } from "../../../../components/EqaoQuestion";
import { itemTypeLabel, strandMeta, toQuestion } from "../../../../lib/eqao";
import { Generated, Level, Seen, generateSet, markSeen, seenFromAttempts } from "../../../../lib/eqaoGen";
import { GradeResult, gradeAttempt, shuffle } from "../../../../lib/quiz";

type Phase = "loading" | "empty" | "playing" | "results";
type Tool = null | "calc" | "graph" | "formula";
const SET_SIZE = 10;
// the starter questions seeded before the new bank are too easy for their labels, so only later additions are used
const CUSTOM_SINCE = "2026-12-19";
const LEVELS: { id: Level; label: string }[] = [{ id: "mixed", label: "Mixed" }, { id: "easy", label: "Easy" }, { id: "medium", label: "Medium" }, { id: "hard", label: "Hard" }];

export default function EqaoPracticePage() {
  const params = useParams();
  const router = useRouter();
  const strand = params.strand as string;
  const meta = strandMeta(strand);

  const [phase, setPhase] = useState<Phase>("loading");
  const [questions, setQuestions] = useState<Generated[]>([]);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [result, setResult] = useState<GradeResult | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [tool, setTool] = useState<Tool>(null);
  const [level, setLevel] = useState<Level>("mixed");
  const seen = useRef<Seen>(new Map()); // question types already done, so new sets use different ones
  const custom = useRef<Generated[]>([]); // questions added by an admin in /teacher/eqao
  const startedAt = useRef(0);

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.push("/login");
      setUserId(session.user.id);
      if (!meta) return setPhase("empty");
      const [{ data: dbRows }, { data: past }] = await Promise.all([
        supabase.from("eqao_questions").select("*").eq("strand", meta.id).gte("created_at", CUSTOM_SINCE).limit(100),
        supabase.from("eqao_attempts").select("answers").eq("student_id", session.user.id).order("created_at", { ascending: false }).limit(60),
      ]);
      custom.current = (dbRows ?? []).map((r: any) => ({
        id: "db_" + r.id, templateId: "db_" + r.id, strand: r.strand, difficulty: r.difficulty, kind: r.kind, prompt: r.prompt,
        figure: r.figure ?? null, choices: r.choices ?? undefined, answer: r.answer,
        tolerance: r.tolerance ?? null, points: r.points ?? 1, feedback: r.feedback ?? null,
      })) as Generated[];
      seen.current = seenFromAttempts((past ?? []).reverse());
      const asked = new URLSearchParams(window.location.search).get("level") as Level | null;
      const start = LEVELS.some((l) => l.id === asked) ? asked! : "mixed";
      setLevel(start);
      const set = buildSet(start);
      if (set.length === 0) return setPhase("empty");
      setQuestions(set);
      startedAt.current = Date.now();
      setPhase("playing");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [strand]);

  /** Ten questions at the chosen level; up to two admin questions the student has not seen yet. */
  function buildSet(lv: Level): Generated[] {
    if (!meta) return [];
    const extra = shuffle(custom.current.filter((q) => !seen.current.has(q.templateId) && (lv === "mixed" || q.difficulty === lv))).slice(0, 2);
    return shuffle([...extra, ...generateSet(meta.id, SET_SIZE - extra.length, lv, seen.current)]);
  }

  const graded = useMemo(() => questions.map((q, i) => toQuestion(q, i)), [questions]);

  function setAns(id: string, v: any) {
    setAnswers((a) => ({ ...a, [id]: v }));
  }

  async function submit() {
    const g = gradeAttempt(graded, answers);
    setResult(g);
    setPhase("results");
    markSeen(seen.current, questions.map((q) => q.templateId));
    window.scrollTo({ top: 0 });
    if (userId) {
      await supabase.from("eqao_attempts").insert({
        student_id: userId, mode: "practice", strand: meta?.id ?? strand,
        answers: Object.fromEntries(questions.map((q) => [q.id, answers[q.id] ?? null])), // every id, so skipped questions count as seen
        score: g.score, max_score: g.maxScore, percent: g.percent,
        time_spent_seconds: Math.round((Date.now() - startedAt.current) / 1000),
        submitted_at: new Date().toISOString(),
      });
    }
  }

  function newSet(lv: Level = level) {
    setLevel(lv);
    setAnswers({});
    setResult(null);
    setQuestions(buildSet(lv));
    startedAt.current = Date.now();
    setPhase("playing");
    window.scrollTo({ top: 0 });
  }

  const panelW = tool === "graph" ? 700 : tool === "calc" ? 360 : tool === "formula" ? 380 : 0;
  return (
    <main style={{ minHeight: "100vh" }}>
      <SiteHeader />
      <div style={{ marginRight: panelW, transition: "margin-right .2s ease" }}>

      <div style={toolbar}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#475569" }}>
          <span style={{ fontWeight: 800, color: "#0f172a" }}>EQAO Practice</span>
          <span style={{ color: "#cbd5e1" }}>·</span>
          <span>{meta?.label ?? "Strand"}</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setTool((t) => (t === "calc" ? null : "calc"))} style={toolBtn(tool === "calc")}>Calculator</button>
          <button onClick={() => setTool((t) => (t === "graph" ? null : "graph"))} style={toolBtn(tool === "graph")}>Graphing</button>
          <button onClick={() => setTool((t) => (t === "formula" ? null : "formula"))} style={toolBtn(tool === "formula")}>Formula sheet</button>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}>
        {phase === "loading" && <p style={{ color: "#64748b" }}>Loading…</p>}

        {phase === "empty" && (
          <Card>
            <h1 style={h1}>{meta?.label ?? "Practice"}</h1>
            <p style={{ color: "#64748b", fontSize: 16 }}>No practice questions are available for this strand yet.</p>
            <button onClick={() => router.push("/eqao")} style={secondaryBtn}>← Back to EQAO prep</button>
          </Card>
        )}

        {phase === "playing" && (
          <>
            <div role="radiogroup" aria-label="Level" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {LEVELS.map((l) => <button key={l.id} role="radio" aria-checked={level === l.id} onClick={() => { if (l.id !== level) newSet(l.id); }} style={toolBtn(level === l.id)}>{l.label}</button>)}
            </div>
            {questions.map((q, i) => (
              <Card key={q.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontWeight: 800, color: "#1b7a44" }}>Question {i + 1} of {questions.length}</span>
                  <span style={{ color: "#94a3b8", fontWeight: 600, fontSize: 12 }}>
                    {itemTypeLabel(q)} · {q.difficulty}
                  </span>
                </div>
                <div style={{ fontSize: 17, marginBottom: 12 }}><EqaoPrompt prompt={q.prompt} /></div>
                <EqaoFigure figure={q.figure} />
                <EqaoAnswerInput q={q} value={answers[q.id]} onChange={(v) => setAns(q.id, v)} />
              </Card>
            ))}
            <button onClick={submit} style={primaryBtn}>Submit answers</button>
          </>
        )}

        {phase === "results" && result && (
          <>
            <Card>
              <h1 style={h1}>Practice results</h1>
              <div style={{ fontFamily: "Fraunces, serif", fontSize: 44, fontWeight: 700, color: "#1b7a44" }}>{result.percent}%</div>
              <div style={{ color: "#64748b", fontWeight: 600 }}>{result.score} / {result.maxScore} correct</div>
              <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
                <button onClick={() => newSet()} style={primaryBtn}>Try new questions</button>
                {level !== "hard" && <button onClick={() => newSet("hard")} style={secondaryBtn}>Try the hard level</button>}
                <button onClick={() => router.push("/eqao")} style={secondaryBtn}>Choose another strand</button>
              </div>
              <p style={{ fontSize: 13, color: "#94a3b8", marginTop: 12 }}>Each new set uses question types you have not seen yet, or the ones you saw longest ago with new numbers.</p>
            </Card>
            {questions.map((q, i) => {
              const r = result.perQuestion[q.id];
              return (
                <Card key={q.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <strong style={{ fontSize: 14 }}>Question {i + 1}</strong>
                    <span style={{ fontWeight: 700, fontSize: 13, color: r?.correct ? "#059669" : "#dc2626" }}>
                      {r?.correct ? "Correct" : "Incorrect"}
                    </span>
                  </div>
                  <div style={{ fontSize: 16, marginBottom: 10 }}><EqaoPrompt prompt={q.prompt} /></div>
                  <EqaoFigure figure={q.figure} />
                  <EqaoReview q={q} value={answers[q.id]} correct={!!r?.correct} />
                </Card>
              );
            })}
          </>
        )}
      </div>
      </div>

      {tool && (
        <div style={{ ...panel, width: panelW }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <strong style={{ fontSize: 15 }}>{tool === "calc" ? "Calculator" : tool === "graph" ? "Graphing calculator" : "Formula sheet"}</strong>
            <button onClick={() => setTool(null)} style={{ ...secondaryBtn, padding: "4px 10px" }}>✕</button>
          </div>
          {tool === "calc" && <CalculatorPad />}
          {tool === "graph" && <iframe title="Graphing calculator" src="/tools/graph?embed=1&panel=1" style={{ width: "100%", height: "calc(100% - 44px)", border: "1px solid #e2e8f0", borderRadius: 12 }} />}
          {tool === "formula" && <div style={{ overflowY: "auto", height: "calc(100% - 44px)" }}><EqaoFormulaSheet /></div>}
        </div>
      )}
    </main>
  );
}

// ── styles ───────────────────────────────────────────────────
function Card({ children }: { children: React.ReactNode }) {
  return <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 22 }}>{children}</div>;
}
const toolbar: React.CSSProperties = { position: "sticky", top: 0, zIndex: 30, background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "10px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 };
const toolBtn = (on: boolean): React.CSSProperties => ({ background: on ? "#0f172a" : "#fff", color: on ? "#fff" : "#334155", border: "1px solid #cbd5e1", borderRadius: 9, padding: "7px 12px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" });
const panel: React.CSSProperties = { position: "fixed", top: 0, right: 0, width: "min(420px, 92vw)", height: "100vh", background: "#fff", borderLeft: "1px solid #e2e8f0", boxShadow: "-12px 0 40px rgba(15,23,42,0.12)", padding: 18, zIndex: 60, overflow: "hidden" };
const h1: React.CSSProperties = { fontFamily: "Fraunces, serif", fontSize: 28, fontWeight: 700, margin: "0 0 8px" };
const primaryBtn: React.CSSProperties = { background: "#1b7a44", color: "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer" };
const secondaryBtn: React.CSSProperties = { background: "#fff", color: "#0f172a", border: "1px solid #cbd5e1", borderRadius: 10, padding: "12px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer" };
