import "./globals.css"; import type { Metadata } from "next"; import { ProgressProvider } from "@/components/Progress"; import Shell from "@/components/Shell";
export const metadata: Metadata = { title: "Cybersecurity Fundamentals: Protecting Yourself Online", description: "A beginner-friendly interactive cybersecurity course." };
export default function Root({ children }: { children: React.ReactNode }) { return <html lang="en"><body><ProgressProvider><Shell>{children}</Shell></ProgressProvider></body></html>; }
