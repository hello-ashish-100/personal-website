import { portfolio } from "@/data/portfolio";

const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Profiles", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-black/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-md bg-white text-sm font-semibold text-black">
            AK
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">
            {portfolio.name}
          </span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-400 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={portfolio.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-slate-700 px-3 py-2 text-sm font-semibold text-white transition hover:border-teal-300"
        >
          Resume
        </a>
      </div>
    </header>
  );
}
