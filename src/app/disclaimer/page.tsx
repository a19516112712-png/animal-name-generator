import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer — BestAnimalNames",
  description:
    "BestAnimalNames legal disclaimer covering informational purpose, non-veterinary scope, advertising disclosures, and external links.",
  openGraph: {
    title: "Disclaimer — BestAnimalNames",
    description: "Legal disclaimer for BestAnimalNames.com covering informational purpose and advertising.",
  },
  alternates: { canonical: "https://bestanimalnames.com/disclaimer/" },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
    { "@type": "ListItem", position: 2, name: "Disclaimer", item: "https://bestanimalnames.com/disclaimer/" },
  ],
};

export default function DisclaimerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span className="text-gray-300">/</span>
        <span className="text-gray-800 font-medium">Disclaimer</span>
      </nav>
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl font-extrabold mb-4">⚠️ Disclaimer</h1>
          <p className="text-indigo-100 text-lg max-w-xl mx-auto">
            Important notices and disclosures regarding your use of BestAnimalNames.com.
          </p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-gray-600 leading-relaxed">
        <p className="text-sm text-gray-400">Last updated: December 20, 2026</p>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">1. Informational Purposes Only</h2>
          <p>
            All content on BestAnimalNames.com — including name collections, interactive tools, naming guides, and editorial articles — is provided for general informational and creative inspiration purposes only.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">2. Not Professional Veterinary or Legal Advice</h2>
          <p>
            Nothing on BestAnimalNames.com constitutes veterinary, medical, behavioral, or legal advice. For pet health, nutrition, or behavioral concerns, always consult a licensed veterinarian or certified animal behaviorist.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">3. Advertising Disclosure</h2>
          <p>
            BestAnimalNames.com is funded by non-intrusive advertising served through Google AdSense. Advertisements are clearly separated from editorial content, and advertisers have no influence over our curated name lists or naming guides.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">4. External Links</h2>
          <p>
            Where we link to external resources (such as privacy opt-out tools or reference materials), we do so for convenience only and are not responsible for external websites&apos; content or privacy practices.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">5. Contact</h2>
          <p>
            Questions regarding this Disclaimer may be sent to <strong>support@bestanimalnames.com</strong> or via our{" "}
            <Link href="/contact/" prefetch={false} className="text-primary underline">Contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
