"use client";
import { useState } from "react"; import { CheckCircle2, Video } from "lucide-react";
import { Lesson, Check } from "@/lib/course"; import { VIDEO_URLS } from "@/lib/config"; import { useProgress } from "./Progress"; import { PrevNext } from "./Shell";
export function Quiz({ c }: { c: Check }) { const [s, setS] = useState<number | null>(null);
  return <fieldset className="panel"><legend>Knowledge check</legend><p>{c.q}</p>{c.options.map((o, i) => <button key={i} className={"opt" + (s === i ? (i === c.answer ? " right" : " wrong") : "")} aria-pressed={s === i} onClick={() => setS(i)}>{o}</button>)}
    <div aria-live="polite">{s !== null && <p className="fb">{s === c.answer ? "Correct. " : "Not quite. "}{c.why}</p>}</div></fieldset>; }
function Strength() { const [v, setV] = useState(""); const n = [v.length >= 14, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length; const label = !v ? "Type to test" : n >= 4 ? "Strong" : n >= 2 ? "Fair" : "Weak";
  return <section className="panel"><h2>Password strength demo</h2><label htmlFor="pw">Try a practice password (never use a real one; nothing leaves this page)</label><br /><input id="pw" className="field" type="text" autoComplete="off" value={v} onChange={e => setV(e.target.value)} />
    <div className="bar" aria-hidden><div style={{ width: v ? n * 25 + "%" : "0%" }} /></div><p aria-live="polite">Strength: <strong>{label}</strong>. Length 14+, mixed case, numbers, and symbols all help.</p></section>; }
export default function LessonView({ l }: { l: Lesson }) { const { done, toggle } = useProgress(); const v = VIDEO_URLS[l.slug]; const isDone = done.includes(l.id);
  return <article><h1>{l.title}</h1><p className="lead">{l.intro}</p>
    {l.objectives && <section className="panel"><h2>Learning objectives</h2><p>By the end of this course you will be able to:</p><ol>{l.objectives.map(o => <li key={o}>{o}</li>)}</ol></section>}
    {l.sections.map(s => <details key={s.h} className="panel" open={l.sections.length < 3}><summary>{s.h}</summary><p>{s.p}</p>{s.example && <p className="ex"><strong>Example:</strong> {s.example}</p>}</details>)}
    {l.slug === "accounts" && <Strength />}
    <section className="panel"><h2>Video</h2>{v ? <div className="vid"><iframe src={v} title={`${l.title} video`} allowFullScreen /></div> : <div className="vph"><Video aria-hidden /> Video placeholder: add a verified CISA or IBM Technology video URL in lib/config.ts.</div>}<p><strong>Written summary:</strong> {l.summary}</p></section>
    <Quiz c={l.check} />
    <button className={"btn" + (isDone ? " ghost" : "")} aria-pressed={isDone} onClick={() => toggle(l.id)}><CheckCircle2 aria-hidden size={18} /> {isDone ? "Completed (click to undo)" : "Mark as Complete"}</button>
    <PrevNext /></article>; }
