"use client";
import { useState } from "react"; import Link from "next/link"; import { QUIZ } from "@/lib/course"; import { useProgress } from "@/components/Progress";
export default function Assessment() { const { best, saveScore } = useProgress(); const [i, setI] = useState(0); const [sel, setSel] = useState<number | null>(null); const [sub, setSub] = useState(false); const [score, setScore] = useState(0); const [fin, setFin] = useState(false); const q = QUIZ[i];
  const submit = () => { setSub(true); if (sel === q.answer) setScore(score + 1); };
  const next = () => { if (i + 1 === QUIZ.length) { saveScore(Math.round(score / QUIZ.length * 100)); setFin(true); } else { setI(i + 1); setSel(null); setSub(false); } };
  const retake = () => { setI(0); setSel(null); setSub(false); setScore(0); setFin(false); };
  if (fin) { const pct = Math.round(score / QUIZ.length * 100), pass = pct >= 80;
    return <article><h1>Your results</h1><div className="panel" aria-live="polite"><p className="score">{score} / {QUIZ.length} correct ({pct}%)</p><p>{pass ? "Excellent work. You passed and showed solid cybersecurity fundamentals." : pct >= 60 ? "Good effort. Review the lessons and try again to reach 80%." : "Keep going. Revisit the lessons, then retake the assessment."}</p><p>Highest score: {best}%</p>
      <button className="btn" onClick={retake}>Retake assessment</button> {pass && <Link className="btn ghost" href="/complete">View course completion</Link>}</div></article>; }
  return <article><h1>Final Assessment</h1><p>Question {i + 1} of {QUIZ.length}. Score 80% or higher to pass.{best !== null && ` Highest score so far: ${best}%.`}</p>
    <div className="bar" role="progressbar" aria-valuenow={i + (sub ? 1 : 0)} aria-valuemin={0} aria-valuemax={QUIZ.length} aria-label="Assessment progress"><div style={{ width: (i + (sub ? 1 : 0)) / QUIZ.length * 100 + "%" }} /></div>
    <fieldset className="panel"><legend>{q.q}</legend>{q.options.map((o, k) => <button key={k} disabled={sub} aria-pressed={sel === k} className={"opt" + (sub ? (k === q.answer ? " right" : sel === k ? " wrong" : "") : sel === k ? " pick" : "")} onClick={() => setSel(k)}>{String.fromCharCode(65 + k)}. {o}</button>)}
      <div aria-live="polite">{sub && <p className="fb">{sel === q.answer ? "Correct. " : "Incorrect. "}{q.why}</p>}</div>
      {!sub ? <button className="btn" disabled={sel === null} onClick={submit}>Submit answer</button> : <button className="btn" onClick={next}>{i + 1 === QUIZ.length ? "See results" : "Next question"}</button>}</fieldset></article>; }
