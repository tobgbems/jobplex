"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";

export default function JobsFilters({
  categories,
  locations,
  selectedCategory,
  selectedLocation,
  searchTerm,
}) {
  const router = useRouter();

  const safeCategories = useMemo(() => categories || [], [categories]);
  const safeLocations = useMemo(() => locations || [], [locations]);

  function pushUrl(nextCategory, nextLocation) {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (nextCategory) params.set("category", nextCategory);
    if (nextLocation) params.set("location", nextLocation);

    const qs = params.toString();
    router.push(qs ? `/jobs?${qs}` : "/jobs");
  }

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex flex-col">
          <label htmlFor="category" className="text-xs font-semibold text-slate-600">
            Category
          </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => pushUrl(e.target.value, selectedLocation)}
            className="mt-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#F5A623]"
          >
            <option value="">All categories</option>
            {safeCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="location" className="text-xs font-semibold text-slate-600">
            Location
          </label>
          <select
            id="location"
            value={selectedLocation}
            onChange={(e) => pushUrl(selectedCategory, e.target.value)}
            className="mt-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#F5A623]"
          >
            <option value="">All locations</option>
            {safeLocations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <div className="hidden text-xs text-slate-500 sm:block">
          Filters update the URL automatically.
        </div>
        <button
          type="button"
          onClick={() => pushUrl("", "")}
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0A2342] hover:border-[#F5A623]"
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}

