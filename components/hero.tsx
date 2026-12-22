import { ArrowDown, Github, Linkedin, MapPin } from "lucide-react";
import { ConversationDialog } from "@/components/conversation-dialog";

interface HeroProps { data: { name: string; title: string; location: string; phone: string; github: string; linkedin: string; heroDescription: string; }; }

export function Hero({ data }: HeroProps) {
  return (
    <section className="relative flex min-h-[94svh] items-center overflow-hidden border-b border-white/8 pt-24">
      <div className="hero-glow" aria-hidden="true" />
      <div className="absolute inset-y-0 right-[9%] hidden w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />
      <div className="shell relative grid w-full gap-14 py-20 lg:grid-cols-[1fr_320px] lg:items-end">
        <div className="hero-intro max-w-4xl">
          <p className="eyebrow mb-7">AI engineering · Enterprise learning · {data.location}</p>
          <h1 className="font-serif text-[clamp(4rem,10vw,8.5rem)] leading-[.82] tracking-[-.055em] text-white">Building intelligence<br /><span className="text-[var(--gold)]">with purpose.</span></h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--text-soft)] md:text-xl">{data.heroDescription}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="button-primary">Explore selected work</a>
            <ConversationDialog name={data.name} phone={data.phone} />
          </div>
        </div>
        <aside className="border-l border-white/10 pl-7 lg:pb-2" aria-label="Profile details">
          <p className="text-sm uppercase tracking-[.18em] text-[var(--gold)]">Currently</p>
          <p className="mt-3 text-lg leading-7 text-white">AI Fullstack Solutions Engineer<br />& Senior Training Consultant</p>
          <div className="mt-8 flex items-center gap-2 text-sm text-[var(--text-muted)]"><MapPin className="size-4 text-[var(--gold)]" /> {data.location}</div>
          <div className="mt-6 flex gap-3"><a className="icon-link" href={data.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="size-4" /></a><a className="icon-link" href={data.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="size-4" /></a><a className="icon-link" href="#expertise" aria-label="Scroll to expertise"><ArrowDown className="size-4" /></a></div>
        </aside>
      </div>
    </section>
  );
}
