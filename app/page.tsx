import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { CodingProfiles } from "@/components/CodingProfiles";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Section } from "@/components/Section";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-slate-100">
      <Header />
      <main>
        <Hero />
        <Section id="about" eyebrow="Profile" title="About">
          <About />
        </Section>
        <Section id="experience" eyebrow="Work" title="Experience">
          <Experience />
        </Section>
        <Section id="projects" eyebrow="Builds" title="Projects">
          <Projects />
        </Section>
        <Section id="skills" eyebrow="Stack" title="Skills">
          <Skills />
        </Section>
        <Section id="coding-profiles" eyebrow="Practice" title="Coding Profiles">
          <CodingProfiles />
        </Section>
        <Section id="achievements" eyebrow="Proof" title="Achievements">
          <Achievements />
        </Section>
        <Section id="contact" eyebrow="Contact" title="Get in touch">
          <Contact />
        </Section>
      </main>
      <footer className="border-t border-slate-800 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Copyright 2026 Ashish Kumar</p>
          <p>Frontend Developer - React, Next.js, TypeScript</p>
        </div>
      </footer>
    </div>
  );
}
