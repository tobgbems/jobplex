import Link from "next/link";
import { notFound } from "next/navigation";
import jobsData from "../../../data/jobs.json";
import employersData from "../../../data/employers.json";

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

export default async function JobDetailPage({ params }) {
  const resolvedParams = await params;
  const jobId = decodeURIComponent(String(resolvedParams?.id ?? "")).trim();
  const jobs = Array.isArray(jobsData) ? jobsData : [];
  const employers = Array.isArray(employersData) ? employersData : [];

  const job = jobs.find((j) => j.id === jobId);
  if (!job) notFound();

  const employer = employers.find((e) => e.id === job.employerId);
  if (!employer) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2342] hover:text-[#F5A623]"
          >
            ← Back to Jobs
          </Link>
          <h1 className="mt-3 text-3xl font-bold text-[#0A2342]">
            {job.title}
          </h1>
          <p className="mt-2 text-slate-600">
            {job.company} • {job.location}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-[#0A2342]">
            {job.category}
          </span>
          <div className="text-right">
            <div className="text-sm text-[#0A2342] font-semibold">
              {job.salary}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Posted: {job.postedDate} • {job.type}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-[#0A2342]">
              Job Description
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              {job.description}
            </p>

            <div className="mt-6">
              <h3 className="text-base font-semibold text-[#0A2342]">
                Requirements
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {job.requirements.map((req, idx) => (
                  <li key={`${job.id}-req-${idx}`} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5A623]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-[#0A2342]">
              Company
            </h2>

            <div className="mt-4 flex items-start gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold"
                style={{
                  background: employer.logo?.bg || "#F5A623",
                  color: employer.logo?.fg || "#0A2342",
                }}
                aria-hidden="true"
              >
                {employer.logo?.initials || getInitials(employer.name)}
              </div>

              <div>
                <div className="text-sm font-semibold text-[#0A2342]">
                  {employer.name}
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  {employer.industry}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {employer.location}
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-700">
              {employer.description}
            </p>

            <div className="mt-5 flex flex-col gap-2">
              <Link
                href={`/employers/${employer.id}`}
                className="rounded-xl bg-[#0A2342] px-4 py-3 text-center text-sm font-semibold text-white hover:opacity-95"
              >
                View Company
              </Link>
              <a
                href={employer.website}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-[#0A2342] hover:border-[#F5A623]"
              >
                Visit Website
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

