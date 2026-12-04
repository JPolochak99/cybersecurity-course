"use client";
import Link from "next/link"; import { PartyPopper } from "lucide-react"; import { LESSONS } from "@/lib/course"; import { useProgress, STEP_IDS } from "@/components/Progress";
export default function Complete() { const { done, best, ready, reset } = useProgress(); const all = STEP_IDS.every(i => done.includes(i));
  if (!ready) return <p>Loading…</p>;
  if (!all) return <article><h1>Course completion</h1><p>Finish all lessons, the challenge, and pass the final assessment (80%) to see this screen.</p><p>Completed: {done.length} of {STEP_IDS.length}</p><Link className="btn" href="/">Back to course overview</Link></article>;
  return <article><h1><PartyPopper aria-hidden /> Congratulations, you finished the course!</h1><p className="lead">You completed all six sections. This is a learning-project completion screen, not an official certification.</p>
    <p className="score">Final assessment, best score: {best}%</p><section className="panel"><h2>Topics covered</h2><ul>{LESSONS.map(l => <li key={l.slug}><strong>{l.nav}:</strong> {l.summary}</li>)}<li><strong>Challenge:</strong> Spotting threats in realistic scenarios.</li></ul></section>
    <Link className="btn" href="/lesson/introduction">Review lessons</Link> <Link className="btn ghost" href="/assessment">Retake final assessment</Link> <button className="btn ghost" onClick={reset}>Reset all progress</button></article>; }
