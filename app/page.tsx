'use client'

import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { Download, Menu } from "lucide-react";
import { useEffect } from "react";

const navItems = ["Expertise", "Experience", "Work", "About"];
const mobileMenuItem = "min-h-11 px-3 text-white focus:bg-white/10 focus:text-white";

export default function Index() {
  const { data } = usePortfolioData();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal-entered");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -48px 0px" });

    document.querySelectorAll("#top .section-heading, #top .section article, #about h2, #contact h2")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#080b0a]/80 backdrop-blur-xl">
        <nav className="shell flex h-18 items-center justify-between" aria-label="Main navigation">
          <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid size-9 place-items-center rounded-full border border-[var(--gold)]/40 font-serif text-sm text-[var(--gold)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-black">AO</span>
            <span className="text-sm font-semibold tracking-wide text-white">Abiodun Odukaye</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>)}
          </div>
          <a href={data.personal.resume} target="_blank" rel="noreferrer" className="button-ghost hidden px-4 py-2.5 md:inline-flex">
            <Download className="size-4" aria-hidden="true" />
            Résumé
          </a>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger className="icon-link size-11 md:hidden" aria-label="Navigation menu">
              <Menu className="size-5" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={12} className="z-[60] w-56 border-white/15 bg-[#0d110f] md:hidden">
              {navItems.map((item) => (
                <DropdownMenuItem key={item} asChild className={mobileMenuItem}>
                  <a href={`#${item.toLowerCase()}`}>{item}</a>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem asChild className={mobileMenuItem}>
                <a href={data.personal.resume} target="_blank" rel="noreferrer">
                  <Download className="size-4 text-[var(--gold)]" aria-hidden="true" />
                  Résumé
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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
