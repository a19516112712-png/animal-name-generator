import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — BestAnimalNames",
  description:
    "BestAnimalNames Privacy Policy covering browser storage, Google Analytics, Google AdSense, GDPR, CCPA, and how we protect visitor privacy.",
  openGraph: {
    title: "Privacy Policy — BestAnimalNames",
    description: "Privacy policy for BestAnimalNames.com covering GDPR, CCPA, analytics, and Google AdSense.",
  },
  alternates: { canonical: "https://bestanimalnames.com/privacy-policy/" },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://bestanimalnames.com/privacy-policy/" },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span className="text-gray-300">/</span>
        <span className="text-gray-800 font-medium">Privacy Policy</span>
      </nav>
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl font-extrabold mb-4">🔒 Privacy Policy</h1>
          <p className="text-indigo-100 text-lg max-w-xl mx-auto">
            Your privacy matters. Learn how BestAnimalNames.com handles data, analytics, and advertising.
          </p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-gray-600 leading-relaxed">
        <p className="text-sm text-gray-400">Last updated: December 20, 2026</p>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">1. Introduction</h2>
          <p>
            BestAnimalNames.com (&ldquo;BestAnimalNames,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to minimizing data collection and respecting visitor privacy. We do not require user accounts, logins, or subscriptions to browse our collections or use our Pet Name Finder Studio.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">2. Information We Collect</h2>
          <p>
            <strong>Voluntary correspondence:</strong> If you email us directly or send an inquiry via our Contact page, we use your name and email address solely to reply to your message.
          </p>
          <p className="mt-2">
            <strong>Local device storage:</strong> Saved shortlists in our Pet Name Finder Studio are stored exclusively in your browser&apos;s <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code> and are never uploaded to our servers.
          </p>
          <p className="mt-2">
            <strong>Automatic technical data:</strong> Standard web hosting logs (Cloudflare) and analytics (Google Analytics 4) process anonymized usage metrics such as pages viewed, browser type, and approximate region. We do not collect financial data, government IDs, or personal data from children under 13.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">3. Google Analytics</h2>
          <p>
            We use Google Analytics to measure site performance and see which naming guides are most useful. You can opt out via the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              Google Analytics Opt-out Browser Add-on
            </a>.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">4. Google AdSense &amp; Advertising</h2>
          <p>
            We use Google AdSense to display non-intrusive ads. Third-party vendors, including Google, use cookies to serve ads based on a visitor&apos;s prior visits to this website or other websites. You may opt out of personalized advertising at{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              aboutads.info
            </a>. For cookie details, see our <Link href="/cookie-policy/" prefetch={false} className="text-primary underline">Cookie Policy</Link>.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">5. GDPR (EU/EEA) &amp; CCPA (California) Rights</h2>
          <p>
            Visitors in the EU/EEA and California have the right to request access to, correction of, or deletion of personal correspondence they have sent us, and to opt out of personalized advertising. We do not sell personal information. Email <strong>support@bestanimalnames.com</strong> with any privacy request and we will respond within 30 days.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">6. Contact</h2>
          <p>
            Questions about this Privacy Policy? Email <strong>support@bestanimalnames.com</strong> or visit our{" "}
            <Link href="/contact/" prefetch={false} className="text-primary underline">Contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
