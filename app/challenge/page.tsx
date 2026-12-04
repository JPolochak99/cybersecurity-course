"use client";
import { ExternalLink, CheckCircle2 } from "lucide-react"; import { GENIALLY_EMBED_URL } from "@/lib/config"; import { useProgress } from "@/components/Progress"; import { PrevNext } from "@/components/Shell";
export default function Challenge() { const { done, toggle } = useProgress(); const ok = GENIALLY_EMBED_URL.startsWith("http"); const d = done.includes("challenge");
  return <article><h1>Can You Spot the Threat?</h1><p className="lead">Complete the activity and review the immediate feedback after each question. Then mark this section complete.</p>
    {ok ? <><div className="vid tall"><iframe src={GENIALLY_EMBED_URL} title="Can You Spot the Threat? Genially activity" allowFullScreen /></div><p>Activity not showing? <a href={GENIALLY_EMBED_URL} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} aria-hidden /> Open it in a new tab</a>.</p></>
      : <div className="panel" role="status"><p>The Genially link has not been added yet. Set GENIALLY_EMBED_URL in lib/config.ts.</p></div>}
    <p><button className={"btn" + (d ? " ghost" : "")} onClick={() => toggle("challenge")}><CheckCircle2 size={18} aria-hidden /> {d ? "Completed (click to undo)" : "Mark as Complete"}</button></p><PrevNext /></article>; }
