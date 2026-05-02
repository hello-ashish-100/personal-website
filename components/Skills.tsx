import { portfolio } from "@/data/portfolio";

export function Skills() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {portfolio.skills.map((group) => (
        <div
          key={group.title}
          className="rounded-lg border border-slate-800 bg-zinc-950 p-5 shadow-sm shadow-black/40"
        >
          <h3 className="text-base font-semibold text-white">
            {group.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-md bg-teal-950 px-2.5 py-1 text-xs font-semibold text-teal-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
