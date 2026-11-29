"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

interface AnimalItem {
  slug: string;
  name: string;
  icon: string;
}

const LETTERS = ["ALL", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

export default function AnimalDirectory({ animals }: { animals: AnimalItem[] }) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [activeLetter, setActiveLetter] = useState("ALL");

  useEffect(() => {
    const q = searchParams.get("q") || "";
    if (q !== query) {
      setQuery(q);
      if (q) setActiveLetter("ALL");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return animals.filter((a) => {
      const matchesQuery = !q || a.name.toLowerCase().includes(q) || a.slug.includes(q);
      const matchesLetter =
        activeLetter === "ALL" || a.name.charAt(0).toUpperCase() === activeLetter;
      return matchesQuery && matchesLetter;
    });
  }, [animals, query, activeLetter]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value) setActiveLetter("ALL");
            }}
            placeholder="Filter animals by name (e.g., dog, cat, fox, owl, dragon)..."
            aria-label="Filter animals by name"
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
          />
          {(query || activeLetter !== "ALL") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveLetter("ALL");
              }}
              className="px-5 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* A-Z Quick Filter */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by starting letter">
          {LETTERS.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => {
                setActiveLetter(letter);
                if (letter !== "ALL") setQuery("");
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeLetter === letter
                  ? "bg-primary text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-500">
          Showing <strong>{filtered.length}</strong> of {animals.length} animal species
          {query ? ` matching "${query}"` : activeLetter !== "ALL" ? ` starting with "${activeLetter}"` : ""}.
        </p>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map((animal) => (
            <Link
              key={animal.slug}
              href={`/animal/${animal.slug}/`}
              prefetch={false}
              className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <div className="text-3xl mb-2">{animal.icon}</div>
              <div className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors truncate">
                {animal.name}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
          <p className="text-xl font-bold text-gray-800 mb-2">No matching animals found</p>
          <p className="text-gray-500 mb-4">
            Try a shorter keyword like &ldquo;dog&rdquo;, &ldquo;cat&rdquo;, &ldquo;bird&rdquo;, or browse all species.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveLetter("ALL");
            }}
            className="bg-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-primary-dark transition-colors"
          >
            Show All {animals.length} Animals
          </button>
        </div>
      )}

      <div className="text-center mt-10">
        <Link href="/" className="text-primary font-semibold hover:underline">
          ← Back to Home
        </Link>
      </div>
    </section>
  );
}
