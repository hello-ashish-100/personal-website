import Image from "next/image";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="top" className="border-b border-slate-800 bg-black">
      <div className="mx-auto grid min-h-[calc(100svh-73px)] max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase text-teal-300">
            {portfolio.role} - {portfolio.location}
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Building responsive product interfaces with React, Next.js, and
            TypeScript.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {portfolio.summary}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="rounded-md bg-white px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-teal-200"
            >
              View Projects
            </a>
            <a
              href={`mailto:${portfolio.email}`}
              className="rounded-md border border-slate-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-teal-300"
            >
              Contact Me
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-xl lg:max-w-none">
          <Image
            src="/web-developer-cartoon.png"
            alt="Cartoon illustration of a web developer coding"
            width={1024}
            height={1024}
            priority
            className="h-auto w-full rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}
