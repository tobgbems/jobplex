"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function JobSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function submitSearch() {
    const trimmed = query.trim();
    const url = trimmed ? `/jobs?search=${encodeURIComponent(trimmed)}` : "/jobs";
    router.push(url);
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="sr-only" htmlFor="job-search">
        Search jobs
      </label>
      <input
        id="job-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title, company, or location..."
        className="w-full rounded-xl border border-white/15 bg-white px-4 py-3 text-sm text-[#0A2342] placeholder:text-slate-400 outline-none focus:border-[#F5A623]"
      />
      <button
        type="button"
        onClick={submitSearch}
        className="rounded-xl bg-[#F5A623] px-4 py-3 text-sm font-semibold text-[#0A2342] hover:opacity-95"
      >
        Search
      </button>
    </div>
  );
}

