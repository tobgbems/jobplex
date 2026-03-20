import Link from "next/link";
import employersData from "../../data/employers.json";
import jobsData from "../../data/jobs.json";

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

export default function EmployersPage() {
  const employers = Array.isArray(employersData) ? employersData : [];
  const jobs = Array.isArray(jobsData) ? jobsData : [];

  const jobsById = jobs.reduce((acc, j) => {
    acc[j.id] = j;
    return acc;
  }, {});

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#0A2342]">Employers</h1>
          <p className="mt-1 text-sm text-slate-600">
            Explore companies and view their open roles.
          </p>
        </div>
        <div className="text-sm font-semibold text-[#0A2342]">
          {employers.length} company(ies)
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {employers.map((e) => {
          const openJobs = Array.isArray(e.openRoles) ? e.openRoles : [];
          const openCount = openJobs.length;

          return (
            <article
              key={e.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#F5A623]/60"
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold"
                  style={{
                    background: e.logo?.bg || "#F5A623",
                    color: e.logo?.fg || "#0A2342",
                  }}
                  aria-hidden="true"
                >
                  {e.logo?.initials || getInitials(e.name)}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-base font-semibold text-[#0A2342]">
                    {e.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{e.industry}</p>
                  <p className="mt-1 text-xs text-slate-500">{e.location}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-700">
                {e.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-[#0A2342]">
                  {openCount} open role{openCount === 1 ? "" : "s"}
                </span>
                <Link
                  href={`/employers/${e.id}`}
                  className="rounded-xl bg-[#0A2342] px-3 py-2 text-sm font-semibold text-white hover:opacity-95"
                >
                  View Company
                </Link>
              </div>

              {openCount > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {openJobs.slice(0, 3).map((jobId) => {
                    const job = jobsById[jobId];
                    if (!job) return null;
                    return (
                      <span
                        key={`${e.id}-${jobId}`}
                        className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-[#0A2342]"
                        title={job.title}
                      >
                        {job.title.length > 18
                          ? `${job.title.slice(0, 18)}...`
                          : job.title}
                      </span>
                    );
                  })}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}

