import { ExternalLink } from "lucide-react";
interface ExperienceItem { company: string; website: string; position: string; duration: string; type: string; tools: string[]; responsibilities: string[]; }

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  return <section id="experience" className="section border-b border-white/8"><div className="shell">
    <div className="section-heading"><div><p className="eyebrow">Professional journey</p><h2>Two disciplines.<br />One clear vision.</h2></div><p>Building intelligent products while developing the people who turn ambitious strategy into practical outcomes.</p></div>
    <div className="mt-16 border-t border-white/10">{experience.map((exp, index) => <article key={exp.company} className="grid gap-7 border-b border-white/10 py-10 lg:grid-cols-[90px_1.1fr_1fr] lg:py-14"><span className="font-serif text-sm text-[var(--gold)]">0{index + 1}</span><div><p className="text-sm uppercase tracking-[.16em] text-[var(--text-muted)]">{exp.duration} · {exp.type}</p><h3 className="mt-4 font-serif text-3xl leading-tight text-white md:text-4xl">{exp.position}</h3><a href={exp.website} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-base text-[var(--gold)] hover:text-white">{exp.company}<ExternalLink className="size-4" /></a><div className="mt-7 flex flex-wrap gap-2">{exp.tools.slice(0, 6).map((tool) => <span className="pill" key={tool}>{tool}</span>)}</div></div><ul className="space-y-4 text-[15px] leading-6 text-[var(--text-soft)]">{exp.responsibilities.slice(0, 4).map((item) => <li key={item} className="flex gap-4"><span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--gold)]" />{item}</li>)}</ul></article>)}</div>
  </div></section>;
}
