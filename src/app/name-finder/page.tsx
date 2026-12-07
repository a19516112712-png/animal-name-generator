import type { Metadata } from "next";
import Link from "next/link";
import { getAllAnimals, getTotalCuratedNameCount } from "@/lib/data";
import NameFinderStudio, { type StudioAnimal } from "@/components/NameFinderStudio";

export const metadata: Metadata = {
  title: "Pet Name Finder Studio — Filter by Species, Style, Syllables & Letter | BestAnimalNames",
  description:
    "Use our interactive Pet Name Finder Studio to filter 6,000+ curated animal names across 40 flagship species by style, syllable count for easy recall, starting letter, and shortlist your favorites.",
  openGraph: {
    title: "Pet Name Finder Studio — BestAnimalNames",
    description: "Filter 6,000+ curated pet and animal names by species, style, syllable count, and starting letter.",
    type: "website",
  },
  alternates: { canonical: "https://bestanimalnames.com/name-finder/" },
};

export default function NameFinderPage() {
  const animals = getAllAnimals();
  const totalNames = getTotalCuratedNameCount();

  const studioAnimals: StudioAnimal[] = animals.map((a) => ({
    slug: a.slug,
    displayName: a.displayName,
    icon: a.icon,
    group: a.group,
    styles: {
      male: a.maleNames,
      female: a.femaleNames,
      cute: a.cuteNames,
      funny: a.funnyNames,
      unique: a.uniqueNames,
      cool: a.coolNames,
      fantasy: a.fantasyNames,
      baby: a.babyNames,
    },
  }));

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "BestAnimalNames Pet Name Finder Studio",
    url: "https://bestanimalnames.com/name-finder/",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Interactive animal and pet name finder with syllable, style, letter, and species filtering.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Name Finder Studio</span>
      </nav>

      <section className="bg-gradient-to-br from-primary via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            ✨ Pet Name Finder Studio
          </h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            Filter {totalNames.toLocaleString()}+ hand-curated names across {animals.length} species by style, recall-friendly syllable count, and starting letter — then save and compare your shortlist.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <NameFinderStudio animals={studioAnimals} />

        {/* Practical Usage Tips */}
        <div className="mt-14 bg-white rounded-2xl p-8 border border-gray-100 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How to Get the Most Out of Name Finder Studio</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600 leading-relaxed">
            <div>
              <h3 className="font-bold text-gray-800 mb-1">1. Filter by Syllable Count</h3>
              <p>
                Training a new puppy or cat? Choose <strong>1 or 2 Syllables</strong> so every suggestion is crisp and easy for your pet to distinguish from everyday speech.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-1">2. Build a 5-Name Shortlist</h3>
              <p>
                Tap the heart icon on your top candidates. Your shortlist stays saved in your browser so you can test calling each name out loud over 48 hours.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-1">3. Read Species Naming Guides</h3>
              <p>
                Want deeper behavioral tips? Visit our{" "}
                <Link href="/guides/" prefetch={false} className="text-primary font-semibold hover:underline">
                  in-depth naming guides
                </Link>{" "}
                for dogs, cats, birds, small pets, reptiles, and cultural traditions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
