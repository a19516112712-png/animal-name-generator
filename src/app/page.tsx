import type { Metadata } from "next";
import Link from "next/link";
import {
  ANIMAL_GROUPS,
  getAllAnimals,
  getAllBlogPosts,
  getAllGuides,
  getAnimalsByGroup,
  getTotalCuratedNameCount,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "BestAnimalNames — Curated Pet & Animal Name Guides + Interactive Name Finder",
  description:
    "Find recall-friendly, memorable names for dogs, cats, birds, small pets, reptiles, farm animals, and wildlife. Explore 40 hand-curated species collections, an interactive Name Finder Studio, and expert naming guides.",
  openGraph: {
    title: "BestAnimalNames — Curated Pet & Animal Name Guides",
    description:
      "Handpicked pet and animal names across 40 flagship species with interactive syllable filtering and practical naming guides.",
    type: "website",
    siteName: "BestAnimalNames",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestAnimalNames — Curated Pet & Animal Name Guides",
    description: "40 flagship animal collections, interactive Name Finder Studio, and practical naming guides.",
  },
  alternates: { canonical: "https://bestanimalnames.com/" },
};

const POPULAR_SLUGS = [
  "dog", "cat", "rabbit", "hamster", "parrot", "horse",
  "guinea-pig", "goldfish", "betta-fish", "turtle", "gecko", "axolotl",
  "fox", "wolf", "owl", "penguin", "dragon", "otter",
];

export default function HomePage() {
  const allAnimals = getAllAnimals();
  const guides = getAllGuides();
  const blogPosts = getAllBlogPosts();
  const totalNames = getTotalCuratedNameCount();

  const popular = POPULAR_SLUGS.map((s) => allAnimals.find((a) => a.slug === s)).filter(
    Boolean
  ) as typeof allAnimals;

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BestAnimalNames",
    url: "https://bestanimalnames.com",
    description:
      "Independent pet and animal naming resource featuring curated species collections, interactive filtering tools, and practical naming guides.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 text-center">
          <span className="inline-block bg-white/15 backdrop-blur-xs text-indigo-100 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5">
            {allAnimals.length} Curated Species · {totalNames.toLocaleString()}+ Handpicked Names · 100% Free
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-5 leading-tight max-w-4xl mx-auto">
            Find a Pet &amp; Animal Name That <span className="text-accent">Truly Fits</span>
          </h1>
          <p className="text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Skip endless generic lists. Filter curated names by species, personality style, and recall-friendly syllable count — backed by practical trainer and care guides.
          </p>

          {/* Search Box */}
          <form action="/animals/" method="GET" className="max-w-lg mx-auto flex gap-2">
            <input
              type="text"
              name="q"
              aria-label="Search animals"
              placeholder="Search an animal (e.g., dog, cat, axolotl, parrot)..."
              className="flex-1 px-5 py-3.5 rounded-full bg-white text-gray-900 placeholder:text-gray-400 shadow-lg text-base focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-amber-600 text-white px-7 py-3.5 rounded-full font-bold text-base shadow-lg transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>

          <div className="flex justify-center gap-3 flex-wrap mt-7">
            <Link
              href="/name-finder/"
              prefetch={false}
              className="bg-white text-primary px-6 py-3 rounded-full font-bold shadow-md hover:bg-gray-100 transition-colors"
            >
              ✨ Open Name Finder Studio
            </Link>
            <Link
              href="/animal/dog/"
              prefetch={false}
              className="bg-white/15 text-white px-5 py-3 rounded-full font-semibold hover:bg-white/25 transition-colors"
            >
              🐕 Dog Names
            </Link>
            <Link
              href="/animal/cat/"
              prefetch={false}
              className="bg-white/15 text-white px-5 py-3 rounded-full font-semibold hover:bg-white/25 transition-colors"
            >
              🐱 Cat Names
            </Link>
            <Link
              href="/animals/"
              prefetch={false}
              className="bg-white/15 text-white px-5 py-3 rounded-full font-semibold hover:bg-white/25 transition-colors"
            >
              Browse All {allAnimals.length} Species →
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Species */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">⭐ Most Popular Animal Name Guides</h2>
            <p className="text-gray-500 text-sm mt-1">
              Each species page includes 160 curated names, sound &amp; recall advice, origin highlights, and an interactive picker.
            </p>
          </div>
          <Link href="/animals/" prefetch={false} className="text-primary font-semibold hover:underline text-sm shrink-0">
            See all {allAnimals.length} →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
          {popular.map((animal) => (
            <Link
              key={animal.slug}
              href={`/animal/${animal.slug}/`}
              prefetch={false}
              className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-xs hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <div className="text-3xl mb-2">{animal.icon}</div>
              <div className="text-sm font-bold text-gray-800 group-hover:text-primary transition-colors">
                {animal.displayName}
              </div>
              <div className="text-xs text-gray-400 mt-0.5">{animal.group}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Practical Naming Principles */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">🎯 Three Trainer-Backed Rules for Picking a Great Name</h2>
              <p className="text-gray-600 text-sm max-w-2xl">
                Good pet names are not just cute on paper — they sound distinct to animal ears and hold up for a decade of daily life.
              </p>
            </div>
            <Link
              href="/name-finder/"
              prefetch={false}
              className="bg-amber-600 text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-amber-700 transition-colors shrink-0"
            >
              Filter by Syllables →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/95 rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-gray-800 mb-1.5">1. Stick to 1–2 Syllables</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Crisp names like Milo, Luna, Koda, or Scout cut through park noise and help dogs, cats, and talking birds recognize their cue much faster.
              </p>
            </div>
            <div className="bg-white/95 rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-gray-800 mb-1.5">2. Avoid Command Rhymes</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Skip names that rhyme with daily cues—like Kit (sit), Beau (no), or Ray (stay)—and give multi-pet households distinct vowel endings.
              </p>
            </div>
            <div className="bg-white/95 rounded-xl p-5 border border-amber-100">
              <h3 className="font-bold text-gray-800 mb-1.5">3. Observe for 48 Hours</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Shortlist 3–5 candidates in our Name Finder Studio and call each out loud for two days until your pet&apos;s true personality clicks with one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Animal Group */}
      <section className="bg-white border-y border-gray-100 py-14 mt-10">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">📂 Explore by Animal Group</h2>
          <p className="text-center text-gray-500 max-w-2xl mx-auto mb-10 text-sm">
            Every collection is organized around real species traits—from household companions to reptiles, backyard flocks, and fantasy worlds.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ANIMAL_GROUPS.map((g) => {
              const members = getAnimalsByGroup(g.name);
              return (
                <div key={g.name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {g.emoji} {g.name}
                      </h3>
                      <span className="text-xs font-semibold text-gray-500 bg-white px-2.5 py-1 rounded-full border border-gray-200">
                        {members.length} species
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">{g.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {members.map((m) => (
                        <Link
                          key={m.slug}
                          href={`/animal/${m.slug}/`}
                          prefetch={false}
                          className="text-xs font-medium bg-white border border-gray-200 hover:border-primary hover:text-primary text-gray-700 px-3 py-1.5 rounded-full transition-colors"
                        >
                          {m.icon} {m.displayName}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* In-Depth Naming Guides */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">📖 In-Depth Naming Guides</h2>
            <p className="text-gray-500 text-sm mt-1">
              Practical handbooks covering recall science, species hearing, cultural etymology, and multi-pet homes.
            </p>
          </div>
          <Link href="/guides/" prefetch={false} className="text-primary font-semibold hover:underline text-sm shrink-0">
            All {guides.length} guides →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guide/${guide.slug}/`}
              prefetch={false}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs hover:shadow-md hover:border-primary/30 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{guide.icon}</span>
                  <span className="text-xs text-gray-400">{guide.readingTime}</span>
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors mb-2 leading-snug">
                  {guide.shortTitle}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">{guide.description}</p>
              </div>
              <span className="text-xs font-semibold text-primary mt-4 inline-block group-hover:underline">
                Read Guide →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Blog */}
      <section className="bg-white border-y border-gray-100 py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">📝 Latest Editorial Articles</h2>
              <p className="text-gray-500 text-sm mt-1">
                Thoughtful naming inspiration, behavioral tips, and curated themes written for real pet owners.
              </p>
            </div>
            <Link href="/blog/" prefetch={false} className="text-primary font-semibold hover:underline text-sm shrink-0">
              All {blogPosts.length} articles →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(0, 6).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                prefetch={false}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:bg-white hover:shadow-md hover:border-primary/30 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span className="bg-primary/10 text-primary font-semibold px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors mb-2 leading-snug">
                    {post.icon} {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">{post.description}</p>
                </div>
                <span className="text-sm font-semibold text-primary mt-4 inline-block group-hover:underline">
                  Read Article →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Quality Commitment */}
      <section className="max-w-4xl mx-auto px-4 py-14 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Why Pet Owners Trust BestAnimalNames</h2>
        <p className="text-gray-600 leading-relaxed">
          BestAnimalNames is an independent editorial resource dedicated to thoughtful animal naming. Instead of padding the web with thousands of repetitive pages, we maintain{" "}
          <strong>{allAnimals.length} carefully curated species collections</strong>,{" "}
          <strong>{guides.length} practical naming handbooks</strong>,{" "}
          <strong>{blogPosts.length} editorial articles</strong>, and our free{" "}
          <Link href="/name-finder/" prefetch={false} className="text-primary font-semibold hover:underline">
            Pet Name Finder Studio
          </Link>{" "}
          — built for speed, clarity, and everyday usefulness.
        </p>
        <div className="flex justify-center gap-4 pt-2 text-sm font-semibold">
          <Link href="/about/" prefetch={false} className="text-primary hover:underline">About Our Team</Link>
          <span className="text-gray-300">·</span>
          <Link href="/editorial-policy/" prefetch={false} className="text-primary hover:underline">Editorial Policy</Link>
          <span className="text-gray-300">·</span>
          <Link href="/contact/" prefetch={false} className="text-primary hover:underline">Suggest a Name</Link>
        </div>
      </section>
    </>
  );
}
