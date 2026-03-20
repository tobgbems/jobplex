import Link from "next/link";
import { notFound } from "next/navigation";
import seekersData from "../../../data/seekers.json";
import DownloadResumeButton from "../../components/DownloadResumeButton";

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

export default async function SeekerDetailPage({ params }) {
  const resolvedParams = await params;
  const rawId = decodeURIComponent(String(resolvedParams?.id ?? "")).trim();
  const seekerId = rawId;

  // Allow both our sample IDs (`sec-1`) and friendlier URLs (`seeker-1`)
  const seekerFromAlt =
    rawId.startsWith("seeker-") ? `sec-${rawId.replace("seeker-", "")}` : null;
  const seekerFromShort =
    rawId.startsWith("seeker") ? "sec-" + rawId.replace("seeker", "") : null;

  const seekers = Array.isArray(seekersData) ? seekersData : [];

  const seeker =
    seekers.find((s) => s.id === seekerId) ||
    (seekerFromAlt
      ? seekers.find((s) => s.id === seekerFromAlt)
      : null) ||
    (seekerFromShort
      ? seekers.find((s) => s.id === seekerFromShort)
      : null);

  if (!seeker) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-sm font-bold"
            style={{ background: "#0A2342", color: "#F5A623" }}
            aria-hidden="true"
          >
            {getInitials(seeker.name)}
          </div>
          <div>
            <Link
              href="/seekers"
              className="inline-flex text-sm font-semibold text-[#0A2342] hover:text-[#F5A623]"
            >
              ← Back to Seekers
            </Link>
            <h1 className="mt-2 text-3xl font-bold text-[#0A2342]">
              {seeker.name}
            </h1>
            <p className="mt-1 text-slate-600">{seeker.title}</p>
            <p className="mt-1 text-xs text-slate-500">{seeker.location}</p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <div className="text-xs text-slate-500">
            Email:{" "}
            <a
              href={`mailto:${seeker.email}`}
              className="font-semibold text-[#0A2342] hover:text-[#F5A623]"
            >
              {seeker.email}
            </a>
          </div>
          <DownloadResumeButton name={seeker.name} />
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-[#0A2342]">Bio</h2>
            <p className="mt-3 text-sm leading-7 text-slate-700">{seeker.bio}</p>

            <div className="mt-6">
              <h3 className="text-base font-semibold text-[#0A2342]">
                Skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {Array.isArray(seeker.skills) && seeker.skills.length > 0 ? (
                  seeker.skills.map((skill) => (
                    <span
                      key={`${seeker.id}-${skill}`}
                      className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-[#0A2342]"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-slate-600">No skills listed</span>
                )}
              </div>
            </div>

            <div className="mt-7">
              <h3 className="text-base font-semibold text-[#0A2342]">
                Work Experience
              </h3>
              <div className="mt-3 space-y-4">
                {Array.isArray(seeker.experience) && seeker.experience.length > 0 ? (
                  seeker.experience.map((role, idx) => (
                    <div
                      key={`${seeker.id}-exp-${idx}`}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div className="text-sm font-semibold text-[#0A2342]">
                        {role.title}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">
                        {role.company}
                      </div>
                      <div className="mt-1 text-xs text-slate-500">
                        {role.years} year(s)
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">No experience listed</p>
                )}
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-[#0A2342]">
              Quick Facts
            </h2>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Location</span>
                <span className="font-semibold text-[#0A2342]">
                  {seeker.location}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Skills</span>
                <span className="font-semibold text-[#0A2342]">
                  {Array.isArray(seeker.skills) ? seeker.skills.length : 0}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Experience entries</span>
                <span className="font-semibold text-[#0A2342]">
                  {Array.isArray(seeker.experience)
                    ? seeker.experience.length
                    : 0}
                </span>
              </div>
            </div>
            <div className="mt-6 rounded-xl bg-[#0A2342] p-4 text-white">
              <p className="text-sm font-semibold">Tip</p>
              <p className="mt-1 text-sm text-white/85">
                Use the skills section to match seekers to jobs quickly.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

