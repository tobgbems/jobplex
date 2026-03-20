import Link from "next/link";
import seekersData from "../../data/seekers.json";

function getInitials(name) {
  const parts = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return parts
    .slice(0, 2)
    .map((p) => p.slice(0, 1).toUpperCase())
    .join("");
}

export default function SeekersPage() {
  const seekers = Array.isArray(seekersData) ? seekersData : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#0A2342]">Seekers</h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse public profiles and view detailed experience.
          </p>
        </div>
        <div className="text-sm font-semibold text-[#0A2342]">
          {seekers.length} seeker(s)
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {seekers.map((s) => (
          <article
            key={s.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#F5A623]/60"
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold"
                style={{ background: "#0A2342", color: "#F5A623" }}
                aria-hidden="true"
              >
                {getInitials(s.name)}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-[#0A2342]">
                  {s.name}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{s.title}</p>
                <p className="mt-1 text-xs text-slate-500">{s.location}</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap gap-2">
                {Array.isArray(s.skills) &&
                  s.skills.slice(0, 5).map((skill) => (
                    <span
                      key={`${s.id}-${skill}`}
                      className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-[#0A2342]"
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            </div>

            <div className="mt-5">
              <Link
                href={`/seekers/${s.id}`}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#0A2342] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                View Profile
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


