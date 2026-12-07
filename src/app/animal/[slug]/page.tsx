import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FLAGSHIP_SLUGS,
  NAME_CATEGORIES,
  getAnimalBySlug,
  getGuideBySlug,
  getRelatedAnimals,
} from "@/lib/data";
import InteractiveNamePicker from "@/components/InteractiveNamePicker";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return FLAGSHIP_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const animal = getAnimalBySlug(slug);
  if (!animal) return { title: "Not Found", robots: { index: false, follow: true } };

  const title = `${animal.displayName} Names: 160 Curated Ideas, Meanings & Naming Tips ${animal.icon} | BestAnimalNames`;
  const description = `${animal.tagline} Explore 160 handpicked ${animal.displayName.toLowerCase()} names across 8 styles with species-specific naming advice and an interactive picker.`;

  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: `https://bestanimalnames.com/animal/${slug}/` },
  };
}

function NameGrid({ names }: { names: string[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
      {names.map((name) => (
        <div
          key={name}
          className="bg-white rounded-lg px-3.5 py-2.5 text-center text-sm font-semibold text-gray-800 border border-gray-100 shadow-2xs"
        >
          {name}
        </div>
      ))}
    </div>
  );
}

export default async function AnimalPage({ params }: Props) {
  const { slug } = await params;
  const animal = getAnimalBySlug(slug);
  if (!animal) notFound();

  const relatedAnimals = getRelatedAnimals(slug, 8);
  const relatedGuide = getGuideBySlug(animal.relatedGuideSlug);

  const allNames: string[] = NAME_CATEGORIES.flatMap((cat) => animal[cat.field] as string[]);
  const pickerCategories = NAME_CATEGORIES.map((cat) => ({
    key: cat.key,
    label: `${cat.emoji} ${cat.shortLabel}`,
    names: animal[cat.field] as string[],
  }));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
      { "@type": "ListItem", position: 2, name: "All Animals", item: "https://bestanimalnames.com/animals/" },
      { "@type": "ListItem", position: 3, name: `${animal.displayName} Names`, item: `https://bestanimalnames.com/animal/${slug}/` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: animal.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/animals/" prefetch={false} className="hover:text-primary">All Animals</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">{animal.displayName} Names</span>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-indigo-600 to-purple-700 text-white">
        <div className="max-w-5xl mx-auto px-4 py-12 md:py-16 text-center">
          <span className="inline-block bg-white/15 text-indigo-100 text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
            {animal.icon} {animal.group}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            {animal.displayName} Names: {allNames.length} Curated Ideas &amp; Naming Guide {animal.icon}
          </h1>
          <p className="text-indigo-100 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            {animal.tagline}
          </p>
        </div>
      </section>

      {/* Interactive Name Picker */}
      <section className="max-w-3xl mx-auto px-4 -mt-6 relative z-10 mb-10">
        <InteractiveNamePicker
          allNames={allNames}
          animalName={animal.displayName}
          icon={animal.icon}
          categories={pickerCategories}
        />
      </section>

      {/* Editorial Species Overview + Sound Advice */}
      <section className="max-w-5xl mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-5">
          <h2 className="text-2xl font-bold text-gray-900">
            What Makes a Great {animal.displayName} Name?
          </h2>
          <p className="text-gray-700 leading-relaxed">{animal.aboutSpecies}</p>
          <div className="bg-indigo-50/80 border border-indigo-100 rounded-xl p-4 text-sm text-indigo-950">
            <strong className="font-semibold">🔊 Sound &amp; Style Tip:</strong> {animal.soundAdvice}
          </div>

          {/* Standout Highlights with Meanings */}
          <div className="pt-2">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              ✨ Editor&apos;s Standout {animal.displayName} Name Picks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {animal.highlights.map((h) => (
                <div key={h.name} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-gray-900 text-base">{h.name}</span>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                      {h.vibe}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{h.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Jump Anchor Bar */}
      <section className="max-w-5xl mx-auto px-4 pt-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {NAME_CATEGORIES.map((cat) => (
            <a
              key={cat.key}
              href={`#${cat.key}`}
              className="bg-white border border-gray-200 hover:border-primary hover:text-primary text-gray-700 text-xs font-semibold px-3.5 py-2 rounded-full transition-colors"
            >
              {cat.emoji} {cat.label}
            </a>
          ))}
        </div>
      </section>

      {/* 8 Categorized Name Grids */}
      <section className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {NAME_CATEGORIES.map((cat) => {
          const names = animal[cat.field] as string[];
          return (
            <div key={cat.key} id={cat.key} className="scroll-mt-20">
              <div className={`${cat.bg} rounded-2xl p-6 border border-gray-100`}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <span>{cat.emoji}</span>
                    <span>
                      {cat.label} for {animal.displayName}s
                    </span>
                  </h2>
                  <span className="text-xs font-semibold text-gray-500">{names.length} picks</span>
                </div>
                <NameGrid names={names} />
              </div>
            </div>
          );
        })}
      </section>

      {/* Filter by Letter/Syllable CTA (replaces old thin /startswith/ & /length/ pages) */}
      <section className="max-w-5xl mx-auto px-4 py-4">
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 sm:p-8 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Want to Filter {animal.displayName} Names by Starting Letter or Syllables?
            </h2>
            <p className="text-sm text-gray-600">
              Use our interactive Pet Name Finder Studio to narrow by 1–2 syllables, starting letter A–Z, and build a saved shortlist.
            </p>
          </div>
          <Link
            href="/name-finder/"
            prefetch={false}
            className="bg-primary text-white font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors shrink-0"
          >
            Open Name Finder →
          </Link>
        </div>
      </section>

      {/* Species-Specific Naming Tips */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            📖 Practical Tips for Naming Your {animal.displayName}
          </h2>
          <ol className="space-y-3.5">
            {animal.namingTips.map((tip, idx) => (
              <li key={idx} className="flex gap-3.5 text-gray-700 leading-relaxed">
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
          {relatedGuide && (
            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-gray-800">Recommended Deep-Dive Guide:</span>{" "}
                {relatedGuide.icon} {relatedGuide.title}
              </div>
              <Link
                href={`/guide/${relatedGuide.slug}/`}
                prefetch={false}
                className="text-sm font-semibold text-primary hover:underline shrink-0"
              >
                Read Full Guide →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Species-Specific FAQs */}
      <section className="max-w-5xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-5">
          ❓ {animal.displayName} Naming FAQ
        </h2>
        <div className="space-y-3">
          {animal.faq.map((item, idx) => (
            <details key={idx} className="bg-white rounded-xl p-5 border border-gray-100 shadow-2xs group" open={idx === 0}>
              <summary className="font-semibold text-gray-900 cursor-pointer group-open:text-primary">
                {item.q}
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed text-sm">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Animals */}
      <section className="max-w-5xl mx-auto px-4 py-10 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-5">🐾 Related Animal Name Collections</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {relatedAnimals.map((rel) => (
            <Link
              key={rel.slug}
              href={`/animal/${rel.slug}/`}
              prefetch={false}
              className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <div className="text-3xl mb-1.5">{rel.icon}</div>
              <div className="text-sm font-bold text-gray-800 group-hover:text-primary">
                {rel.displayName} Names
              </div>
              <div className="text-xs text-gray-400 mt-0.5">{rel.group}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
