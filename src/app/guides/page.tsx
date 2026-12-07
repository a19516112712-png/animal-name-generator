import type { Metadata } from "next";
import Link from "next/link";
import { getAllGuides } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pet & Animal Naming Guides — Science, Culture & Practical Advice | BestAnimalNames",
  description:
    "Read our 8 in-depth pet and animal naming guides covering canine recall science, feline hearing, talking parrots, small pets, reptiles, Japanese & mythological traditions, and multi-pet homes.",
  openGraph: {
    title: "Pet & Animal Naming Guides — BestAnimalNames",
    description: "8 in-depth animal naming handbooks written for pet owners and animal lovers.",
    type: "website",
  },
  alternates: { canonical: "https://bestanimalnames.com/guides/" },
};

export default function GuidesIndexPage() {
  const guides = getAllGuides();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Pet & Animal Naming Guides",
    description: "In-depth animal naming guides covering species behavior, recall training, and cultural naming traditions.",
    url: "https://bestanimalnames.com/guides/",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Naming Guides</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">📖 Animal Naming Guides</h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            {guides.length} original, practical handbooks covering recall science, species behavior, authentic cultural meanings, and multi-pet naming strategy.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guide/${guide.slug}/`}
              prefetch={false}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs hover:shadow-md hover:border-primary/30 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span className="bg-primary/10 text-primary font-semibold px-2.5 py-0.5 rounded-full">
                    {guide.category}
                  </span>
                  <span>{guide.readingTime}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-2 leading-snug">
                  {guide.icon} {guide.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">{guide.description}</p>
              </div>
              <span className="inline-block mt-5 text-sm font-semibold text-primary group-hover:underline">
                Read Full Guide →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
