"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
export const STEP_IDS = ["intro","threats","accounts","safety","challenge","assessment"];
type Ctx = { done: string[]; best: number | null; ready: boolean; toggle: (id: string) => void; saveScore: (pct: number) => void; reset: () => void };
const C = createContext<Ctx>(null as never);
const KEY = "cyber-course-v1";
export const useProgress = () => useContext(C);
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [done, setD] = useState<string[]>([]); const [best, setBest] = useState<number | null>(null); const [ready, setReady] = useState(false);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); setD(s.done || []); setBest(s.best ?? null); } catch {} setReady(true); }, []);
  const persist = (d: string[], b: number | null) => { setD(d); setBest(b); try { localStorage.setItem(KEY, JSON.stringify({ done: d, best: b })); } catch {} };
  const toggle = (id: string) => persist(done.includes(id) ? done.filter(x => x !== id) : [...done, id], best);
  const saveScore = (pct: number) => { const b = Math.max(best ?? 0, pct); persist(pct >= 80 && !done.includes("assessment") ? [...done, "assessment"] : done, b); };
  const reset = () => persist([], null);
  return <C.Provider value={{ done, best, ready, toggle, saveScore, reset }}>{children}</C.Provider>;
}
