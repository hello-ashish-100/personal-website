import { portfolio } from "@/data/portfolio";

export function Contact() {
  return (
    <div className="rounded-lg border border-slate-800 bg-zinc-950 p-6 text-white shadow-sm shadow-black/40 sm:p-8">
      <h3 className="text-2xl font-semibold">Let&apos;s build something useful.</h3>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
        I am open to frontend opportunities where I can work on polished,
        scalable product experiences with React, Next.js, and TypeScript.
      </p>
      <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
        <a
          href={`mailto:${portfolio.email}`}
          className="rounded-md bg-white px-4 py-3 font-semibold text-black transition hover:bg-teal-200"
        >
          {portfolio.email}
        </a>
        <a
          href={`tel:${portfolio.phone.replace(/[^+\d]/g, "")}`}
          className="rounded-md border border-white/20 px-4 py-3 font-semibold text-white transition hover:border-white"
        >
          {portfolio.phone}
        </a>
        <a
          href={portfolio.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-white/20 px-4 py-3 font-semibold text-white transition hover:border-white"
        >
          LinkedIn
        </a>
        <a
          href={portfolio.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-white/20 px-4 py-3 font-semibold text-white transition hover:border-white"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
