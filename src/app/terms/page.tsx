import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — BestAnimalNames",
  description:
    "BestAnimalNames Terms of Service covering acceptable use, intellectual property, advertising disclosures, and limitations of liability.",
  openGraph: {
    title: "Terms of Service — BestAnimalNames",
    description: "Review the terms and conditions for using BestAnimalNames.com.",
  },
  alternates: { canonical: "https://bestanimalnames.com/terms/" },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
    { "@type": "ListItem", position: 2, name: "Terms of Service", item: "https://bestanimalnames.com/terms/" },
  ],
};

export default function TermsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span className="text-gray-300">/</span>
        <span className="text-gray-800 font-medium">Terms of Service</span>
      </nav>
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl font-extrabold mb-4">📜 Terms of Service</h1>
          <p className="text-indigo-100 text-lg max-w-xl mx-auto">
            Please read these terms carefully before using BestAnimalNames.com.
          </p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-gray-600 leading-relaxed">
        <p className="text-sm text-gray-400">Last updated: December 20, 2026</p>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">1. Acceptance of Terms</h2>
          <p>
            By accessing or using BestAnimalNames.com (&ldquo;BestAnimalNames,&rdquo; &ldquo;we,&rdquo; or &ldquo;our&rdquo;), you agree to be bound by these Terms of Service. If you do not agree, please discontinue use of the website. We may update these Terms periodically, and continued use constitutes acceptance of any updates.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">2. Description of Service</h2>
          <p>
            BestAnimalNames is a free online pet and animal naming resource providing 40 curated flagship species collections, interactive filtering tools, practical naming guides, and editorial articles. The service is provided &ldquo;as is&rdquo; without warranties of any kind.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">3. Acceptable Use</h2>
          <p>
            You agree to use the website only for lawful purposes, refrain from unauthorized access attempts, avoid automated scraping that disrupts service availability, and comply with all applicable laws.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">4. Intellectual Property</h2>
          <p>
            Original guides, editorial articles, site design, and curated compilations on BestAnimalNames.com are protected by applicable copyright laws. You may not republish our full articles or scrape collections for commercial redistribution without written permission. Individual name suggestions are completely free for personal pet, story, or creative use.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">5. Third-Party Links &amp; Advertising</h2>
          <p>
            BestAnimalNames.com may display advertisements through Google AdSense and include informational links to external websites. We do not control or endorse third-party websites or advertiser offerings, and interactions with third parties are solely between you and those providers.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">6. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, BestAnimalNames shall not be liable for any indirect, incidental, or consequential damages arising from your use of the website or reliance on informational naming content.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">7. Contact</h2>
          <p>
            Questions about these Terms? Email us at <strong>support@bestanimalnames.com</strong> or visit our{" "}
            <Link href="/contact/" prefetch={false} className="text-primary underline">Contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
