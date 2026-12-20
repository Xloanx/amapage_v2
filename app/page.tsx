'use client'

import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { Download } from "lucide-react";

const navItems = ["Expertise", "Experience", "Work", "About"];

export default function Index() {
  const { data } = usePortfolioData();
  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#080b0a]/80 backdrop-blur-xl">
        <nav className="shell flex h-18 items-center justify-between" aria-label="Main navigation">
          <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid size-9 place-items-center rounded-full border border-[var(--gold)]/40 font-serif text-sm text-[var(--gold)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-black">AO</span>
            <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">Abiodun Odukaye</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>)}
          </div>
          <a href={data.personal.resume} target="_blank" rel="noreferrer" className="button-ghost px-4 py-2.5"><Download className="size-4" /><span className="hidden sm:inline">Résumé</span></a>
        </nav>
      </header>
      <main id="top">
        <Hero data={data.personal} />
        <Skills skills={data.skills} />
        <Experience experience={data.experience} />
        <Projects projects={data.projects} />
        <About about={data.about} />
        <Contact data={data.personal} />
      </main>
      <Footer data={data.personal} />
    </div>
  );
}
