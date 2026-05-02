import { portfolio } from "@/data/portfolio";

export function About() {
  return (
    <div className="grid gap-5">
      <p className="text-base leading-8 text-slate-300">{portfolio.summary}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-zinc-950 p-5 shadow-sm shadow-black/40">
          <p className="text-sm font-semibold uppercase text-slate-400">
            Education
          </p>
          <h3 className="mt-3 text-lg font-semibold text-white">
            {portfolio.education.school}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {portfolio.education.degree} - {portfolio.education.score}
          </p>
          <p className="mt-1 text-sm font-semibold text-teal-300">
            {portfolio.education.period}
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-zinc-950 p-5 shadow-sm shadow-black/40">
          <p className="text-sm font-semibold uppercase text-slate-400">
            Competitive Programming
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Codeforces max rating of 1456, CodeChef 3-star rating, and
            350+ LeetCode problems solved.
          </p>
        </div>
      </div>
    </div>
  );
}
