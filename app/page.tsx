"use client";
import Link from "next/link"; import { ShieldCheck, Clock, Layers, Gauge, CheckCircle2 } from "lucide-react";
import { LESSONS } from "@/lib/course"; import { useProgress } from "@/components/Progress"; import { Bar, STEPS } from "@/components/Shell";
export default function Home() { const { done, best } = useProgress();
  const cards = [...LESSONS.map(l => ({ id: l.id, href: `/lesson/${l.slug}`, t: l.title, d: l.blurb })), { id: "challenge", href: "/challenge", t: "Interactive Cybersecurity Challenge", d: "Can You Spot the Threat? Practice with instant feedback." }, { id: "assessment", href: "/assessment", t: "Final Assessment", d: "10 questions. 80% to pass." }];
  const started = done.length > 0;
  return <>
    <section className="hero"><div><h1>Cybersecurity Fundamentals</h1><p className="sub">Learn to recognize threats. Protect your information. Stay safe online.</p>
      <p>Six short sections take you from the basics to real-world practice: spotting phishing, building strong passwords, and securing your browsing, finishing with a graded assessment.</p>
      <Link className="btn big" href={started ? STEPS.find(s => s.id && !done.includes(s.id))?.href || "/complete" : "/lesson/introduction"}>{started ? "Continue Learning" : "Start Learning"}</Link>
      <ul className="facts"><li><Gauge aria-hidden size={18} /> Beginner level</li><li><Clock aria-hidden size={18} /> 20–30 minutes</li><li><Layers aria-hidden size={18} /> 6 learning sections</li></ul></div>
      <svg viewBox="0 0 240 260" role="img" aria-label="Shield with a checkmark surrounded by network nodes" className="art"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#0e7490" /></linearGradient></defs>
        <circle cx="120" cy="130" r="110" fill="none" stroke="#22d3ee33" strokeDasharray="4 8" /><circle cx="120" cy="130" r="75" fill="none" stroke="#22d3ee22" />
        {[[30,90],[210,70],[200,200],[40,200],[120,15]].map(([x,y],i)=><g key={i}><line x1="120" y1="130" x2={x} y2={y} stroke="#22d3ee44" /><circle cx={x} cy={y} r="7" fill="#22d3ee" /></g>)}
        <path d="M120 60 L175 82 V130 C175 165 150 188 120 200 C90 188 65 165 65 130 V82 Z" fill="url(#g)" /><path d="M96 130 l18 18 l32 -36" stroke="#06121f" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></section>
    <section aria-labelledby="ov"><h2 id="ov">Course overview</h2><Bar />{best !== null && <p>Best assessment score: <strong>{best}%</strong></p>}
      <div className="grid">{cards.map(c => <Link key={c.id} href={c.href} className="card"><ShieldCheck aria-hidden className="ico" /><h3>{c.t}</h3><p>{c.d}</p><span className={done.includes(c.id) ? "pill ok" : "pill"}>{done.includes(c.id) ? <><CheckCircle2 size={14} aria-hidden /> Complete</> : "Not started"}</span></Link>)}</div></section></>; }
