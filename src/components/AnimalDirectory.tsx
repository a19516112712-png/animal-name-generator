"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export interface DirectoryAnimal {
  slug: string;
  name: string;
  icon: string;
  group: string;
  tagline: string;
}

const GROUPS = [
  "All",
  "Household Pets",
  "Small & Exotic Pets",
  "Birds & Aquatics",
  "Farm Animals",
  "Wildlife",
  "Mythical & Fantasy",
];

export default function AnimalDirectory({ animals }: { animals: DirectoryAnimal[] }) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [activeGroup, setActiveGroup] = useState("All");

  useEffect(() => {
    const q = searchParams.get("q") || "";
    if (q !== query) {
      setQuery(q);
      if (q) setActiveGroup("All");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return animals.filter((a) => {
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.slug.includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q);
      const matchesGroup = activeGroup === "All" || a.group === activeGroup;
      return matchesQuery && matchesGroup;
    });
  }, [animals, query, activeGroup]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      {/* Search & Group Filter */}
      <div className="bg-white rounded-2xl p-6 shadow-xs border border-gray-100 mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value) setActiveGroup("All");
            }}
            placeholder="Filter species (e.g., dog, cat, axolotl, parrot, horse, dragon)..."
            aria-label="Filter animals by name"
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
          />
          {(query || activeGroup !== "All") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveGroup("All");
              }}
              className="px-5 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by animal group">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setActiveGroup(g);
                if (g !== "All") setQuery("");
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                activeGroup === g
                  ? "bg-primary text-white shadow-xs"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-500">
          Showing <strong>{filtered.length}</strong> of {animals.length} curated flagship species
          {query ? ` matching "${query}"` : activeGroup !== "All" ? ` in ${activeGroup}` : ""}.
        </p>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((animal) => (
            <Link
              key={animal.slug}
              href={`/animal/${animal.slug}/`}
              prefetch={false}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs hover:shadow-md hover:border-primary/30 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{animal.icon}</span>
                  <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                    {animal.group}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors mb-1">
                  {animal.name} Names
                </h2>
                <p className="text-xs text-gray-600 leading-relaxed">{animal.tagline}</p>
              </div>
              <span className="text-xs font-semibold text-primary mt-4 inline-block group-hover:underline">
                Explore 160 Names &amp; Tips →
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-xs space-y-4">
          <p className="text-xl font-bold text-gray-800">No matching species in our 40 flagship collections</p>
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            Try searching a broader category like &ldquo;dog&rdquo;, &ldquo;bird&rdquo;, or &ldquo;reptile&rdquo;, or use our interactive Name Finder Studio to filter all 6,000+ curated names by style and syllable count.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveGroup("All");
              }}
              className="bg-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-primary-dark transition-colors cursor-pointer"
            >
              Show All {animals.length} Species
            </button>
            <Link
              href="/name-finder/"
              prefetch={false}
              className="bg-gray-100 text-gray-800 font-semibold px-6 py-2.5 rounded-full hover:bg-gray-200 transition-colors"
            >
              Open Name Finder Studio
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
