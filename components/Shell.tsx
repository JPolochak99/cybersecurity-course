"use client";
import Link from "next/link"; import { usePathname } from "next/navigation"; import { useState } from "react";
import { Shield, Menu, X, Home, CheckCircle2 } from "lucide-react";
import { LESSONS } from "@/lib/course"; import { useProgress, STEP_IDS } from "./Progress";
export const STEPS = [{ href: "/", nav: "Home", id: "" }, ...LESSONS.map(l => ({ href: `/lesson/${l.slug}`, nav: l.nav, id: l.id })),
  { href: "/challenge", nav: "Cybersecurity Challenge", id: "challenge" }, { href: "/assessment", nav: "Final Assessment", id: "assessment" }];
export function Bar() { const { done } = useProgress(); const pct = Math.round(STEP_IDS.filter(i => done.includes(i)).length / STEP_IDS.length * 100);
  return <div><div className="barlabel"><span>Course progress</span><span>{pct}%</span></div><div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Course progress"><div style={{ width: pct + "%" }} /></div></div>; }
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(); const [open, setOpen] = useState(false); const { done } = useProgress();
  return <div className="shell">
    <a href="#main" className="skip">Skip to content</a>
    <header className="top"><Link href="/" className="brand"><Shield aria-hidden /> CyberSafe</Link>
      <button className="menubtn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? <X aria-hidden /> : <Menu aria-hidden />}<span className="sr">Menu</span></button></header>
    <nav id="nav" className={open ? "side open" : "side"} aria-label="Course">
      <ul>{STEPS.map(s => <li key={s.href}><Link href={s.href} onClick={() => setOpen(false)} aria-current={path === s.href ? "page" : undefined} className={path === s.href ? "on" : ""}>
        {s.href === "/" ? <Home aria-hidden size={16} /> : done.includes(s.id) ? <CheckCircle2 aria-hidden size={16} className="ok" /> : <span className="dot" aria-hidden />}{s.nav}</Link></li>)}</ul>
      <Bar /></nav>
    <main id="main">{children}</main></div>;
}
export function PrevNext() { const path = usePathname(); const i = STEPS.findIndex(s => s.href === path); const p = STEPS[i - 1], n = STEPS[i + 1];
  return <div className="pn">{p ? <Link className="btn ghost" href={p.href}>← {p.nav}</Link> : <span />}{n && <Link className="btn" href={n.href}>{n.nav} →</Link>}</div>; }
