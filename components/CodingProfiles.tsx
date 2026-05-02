import { portfolio } from "@/data/portfolio";

function PlatformIcon({ platform }: { platform: string }) {
  if (platform === "LeetCode") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-7">
        <path
          d="M27.5 8 13 22.5a6.8 6.8 0 0 0 0 9.6L25.1 44"
          fill="none"
          stroke="#f59e0b"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5"
        />
        <path
          d="m28 8 8 8M19 25h20"
          fill="none"
          stroke="#e5e7eb"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5"
        />
      </svg>
    );
  }

  if (platform === "Codeforces") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-7">
        <rect x="9" y="21" width="7" height="18" rx="2" fill="#3b82f6" />
        <rect x="20.5" y="12" width="7" height="27" rx="2" fill="#facc15" />
        <rect x="32" y="17" width="7" height="22" rx="2" fill="#ef4444" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-7">
      <path
        d="M12 22c1.4-8 7.8-13 15-13 4.8 0 8.8 2.1 11.5 5.6"
        fill="none"
        stroke="#a16207"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M10 22h28v10c0 5-4 9-9 9H19c-5 0-9-4-9-9V22Z"
        fill="#f5deb3"
        stroke="#e5e7eb"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M18 29h12M20 35h8"
        fill="none"
        stroke="#18181b"
        strokeLinecap="round"
        strokeWidth="3"
      />
    </svg>
  );
}

export function CodingProfiles() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {portfolio.codingProfiles.map((profile) => {
        const content = (
          <>
            <div className="flex size-12 items-center justify-center rounded-md bg-slate-900 ring-1 ring-slate-700">
              <PlatformIcon platform={profile.platform} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">
              {profile.platform}
            </h3>
            <p className="mt-3 text-sm font-semibold text-teal-300">
              {profile.metric}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {profile.detail}
            </p>
          </>
        );

        if (profile.href) {
          return (
            <a
              key={profile.platform}
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 bg-zinc-950 p-5 shadow-sm shadow-black/40 transition hover:border-teal-300"
            >
              {content}
            </a>
          );
        }

        return (
          <article
            key={profile.platform}
            className="rounded-lg border border-slate-800 bg-zinc-950 p-5 shadow-sm shadow-black/40"
          >
            {content}
          </article>
        );
      })}
    </div>
  );
}
