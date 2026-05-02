import { portfolio } from "@/data/portfolio";

export function Experience() {
  return (
    <div className="grid gap-5">
      {portfolio.experience.map((item) => (
        <article
          key={`${item.company}-${item.role}-${item.period}`}
          className="rounded-lg border border-slate-800 bg-zinc-950 p-5 shadow-sm shadow-black/40 sm:p-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white">
                {item.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-400">
                {item.company} - {item.location}
              </p>
            </div>
            <p className="text-sm font-semibold text-teal-300">{item.period}</p>
          </div>
          <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-300">
            {item.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
