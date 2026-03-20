import Link from "next/link";
import jobsData from "../../data/jobs.json";
import JobsFilters from "../components/JobsFilters";

function normalizeParam(value) {
  if (!value) return "";
  return String(value);
}

export default function JobsPage({ searchParams }) {
  const searchTerm = normalizeParam(searchParams?.search).trim();
  const selectedCategory = normalizeParam(searchParams?.category);
  const selectedLocation = normalizeParam(searchParams?.location);

  const categories = Array.from(new Set(jobsData.map((j) => j.category))).sort();
  const locations = Array.from(new Set(jobsData.map((j) => j.location))).sort();

  const filteredJobs = jobsData.filter((job) => {
    if (selectedCategory && job.category !== selectedCategory) return false;
    if (selectedLocation && job.location !== selectedLocation) return false;

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const haystack = `${job.title} ${job.company} ${job.location} ${job.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#0A2342]">Jobs</h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse opportunities from all industries. {filteredJobs.length} result(s).
          </p>
          {searchTerm ? (
            <p className="mt-2 text-xs text-slate-500">
              Searching for: <span className="font-medium">{searchTerm}</span>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
        <JobsFilters
          categories={categories}
          locations={locations}
          selectedCategory={selectedCategory}
          selectedLocation={selectedLocation}
          searchTerm={searchTerm}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <article
            key={job.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#F5A623]/60"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0A2342]">{job.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{job.company}</p>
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

            <div className="mt-5 flex flex-col gap-2">
              <Link
                href={`/jobs/${job.id}`}
                className="rounded-lg bg-[#0A2342] px-4 py-2 text-center text-sm font-semibold text-white hover:opacity-95"
              >
                View Job
              </Link>
              <Link
                href={`/employers/${job.employerId}`}
                className="rounded-lg border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-[#0A2342] hover:border-[#F5A623]"
              >
                View Company
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filteredJobs.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[#0A2342]">No jobs found</p>
          <p className="mt-2 text-sm text-slate-600">
            Try changing the category/location filters or using a different search term.
          </p>
        </div>
      ) : null}
    </div>
  );
}

