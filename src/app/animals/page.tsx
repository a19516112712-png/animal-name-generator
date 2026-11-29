import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { loadIndex } from "@/lib/data";
import AnimalDirectory from "@/components/AnimalDirectory";

export const metadata: Metadata = {
  title: "All Animals — Browse 1,650+ Curated Animal Name Generators | BestAnimalNames",
  description:
    "Search and browse our complete directory of 1,650+ animal species. Find curated male, female, cute, funny, and unique names for pets, wildlife, and fantasy creatures.",
  openGraph: {
    title: "All Animals — BestAnimalNames",
    description: "Search and browse 1,650+ curated animal name generators with 160+ names each.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All Animals — BestAnimalNames",
    description: "Search 1,650+ curated animal name generators — all free.",
  },
  alternates: { canonical: "https://bestanimalnames.com/animals/" },
};

export default async function AnimalsPage() {
  const animals = await loadIndex();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "All Animal Name Generators",
    description: `Browse ${animals.length}+ animal name generators. Find the perfect name for any pet or animal character.`,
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
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">All Animals</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            🐾 All {animals.length} Animals
          </h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            Search or filter by letter to find any species. Every animal page includes 160+ curated names across 8 styles, an interactive picker, and practical naming tips.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-10 text-center text-gray-500">
            Loading {animals.length} animals...
          </div>
        }
      >
        <AnimalDirectory animals={animals} />
      </Suspense>
    </>
  );
}
