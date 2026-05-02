import { portfolio } from "@/data/portfolio";

export function Projects() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {portfolio.projects.map((project) => (
        <article
          key={project.name}
          className="rounded-lg border border-slate-800 bg-zinc-950 p-5 shadow-sm shadow-black/40 sm:p-6"
        >
          <h3 className="text-xl font-semibold text-white">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-md border border-slate-700 px-3 py-2 text-sm font-semibold text-white transition hover:border-teal-300 hover:text-teal-200"
          >
            View Live
          </a>
        </article>
      ))}
    </div>
  );
}
