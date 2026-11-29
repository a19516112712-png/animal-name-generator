import type { Metadata } from "next";
import Link from "next/link";
import { loadGuides } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pet & Animal Naming Guides — Practical Advice & Cultural Traditions | BestAnimalNames",
  description:
    "Browse curated pet and animal naming guides covering species tips, cultural naming traditions, mythology, nature inspiration, and training-friendly name choices.",
  openGraph: {
    title: "Pet & Animal Naming Guides — BestAnimalNames",
    description: "Practical naming guides covering species advice, cultural traditions, mythology, and nature-inspired names.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet & Animal Naming Guides — BestAnimalNames",
  },
  alternates: { canonical: "https://bestanimalnames.com/guides/" },
};

export default async function GuidesIndexPage() {
  const guides = await loadGuides();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Pet & Animal Naming Guides",
    description: "Curated animal naming guides, cultural traditions, and practical pet naming advice.",
    url: "https://bestanimalnames.com/guides/",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
      { "@type": "ListItem", position: 2, name: "Naming Guides", item: "https://bestanimalnames.com/guides/" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Naming Guides</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">📖 Animal Naming Guides</h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            Explore {guides.length} curated naming guides — from practical dog and cat naming fundamentals to Japanese, Norse, mythological, and nature-inspired traditions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guide/${guide.slug}/`}
              prefetch={false}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group flex flex-col justify-between"
            >
              <div>
                <h2 className="text-lg font-bold text-gray-800 group-hover:text-primary transition-colors mb-2">
                  {guide.title}
                </h2>
                {guide.description && (
                  <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                    {guide.description}
                  </p>
                )}
              </div>
              <span className="inline-block mt-4 text-sm font-semibold text-primary group-hover:underline">
                Read Guide →
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/animals/"
            className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
          >
            Explore All Animal Name Generators →
          </Link>
        </div>
      </section>
    </>
  );
}
