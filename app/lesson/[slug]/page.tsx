import { notFound } from "next/navigation"; import { LESSONS } from "@/lib/course"; import LessonView from "@/components/LessonView";
export const generateStaticParams = () => LESSONS.map(l => ({ slug: l.slug }));
export default function Page({ params }: { params: { slug: string } }) { const l = LESSONS.find(x => x.slug === params.slug); if (!l) notFound(); return <LessonView l={l} />; }
