import { ExternalLink, Github, LockKeyhole } from "lucide-react";
import Image from "next/image";
interface ProjectItem { title: string; challenge: string; solution: string; implementation: string; tools: string[]; repository: string; image: string; demo: string; }
const isLink = (value: string) => value.startsWith("http");

export function Projects({ projects }: { projects: ProjectItem[] }) {
  return <section id="work" className="section border-b border-white/8"><div className="shell">
    <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Systems designed<br />for real-world impact.</h2></div><p>A selection of AI products spanning learning analytics, financial intelligence, clean energy, service delivery, and workflow automation.</p></div>
    <div className="mt-16 grid gap-6 lg:grid-cols-2">{projects.map((project, index) => <article key={project.title} className={`project-card ${index === 0 || index === 3 ? "lg:col-span-2" : ""}`}>
      {!project.image.includes("placeholder") ? <div className="relative min-h-64 overflow-hidden bg-[#111613] lg:min-h-80"><Image src={project.image} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-[#0d110f] via-transparent to-transparent" /></div> : <div className="project-visual min-h-48"><span>0{index + 1}</span><div className="orb" /></div>}
      <div className="p-7 md:p-9"><p className="text-xs uppercase tracking-[.18em] text-[var(--gold)]">Case study · 0{index + 1}</p><h3 className="mt-4 max-w-2xl font-serif text-3xl leading-tight text-white md:text-4xl">{project.title}</h3><p className="mt-5 max-w-3xl text-[15px] leading-7 text-[var(--text-soft)] line-clamp-4">{project.solution}</p><div className="mt-7 flex flex-wrap gap-2">{project.tools.slice(0, 6).map((tool) => <span className="pill" key={tool}>{tool}</span>)}</div><div className="mt-8 flex flex-wrap gap-5 border-t border-white/8 pt-6 text-sm font-medium">{isLink(project.repository) ? <a className="project-link" href={project.repository} target="_blank" rel="noreferrer"><Github className="size-4" /> View source</a> : <span className="flex items-center gap-2 text-white/35"><LockKeyhole className="size-4" /> Private repository</span>}{isLink(project.demo) && <a className="project-link" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink className="size-4" /> Live project</a>}</div></div>
    </article>)}</div>
  </div></section>;
}
