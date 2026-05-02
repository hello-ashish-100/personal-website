import { portfolio } from "@/data/portfolio";

export function Achievements() {
  return (
    <ul className="grid gap-3">
      {portfolio.achievements.map((achievement) => (
        <li
          key={achievement}
          className="rounded-lg border border-slate-800 bg-zinc-950 p-4 text-sm font-medium leading-6 text-slate-300 shadow-sm shadow-black/40"
        >
          {achievement}
        </li>
      ))}
    </ul>
  );
}
