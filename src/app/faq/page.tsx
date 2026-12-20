import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions | BestAnimalNames",
  description:
    "Find answers to common questions about BestAnimalNames — how we curate our 40 flagship animal collections, how to use the Pet Name Finder Studio, and tips for choosing a recall-friendly name.",
  openGraph: {
    title: "FAQ — BestAnimalNames",
    description: "Frequently asked questions about BestAnimalNames and our Pet Name Finder Studio.",
  },
  twitter: {
    card: "summary",
    title: "FAQ — BestAnimalNames",
    description: "Frequently asked questions about BestAnimalNames.",
  },
  alternates: { canonical: "https://bestanimalnames.com/faq/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is BestAnimalNames?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BestAnimalNames is a free, independent pet and animal naming resource. We maintain 40 curated flagship species collections (160 handpicked names per species across 8 styles), an interactive Pet Name Finder Studio, 8 in-depth naming guides, and 12 original editorial articles.",
      },
    },
    {
      "@type": "Question",
      name: "Is BestAnimalNames completely free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every species collection, naming guide, article, and filter in our Pet Name Finder Studio is 100% free with no sign-up or subscription required. We support hosting and editorial work through non-intrusive advertising (Google AdSense).",
      },
    },
    {
      "@type": "Question",
      name: "How many animal species and names do you cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We intentionally focus on quality over bloat, maintaining 40 flagship animal species across household pets, small mammals, birds, aquarium fish, reptiles, farm animals, wildlife, and mythical creatures—totaling over 6,000 curated names.",
      },
    },
    {
      "@type": "Question",
      name: "How can I filter names by syllable count or starting letter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open our interactive Pet Name Finder Studio at /name-finder/. You can combine filters for animal group, specific species, style (male, female, cute, funny, unique, cool, fantasy, baby), syllable count (1, 2, or 3+ syllables for easier recall), starting letter A–Z, and keyword search, then save your shortlist in your browser.",
      },
    },
    {
      "@type": "Question",
      name: "Why do you recommend 1- or 2-syllable names for dogs and cats?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Animal trainers consistently observe faster recognition and recall with short, crisp 1- and 2-syllable names that avoid rhyming with everyday cues like sit, stay, down, or no.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer practical naming guides beyond simple lists?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our Guides section features 8 comprehensive handbooks covering dog recall science, feline hearing, talking parrots, small pets, reptiles and fish, Japanese cultural meanings, mythology, and multi-pet households.",
      },
    },
    {
      "@type": "Question",
      name: "Where is my saved name shortlist stored?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your saved shortlist in the Pet Name Finder Studio is stored locally in your own browser (localStorage) for convenience. We do not require an account and do not send your shortlist to any server.",
      },
    },
    {
      "@type": "Question",
      name: "Can I suggest a new animal species or name idea?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely! Visit our Contact page or email support@bestanimalnames.com with your suggestion. Our editorial team reviews reader submissions regularly.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
    { "@type": "ListItem", position: 2, name: "FAQ", item: "https://bestanimalnames.com/faq/" },
  ],
};

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">FAQ</span>
      </nav>

      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4">❓ Frequently Asked Questions</h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            Answers to common questions about BestAnimalNames, our Pet Name Finder Studio, and how we curate our animal naming guides.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-10">
        <div className="space-y-4">
          {faqSchema.mainEntity.map((item, idx) => (
            <details key={idx} className="bg-white rounded-2xl p-6 shadow-xs border border-gray-100 group" open={idx === 0}>
              <summary className="text-lg font-bold cursor-pointer group-open:text-primary">
                {item.name}
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">{item.acceptedAnswer.text}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 p-6 bg-primary/5 rounded-2xl border border-primary/10 text-center">
          <p className="text-lg font-semibold text-gray-800 mb-2">Still have questions?</p>
          <p className="text-gray-600 mb-4">We are happy to help. Reach out to our editorial team anytime.</p>
          <Link
            href="/contact/"
            prefetch={false}
            className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
          >
            Contact Us →
          </Link>
        </div>
      </section>
    </>
  );
}
