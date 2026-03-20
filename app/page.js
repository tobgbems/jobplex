import jobsData from "../data/jobs.json";
import JobSearchBar from "./components/JobSearchBar";
import Link from "next/link";

const jobs = jobsData || [];

function sortByPostedDateDesc(a, b) {
  // postedDate is stored as an ISO-like string (YYYY-MM-DD)
  return String(b.postedDate).localeCompare(String(a.postedDate));
}

const featuredJobs = [...jobs].sort(sortByPostedDateDesc).slice(0, 6);

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="bg-[#0A2342] text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-white/90">
                <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
                Public job board, no login required
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                Find your next role with JobPlex
              </h1>
              <p className="mt-4 text-white/85">
                Browse jobs from top employers and explore public seeker
                profiles with skills and experience.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/jobs"
                  className="rounded-lg bg-[#F5A623] px-4 py-2 text-sm font-semibold text-[#0A2342] hover:opacity-95"
                >
                  Browse Jobs
                </Link>
                <Link
                  href="/employers"
                  className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5"
                >
                  Explore Employers
                </Link>
              </div>
            </div>

            <div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-sm font-semibold text-white/90">
                  Search jobs
                </div>
                <div className="mt-3">
                  {/* Client component handles typing + navigation */}
                  <JobSearchBar />
                </div>
                <div className="mt-3 text-xs text-white/70">
                  Tip: try “React”, “Remote”, or a city.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-[#0A2342]">
              Featured Jobs
            </h2>
            <p className="mt-1 text-slate-600">
              New roles across tech, finance, healthcare, design, and
              marketing.
            </p>
          </div>
          <Link
            href="/jobs"
            className="hidden text-sm font-semibold text-[#0A2342] hover:text-[#F5A623] md:inline"
          >
            View all →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredJobs.map((job) => (
            <article
              key={job.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#F5A623]/60"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#0A2342]">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {job.company}
                  </p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-[#0A2342]">
                  {job.category}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#F5A623]" />
                  <span>{job.location}</span>
                </div>
                <div className="text-slate-600">{job.salary}</div>
                <div className="text-slate-500">Posted: {job.postedDate}</div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <Link
                  href={`/jobs/${job.id}`}
                  className="rounded-lg bg-[#0A2342] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
                >
                  View Job
                </Link>
                <Link
                  href={`/employers/${job.employerId}`}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#0A2342] hover:border-[#F5A623]"
                >
                  View Company
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
