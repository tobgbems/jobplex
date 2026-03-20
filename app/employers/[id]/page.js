import Link from "next/link";
import { notFound } from "next/navigation";
import employersData from "../../../data/employers.json";
import jobsData from "../../../data/jobs.json";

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

export default async function EmployerDetailPage({ params }) {
  const resolvedParams = await params;
  const rawId = decodeURIComponent(String(resolvedParams?.id ?? "")).trim();
  const employerId = rawId;

  // Allow both our sample IDs (`emp-1`) and friendlier URLs (`employer-1`)
  const employerFromAlt =
    rawId.startsWith("employer-")
      ? `emp-${rawId.replace("employer-", "")}`
      : null;
  const employerFromShort =
    rawId.startsWith("employer")
      ? "emp-" + rawId.replace("employer", "")
      : null;

  const employers = Array.isArray(employersData) ? employersData : [];
  const jobs = Array.isArray(jobsData) ? jobsData : [];

  const employer =
    employers.find((e) => e.id === employerId) ||
    (employerFromAlt
      ? employers.find((e) => e.id === employerFromAlt)
      : null) ||
    (employerFromShort
      ? employers.find((e) => e.id === employerFromShort)
      : null);

  if (!employer) notFound();

  // Build a lookup map for open roles -> job details.
  const jobsById = jobs.reduce((acc, j) => {
    acc[j.id] = j;
    return acc;
  }, {});

  const openRoleIds = Array.isArray(employer.openRoles)
    ? employer.openRoles
    : [];

  const openJobs = openRoleIds.map((jobId) => jobsById[jobId]).filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <Link
        href="/employers"
        className="inline-flex text-sm font-semibold text-[#0A2342] hover:text-[#F5A623]"
      >
        ← Back to Employers
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-3 lg:items-start">
        <section className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-sm font-bold"
                  style={{
                    background: employer.logo?.bg || "#F5A623",
                    color: employer.logo?.fg || "#0A2342",
                  }}
                  aria-hidden="true"
                >
                  {employer.logo?.initials || getInitials(employer.name)}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-[#0A2342]">
                    {employer.name}
                  </h1>
                  <p className="mt-2 text-sm text-slate-600">
                    {employer.industry} • {employer.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:items-end">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-[#0A2342]">
                  {openRoleIds.length} open role{openRoleIds.length === 1 ? "" : "s"}
                </span>
                <a
                  href={employer.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0A2342] hover:border-[#F5A623]"
                >
                  Visit Website
                </a>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-700">
              {employer.description}
            </p>

            <div className="mt-7">
              <h2 className="text-lg font-semibold text-[#0A2342]">
                Open Roles
              </h2>

              {openJobs.length === 0 ? (
                <p className="mt-3 text-sm text-slate-600">
                  No open roles listed for this company yet.
                </p>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {openJobs.map((job) => (
                    <article
                      key={job.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold text-[#0A2342]">
                            {job.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600">
                            {job.location}
                          </p>
                        </div>
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-[#0A2342]">
                          {job.category}
                        </span>
                      </div>

                      <div className="mt-3 text-sm text-slate-600">
                        {job.salary}
                      </div>
                      <div className="mt-1 text-xs text-slate-500">
                        Posted: {job.postedDate}
                      </div>

                      <div className="mt-4">
                        <Link
                          href={`/jobs/${job.id}`}
                          className="inline-flex w-full items-center justify-center rounded-xl bg-[#0A2342] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
                        >
                          View Job
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <aside className="lg:col-span-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-[#0A2342]">At a glance</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Industry</span>
                <span className="font-semibold text-[#0A2342]">
                  {employer.industry}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Location</span>
                <span className="font-semibold text-[#0A2342]">
                  {employer.location}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Open roles</span>
                <span className="font-semibold text-[#0A2342]">
                  {openRoleIds.length}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-[#0A2342] p-4 text-white">
              <p className="text-sm font-semibold">Tip</p>
              <p className="mt-1 text-sm text-white/85">
                Click a role to see the full job description and requirements.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

