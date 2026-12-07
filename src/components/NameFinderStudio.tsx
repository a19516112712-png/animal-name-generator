"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

export interface StudioAnimal {
  slug: string;
  displayName: string;
  icon: string;
  group: string;
  styles: {
    male: string[];
    female: string[];
    cute: string[];
    funny: string[];
    unique: string[];
    cool: string[];
    fantasy: string[];
    baby: string[];
  };
}

type StyleKey = keyof StudioAnimal["styles"];

interface NameEntry {
  name: string;
  animalSlug: string;
  animalName: string;
  animalIcon: string;
  group: string;
  style: StyleKey;
  syllables: number;
}

const STYLE_OPTIONS: { key: "all" | StyleKey; label: string }[] = [
  { key: "all", label: "All Styles" },
  { key: "male", label: "♂️ Male" },
  { key: "female", label: "♀️ Female" },
  { key: "cute", label: "💕 Cute" },
  { key: "funny", label: "😂 Funny" },
  { key: "unique", label: "🌟 Unique" },
  { key: "cool", label: "😎 Cool" },
  { key: "fantasy", label: "🧙 Fantasy" },
  { key: "baby", label: "🍼 Baby" },
];

const GROUPS = [
  "All Groups",
  "Household Pets",
  "Small & Exotic Pets",
  "Birds & Aquatics",
  "Farm Animals",
  "Wildlife",
  "Mythical & Fantasy",
];

const LETTERS = ["ALL", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

function estimateSyllables(word: string): number {
  const cleaned = word.toLowerCase().replace(/[^a-z\s]/g, "").trim();
  if (!cleaned) return 1;
  return cleaned.split(/\s+/).reduce((total, part) => {
    if (part.length <= 3) return total + 1;
    const stripped = part.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
    const groups = stripped.match(/[aeiouy]{1,2}/g);
    return total + Math.max(1, groups ? groups.length : 1);
  }, 0);
}

const STORAGE_KEY = "ban_studio_favorites_v1";

export default function NameFinderStudio({ animals }: { animals: StudioAnimal[] }) {
  const [group, setGroup] = useState("All Groups");
  const [animalSlug, setAnimalSlug] = useState("dog");
  const [style, setStyle] = useState<"all" | StyleKey>("all");
  const [syllableFilter, setSyllableFilter] = useState<"any" | "1" | "2" | "3+">("any");
  const [letter, setLetter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [featured, setFeatured] = useState<NameEntry | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(48);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setFavorites(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  function updateFavorites(next: string[]) {
    setFavorites(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  function toggleFavorite(name: string) {
    if (favorites.includes(name)) {
      updateFavorites(favorites.filter((n) => n !== name));
    } else {
      updateFavorites([...favorites, name]);
    }
  }

  const groupAnimals = useMemo(() => {
    if (group === "All Groups") return animals;
    return animals.filter((a) => a.group === group);
  }, [animals, group]);

  const pool = useMemo(() => {
    const targetAnimals =
      animalSlug === "all"
        ? groupAnimals
        : animals.filter((a) => a.slug === animalSlug);

    const seen = new Set<string>();
    const items: NameEntry[] = [];
    const styleKeys: StyleKey[] =
      style === "all"
        ? ["male", "female", "cute", "funny", "unique", "cool", "fantasy", "baby"]
        : [style];

    for (const a of targetAnimals) {
      for (const sk of styleKeys) {
        for (const name of a.styles[sk]) {
          const dedupKey = `${a.slug}:${name.toLowerCase()}`;
          if (seen.has(dedupKey)) continue;
          seen.add(dedupKey);
          items.push({
            name,
            animalSlug: a.slug,
            animalName: a.displayName,
            animalIcon: a.icon,
            group: a.group,
            style: sk,
            syllables: estimateSyllables(name),
          });
        }
      }
    }
    return items;
  }, [animals, groupAnimals, animalSlug, style]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pool.filter((item) => {
      if (letter !== "ALL" && item.name.charAt(0).toUpperCase() !== letter) return false;
      if (syllableFilter === "1" && item.syllables !== 1) return false;
      if (syllableFilter === "2" && item.syllables !== 2) return false;
      if (syllableFilter === "3+" && item.syllables < 3) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [pool, letter, syllableFilter, search]);

  function pickRandom() {
    if (filtered.length === 0) {
      setFeatured(null);
      return;
    }
    const idx = Math.floor(Math.random() * filtered.length);
    setFeatured(filtered[idx]);
  }

  function copyText(text: string, key: string) {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  const currentSpot = featured && filtered.some((f) => f.name === featured.name)
    ? featured
    : filtered[0] ?? null;

  return (
    <div className="space-y-8">
      {/* Spotlight Randomizer Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-gray-100">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-2">
              Instant Name Spotlight
            </span>
            {currentSpot ? (
              <>
                <div className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                  {currentSpot.name}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {currentSpot.animalIcon} {currentSpot.animalName} ·{" "}
                  <span className="capitalize">{currentSpot.style}</span> ·{" "}
                  {currentSpot.syllables} syllable{currentSpot.syllables > 1 ? "s" : ""}
                  {currentSpot.syllables <= 2 ? " (great for quick recall)" : ""}
                </p>
              </>
            ) : (
              <div className="text-xl font-bold text-gray-500 py-3">
                No names match these exact filters — try broadening your selection.
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={pickRandom}
              disabled={filtered.length === 0}
              className="bg-primary hover:bg-primary-dark disabled:opacity-40 text-white font-bold px-6 py-3 rounded-full shadow-sm transition-colors cursor-pointer"
            >
              🎲 Surprise Me
            </button>
            {currentSpot && (
              <>
                <button
                  type="button"
                  onClick={() => copyText(currentSpot.name, "spotlight")}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-5 py-3 rounded-full transition-colors cursor-pointer"
                >
                  {copiedKey === "spotlight" ? "✓ Copied" : "📋 Copy"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(currentSpot.name)}
                  className={`font-semibold px-5 py-3 rounded-full border transition-colors cursor-pointer ${
                    favorites.includes(currentSpot.name)
                      ? "bg-rose-50 border-rose-200 text-rose-600"
                      : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {favorites.includes(currentSpot.name) ? "♥ Saved" : "♡ Save"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Group */}
          <div>
            <label htmlFor="studio-group" className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">
              Animal Group
            </label>
            <select
              id="studio-group"
              value={group}
              onChange={(e) => {
                const nextGroup = e.target.value;
                setGroup(nextGroup);
                if (nextGroup !== "All Groups") {
                  const firstInGroup = animals.find((a) => a.group === nextGroup);
                  setAnimalSlug(firstInGroup ? firstInGroup.slug : "all");
                } else {
                  setAnimalSlug("all");
                }
                setVisibleCount(48);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {GROUPS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* Species */}
          <div>
            <label htmlFor="studio-animal" className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">
              Species
            </label>
            <select
              id="studio-animal"
              value={animalSlug}
              onChange={(e) => {
                setAnimalSlug(e.target.value);
                setVisibleCount(48);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All ({groupAnimals.length} species)</option>
              {groupAnimals.map((a) => (
                <option key={a.slug} value={a.slug}>
                  {a.icon} {a.displayName}
                </option>
              ))}
            </select>
          </div>

          {/* Syllables */}
          <div>
            <label htmlFor="studio-syllables" className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">
              Syllables (Recall Speed)
            </label>
            <select
              id="studio-syllables"
              value={syllableFilter}
              onChange={(e) => {
                setSyllableFilter(e.target.value as "any" | "1" | "2" | "3+");
                setVisibleCount(48);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="any">Any Length</option>
              <option value="1">1 Syllable (Crisp & Fast)</option>
              <option value="2">2 Syllables (Trainer Favorite)</option>
              <option value="3+">3+ Syllables (Formal / Classic)</option>
            </select>
          </div>

          {/* Keyword */}
          <div>
            <label htmlFor="studio-search" className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">
              Search Keyword
            </label>
            <input
              id="studio-search"
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(48);
              }}
              placeholder="e.g., luna, sky, mochi..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Style Pills */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            Style / Vibe
          </span>
          <div className="flex flex-wrap gap-2">
            {STYLE_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setStyle(opt.key);
                  setVisibleCount(48);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  style === opt.key
                    ? "bg-primary text-white shadow-sm"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Starting Letter */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            Starting Letter
          </span>
          <div className="flex flex-wrap gap-1.5">
            {LETTERS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  setLetter(l);
                  setVisibleCount(48);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  letter === l
                    ? "bg-primary text-white"
                    : "bg-gray-50 text-gray-600 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-sm text-gray-500">
          <span>
            Showing <strong>{Math.min(visibleCount, filtered.length)}</strong> of{" "}
            <strong>{filtered.length}</strong> matching names
          </span>
          <button
            type="button"
            onClick={() => {
              setGroup("All Groups");
              setAnimalSlug("dog");
              setStyle("all");
              setSyllableFilter("any");
              setLetter("ALL");
              setSearch("");
              setVisibleCount(48);
            }}
            className="text-primary font-semibold hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Favorites Shortlist */}
      {favorites.length > 0 && (
        <div className="bg-rose-50/70 rounded-2xl p-6 border border-rose-100">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-bold text-gray-900">
              ♥ Your Saved Shortlist ({favorites.length})
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => copyText(favorites.join(", "), "shortlist")}
                className="bg-white border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-semibold px-3.5 py-1.5 rounded-full cursor-pointer"
              >
                {copiedKey === "shortlist" ? "✓ Copied Shortlist" : "📋 Copy All"}
              </button>
              <button
                type="button"
                onClick={() => updateFavorites([])}
                className="text-xs text-gray-500 hover:text-gray-800 px-2 py-1.5 cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {favorites.map((fav) => (
              <span
                key={fav}
                className="inline-flex items-center gap-2 bg-white border border-rose-200 text-gray-800 text-sm font-semibold px-3.5 py-1.5 rounded-full shadow-xs"
              >
                {fav}
                <button
                  type="button"
                  onClick={() => toggleFavorite(fav)}
                  aria-label={`Remove ${fav}`}
                  className="text-gray-400 hover:text-rose-600 cursor-pointer"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filtered.slice(0, visibleCount).map((item) => {
              const key = `${item.animalSlug}-${item.name}`;
              const isFav = favorites.includes(item.name);
              return (
                <div
                  key={key}
                  className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs hover:shadow-md hover:border-primary/30 transition-all flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-gray-900 text-base">{item.name}</div>
                      <Link
                        href={`/animal/${item.animalSlug}/`}
                        prefetch={false}
                        className="text-xs text-gray-500 hover:text-primary"
                      >
                        {item.animalIcon} {item.animalName} · {item.syllables} syl
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.name)}
                      aria-label={isFav ? `Remove ${item.name} from shortlist` : `Save ${item.name}`}
                      className={`text-lg leading-none cursor-pointer ${
                        isFav ? "text-rose-500" : "text-gray-300 hover:text-rose-400"
                      }`}
                    >
                      {isFav ? "♥" : "♡"}
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] font-medium uppercase tracking-wide text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                      {item.style}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(item.name, key)}
                      className="text-xs text-gray-500 hover:text-primary font-medium cursor-pointer"
                    >
                      {copiedKey === key ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {visibleCount < filtered.length && (
            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 48)}
                className="bg-white border border-gray-200 hover:border-primary text-gray-800 hover:text-primary font-semibold px-7 py-3 rounded-full shadow-xs transition-colors cursor-pointer"
              >
                Load More Names ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-2xl p-10 text-center border border-gray-100">
          <p className="text-lg font-bold text-gray-800 mb-2">No names match your current filters</p>
          <p className="text-sm text-gray-500">
            Try switching to &ldquo;All Styles&rdquo; or clearing the starting letter filter.
          </p>
        </div>
      )}
    </div>
  );
}
