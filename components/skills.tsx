import { BrainCircuit, Code2, GraduationCap, Workflow } from "lucide-react";
interface Skill { category: string; items: string[]; }
const icons = [BrainCircuit, Code2, Workflow, GraduationCap];

export function Skills({ skills }: { skills: Skill[] }) {
  return <section id="expertise" className="section border-b border-white/8"><div className="shell">
    <div className="section-heading"><div><p className="eyebrow">Core expertise</p><h2>Where technology<br />meets transformation.</h2></div><p>I combine deep technical delivery with almost two decades of experience helping people and organisations adopt new capabilities.</p></div>
    <div className="mt-16 grid border-l border-t border-white/10 md:grid-cols-2">{skills.map((skill, index) => { const Icon = icons[index] ?? BrainCircuit; return <article key={skill.category} className="group border-b border-r border-white/10 p-7 transition-colors hover:bg-white/[.025] md:p-10"><div className="flex items-start justify-between gap-5"><Icon className="size-7 text-[var(--gold)]" strokeWidth={1.4} /><span className="font-serif text-sm text-white/25">0{index + 1}</span></div><h3 className="mt-12 max-w-sm font-serif text-3xl leading-tight text-white">{skill.category}</h3><div className="mt-7 flex flex-wrap gap-x-4 gap-y-2 text-sm leading-6 text-[var(--text-muted)]">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></article>; })}</div>
  </div></section>;
}
