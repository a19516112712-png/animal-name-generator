import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getAllAnimals } from "@/lib/data";
import AnimalDirectory, { type DirectoryAnimal } from "@/components/AnimalDirectory";

export const metadata: Metadata = {
  title: "All 40 Curated Animal Name Collections — Pets, Wildlife & Fantasy | BestAnimalNames",
  description:
    "Browse our 40 hand-curated animal name collections covering household pets, small mammals, birds, aquarium fish, reptiles, farm animals, wildlife, and mythical creatures.",
  openGraph: {
    title: "All 40 Curated Animal Name Collections — BestAnimalNames",
    description: "Explore 40 curated animal species guides with 160 names each, sound advice, and naming tips.",
    type: "website",
  },
  alternates: { canonical: "https://bestanimalnames.com/animals/" },
};

export default function AnimalsPage() {
  const all = getAllAnimals();
  const directoryAnimals: DirectoryAnimal[] = all.map((a) => ({
    slug: a.slug,
    name: a.displayName,
    icon: a.icon,
    group: a.group,
    tagline: a.tagline,
  }));

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Curated Animal Name Collections",
    description: `Browse ${all.length} hand-curated animal name collections with species-specific naming tips and interactive pickers.`,
    url: "https://bestanimalnames.com/animals/",
    isPartOf: { "@type": "WebSite", name: "BestAnimalNames", url: "https://bestanimalnames.com" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
      { "@type": "ListItem", position: 2, name: "All Animals", item: "https://bestanimalnames.com/animals/" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">All Animals</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            🐾 {all.length} Curated Animal Name Collections
          </h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            Every collection is editorially curated with 160 categorized names, standout name meanings, sound &amp; recall guidance, and an interactive picker.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-10 text-center text-gray-500">
            Loading {all.length} species...
          </div>
        }
      >
        <AnimalDirectory animals={directoryAnimals} />
      </Suspense>
    </>
  );
}
