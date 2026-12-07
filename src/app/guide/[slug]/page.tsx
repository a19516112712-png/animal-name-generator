import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllGuides, getAnimalBySlug, getGuideBySlug } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Not Found", robots: { index: false, follow: true } };

  return {
    title: `${guide.title} | BestAnimalNames`,
    description: guide.description,
    openGraph: { title: guide.title, description: guide.description, type: "article" },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
    alternates: { canonical: `https://bestanimalnames.com/guide/${slug}/` },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedAnimals = guide.relatedAnimals
    .map((s) => getAnimalBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const otherGuides = getAllGuides().filter((g) => g.slug !== slug).slice(0, 4);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    dateModified: guide.updatedAt,
    author: { "@type": "Organization", name: "BestAnimalNames Editorial Team" },
    publisher: { "@type": "Organization", name: "BestAnimalNames", url: "https://bestanimalnames.com" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
      { "@type": "ListItem", position: 2, name: "Naming Guides", item: "https://bestanimalnames.com/guides/" },
      { "@type": "ListItem", position: 3, name: guide.shortTitle, item: `https://bestanimalnames.com/guide/${slug}/` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/guides/" prefetch={false} className="hover:text-primary">Naming Guides</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">{guide.shortTitle}</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-semibold text-indigo-200 mb-3">
            <span className="bg-white/15 px-3 py-1 rounded-full">{guide.category}</span>
            <span>{guide.readingTime}</span>
            <span>Updated {guide.updatedAt}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
            {guide.icon} {guide.title}
          </h1>
          <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {guide.description}
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        {/* Intro */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs">
          <p className="text-gray-700 text-lg leading-relaxed">{guide.intro}</p>
        </div>

        {/* Main Sections */}
        {guide.sections.map((section) => (
          <section key={section.heading} className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-gray-700 leading-relaxed">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 pt-1">
                {section.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2.5 text-gray-700 text-sm sm:text-base leading-relaxed">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Curated Standout Names Table */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-xs">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">✨ Curated Example Names From This Guide</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {guide.sampleNames.map((item) => (
              <div key={item.name} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-gray-900">{item.name}</span>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                    {item.style}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Species */}
        {relatedAnimals.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🐾 Related Animal Name Collections</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {relatedAnimals.map((a) => (
                <Link
                  key={a.slug}
                  href={`/animal/${a.slug}/`}
                  prefetch={false}
                  className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-2xs hover:shadow-md hover:border-primary/30 transition-all group"
                >
                  <div className="text-3xl mb-1">{a.icon}</div>
                  <div className="text-sm font-bold text-gray-800 group-hover:text-primary">{a.displayName} Names</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">❓ Frequently Asked Questions</h2>
          <div className="space-y-3">
            {guide.faq.map((item, idx) => (
              <details key={idx} className="bg-white rounded-xl p-5 border border-gray-100 shadow-2xs group" open={idx === 0}>
                <summary className="font-semibold text-gray-900 cursor-pointer group-open:text-primary">
                  {item.q}
                </summary>
                <p className="mt-3 text-gray-600 leading-relaxed text-sm">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Studio CTA */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 sm:p-8 border border-indigo-100 text-center space-y-3">
          <h3 className="text-xl font-bold text-gray-900">Ready to Shortlist Your Favorite Names?</h3>
          <p className="text-sm text-gray-600 max-w-lg mx-auto">
            Filter 6,000+ curated names by species, style, starting letter, and syllable count in our interactive studio.
          </p>
          <Link
            href="/name-finder/"
            prefetch={false}
            className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
          >
            ✨ Open Pet Name Finder Studio →
          </Link>
        </div>

        {/* More Guides */}
        <section className="pt-4">
          <h2 className="text-xl font-bold text-gray-900 mb-4">More Naming Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guide/${g.slug}/`}
                prefetch={false}
                className="bg-white rounded-xl p-4 border border-gray-100 hover:border-primary/30 hover:shadow-xs transition-all"
              >
                <div className="font-bold text-gray-800 text-sm mb-1">
                  {g.icon} {g.shortTitle}
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{g.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
